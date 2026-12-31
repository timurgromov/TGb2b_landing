(() => {
  const primaryOrigin = 'https://media.89-22-227-133.sslip.io:8443';
  const backupBase = 'https://calcul.timurgromov.ru/site-media/';
  const stallTimeoutMs = 8000;
  const timers = new WeakMap();
  const playRequested = new WeakSet();

  function backupFor(video) {
    const source = video.getAttribute('src') || video.currentSrc ||
      video.querySelector('source[src]')?.getAttribute('src');
    if (!source) return null;
    const url = new URL(source, document.baseURI);
    if (url.origin !== primaryOrigin || !/^\/[\w.-]+\.mp4$/.test(url.pathname)) return null;
    return backupBase + url.pathname.slice(1);
  }

  function cancel(video) {
    clearTimeout(timers.get(video));
    timers.delete(video);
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
    video.dataset.mediaFallbackFor = primaryOrigin + '/' + backup.slice(backupBase.length);
    video.dataset.mediaFallbackUrl = backup;
    video.src = backup;
    if (resume) video.play().catch(() => { /* Keep the native Play control available. */ });
    return true;
  }

  function startTimer(event) {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement)) return;
    if (event.type === 'play') playRequested.add(video);
    if (video.paused || !backupFor(video) || timers.has(video)) return;
    if (event.type === 'stalled' && video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;

    timers.set(video, setTimeout(() => {
      timers.delete(video);
      if (!video.paused) switchToBackup(video);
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
