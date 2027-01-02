# Corporate media host

## Active delivery

- Primary: `https://calcul.timurgromov.ru/site-media/<file>.mp4` (Cloud.ru).
- Backup: Aeza VPS `outstanding-blue` (`89.22.227.133`).
- Backup URL: `https://media.89-22-227-133.sslip.io:8443/<file>.mp4`.
- Aeza directory: `/srv/tg26-video/public/`. The isolated HTTPS container
  serves the approved files from `/srv/tg26-wedding-media-https/public/`.
- Corporate case videos: `timur-on-stage.mp4`, `manner-of-communication.mp4`,
  `improvisation.mp4` and `guest-interaction.mp4`. Jubilee uses the same files.
- Music showreel: `live-music-showreel.mp4`, also used on wedding and Jubilee pages.

The previous VPS `open-blue` (Aeza service `#1847209`) changed its IPv4
from `213.176.94.245` to `83.141.83.126`. Existing copies were recovered
over SSH with its previous pinned host key and verified by SHA-256. The
wedding site owns `scripts/deploy-wedding-media-aeza.sh`, which controls
the list served by the shared Aeza media container. Check public HTTPS
byte ranges and real browser playback before changing delivery URLs.

The four corporate routes use `public/video-failover.js` to try
`https://media.89-22-227-133.sslip.io:8443/<file>.mp4` after a Cloud.ru
error or 1.8 seconds without playback. On a stall, keep Cloud.ru active
until Aeza returns MP4 metadata. Cancel the probe if Cloud.ru resumes. The main website owns the
Cloud.ru media runbook and container provisioning. Keep the two copies
of the client script identical.

## Delivery-size exception

The current case videos are large delivery files (approximately `274M`, `94M`, `20M` and `17M`; `404M` together on disk). They begin only after an explicit user click and are served with byte ranges, so the page does not preload them. Keep them as the approved migration copies for now; before replacing or adding a new video, produce a 1080p/30fps delivery derivative and review its visual quality rather than uploading a camera master unchanged.
