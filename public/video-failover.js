(() => {
  const primaryBase = 'https://calcul.timurgromov.ru/site-media/';
  const backupBase = 'https://media.89-22-227-133.sslip.io:8443/';
  const stallTimeoutMs = 1800;
  const timers = new WeakMap();
  const probes = new WeakMap();
  const playRequested = new WeakSet();

  function backupFor(video) {
    const source = video.getAttribute('src') || video.currentSrc ||
      video.querySelector('source[src]')?.getAttribute('src');
    if (!source) return null;
    const url = new URL(source, document.baseURI);
    if (!url.href.startsWith(primaryBase)) return null;
    const file = url.href.slice(primaryBase.length);
    return /^[\w.-]+\.mp4$/.test(file) ? backupBase + file : null;
  }

  function cancel(video) {
    clearTimeout(timers.get(video));
    timers.delete(video);
    const probe = probes.get(video);
    if (!probe) return;
    probes.delete(video);
    probe.onloadedmetadata = probe.onerror = null;
    probe.removeAttribute('src');
    probe.load();
  }

  // Keep the primary request alive if the backup is also slow or unreachable.
  function checkBackup(video) {
    const backup = backupFor(video);
    if (!backup || video.paused || !video.isConnected) return;
    const probe = document.createElement('video');
    probes.set(video, probe);
    probe.preload = 'metadata';
    probe.muted = true;
    probe.playsInline = true;
    probe.onloadedmetadata = () => {
      if (!video.paused && video.isConnected && backupFor(video) === backup) {
        switchToBackup(video);
      } else {
        cancel(video);
      }
    };
    probe.onerror = () => cancel(video);
    probe.src = backup;
  }

  function switchToBackup(video) {
    const backup = backupFor(video);
    if (!backup || !video.isConnected) return false;

    const resume = playRequested.has(video) || !video.paused || video.autoplay;
    const position = video.currentTime;
    cancel(video);
    if (position > 0) {
      video.addEventListener('loadedmetadata', () => {
        if (video.currentSrc === backup && position < video.duration) video.currentTime = position;
      }, { once: true });
    }
    video.dataset.mediaFallbackFor = primaryBase + backup.slice(backupBase.length);
    video.dataset.mediaFallbackUrl = backup;
    video.src = backup;
    if (resume) video.play().catch(() => { /* Keep the native Play control available. */ });
    return true;
  }

  function startTimer(event) {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement)) return;
    if (event.type === 'play') playRequested.add(video);
    if (video.paused || !backupFor(video) || timers.has(video) || probes.has(video)) return;
    if (event.type === 'stalled' && video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;

    timers.set(video, setTimeout(() => {
      timers.delete(video);
      checkBackup(video);
    }, stallTimeoutMs));
  }

  document.addEventListener('error', event => {
    const element = event.target;
    const video = element instanceof HTMLSourceElement ? element.parentElement : element;
    if (video instanceof HTMLVideoElement && switchToBackup(video)) {
      // The player's existing error handler should only show an error if the backup also fails.
      event.stopImmediatePropagation();
    }
  }, true);

  for (const type of ['play', 'waiting', 'stalled']) document.addEventListener(type, startTimer, true);
  for (const type of ['playing', 'timeupdate', 'pause', 'emptied', 'ended']) {
    document.addEventListener(type, event => {
      const video = event.target;
      if (!(video instanceof HTMLVideoElement)) return;
      cancel(video);
      if (event.type === 'pause' || event.type === 'ended') playRequested.delete(video);
    }, true);
  }
})();
