/* N&H Budget - service worker
   ICONS ONLY. index.html is deliberately never cached: caching it makes
   GitHub uploads look like they did nothing, which has cost hours before.
   Bump the cache name whenever an icon changes, or the old one is served
   from cache and the home-screen logo never updates. */
const CACHE = 'nh-budget-icons-v2';
const ICONS = [
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-180.png',
  'icons/icon-maskable-512.png'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ICONS)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Only ever serve icons from cache. Everything else goes straight to network.
  if (url.origin === location.origin && url.pathname.includes('/icons/')) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
