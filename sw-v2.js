/* Nived service worker (v1.9).
 *
 * Documents are network-first: a deploy must reach the user on the next load,
 * not two loads later. Versioned assets are cache-first, because their URL
 * changes with the release. Market data comes from the data branch and is
 * cached separately with a short lifetime.
 */
const VERSION = 'nived-v2.7';
const SHELL = [
  './index.html',
  './theme.css?v=2.7',
  './assets/app.css?v=2.7',
  './boot.js?v=2.7',
  './analytics.js?v=2.7',
  './app.js?v=2.7',
  './manifest.webmanifest',
  './fonts/dm-sans-latin.woff2',
  './fonts/manrope-latin.woff2',
  './fonts/dm-sans-rupee.woff2',
  './fonts/manrope-rupee.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './data/market.json'
];
const SNAPSHOT_PATHS = ['/data/market.json'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => Promise.allSettled(SHELL.map((file) => cache.add(new Request(file, { cache: 'reload' })))))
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

  // The published snapshot lives on another origin; let it go straight to the
  // network so a fresh copy is never hidden behind an old cache entry.
  if (url.origin !== self.location.origin) return;

  const isDocument = request.mode === 'navigate' || request.destination === 'document';
  if (isDocument) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(VERSION);
          cache.put('./index.html', response.clone());
        }
        return response;
      } catch (error) {
        const cached = await caches.match('./index.html');
        return cached || Response.error();
      }
    })());
    return;
  }

  const isSnapshot = SNAPSHOT_PATHS.some((path) => url.pathname.endsWith(path));
  if (isSnapshot) {
    // Network first with a cached fallback: data should be as fresh as possible.
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(VERSION);
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        const cached = await caches.match(request);
        return cached || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(VERSION);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return cached || Response.error();
    }
  })());
});
