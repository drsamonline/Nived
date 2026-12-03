/* Nived service worker — caches the app shell so repeat visits work offline.
   Market data calls go to third-party hosts and are never cached here. */
const VERSION = 'nived-v1.2';
const SHELL = [
  './',
  './index.html',
  './theme.css?v=1.2',
  './assets/app.css?v=1.2',
  './app.js?v=1.2',
  './manifest.webmanifest',
  './fonts/dm-sans-latin.woff2',
  './fonts/manrope-latin.woff2',
  './fonts/dm-sans-rupee.woff2',
  './fonts/manrope-rupee.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Stale-while-revalidate: serve the cached shell instantly, refresh it in the background.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached || caches.match('./index.html'));
      return cached || network;
    })
  );
});
