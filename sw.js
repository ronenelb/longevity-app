/* Network first for the app's own files, cache as offline fallback. API calls (another origin) are not touched. */
const C = 'longevity-vd0cee17d44';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "index.html", "dashboard.html", "log.html", "coach.html", "habits.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png"]))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // no-store: skip the browser's HTTP cache (GitHub Pages says max-age=600), so a new version shows on the next open
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
