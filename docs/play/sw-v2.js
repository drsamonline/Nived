/* Nived service worker (v2.9).
 *
 * Nothing is precached. The page has already fetched every asset it needs by
 * the time this worker installs, so an install-time cache list only downloads
 * the shell a second time. Assets are cached as they are used instead:
 *
 *   documents  network-first, cache is the offline fallback
 *   assets     cache-first, because their URLs carry the release number
 *   snapshot   network-first, so data is as fresh as the network allows
 */
const VERSION = 'nived-v3.0';
const SNAPSHOT_PATHS = ['/data/market.json'];

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function cacheable(response) {
  return response && response.ok && response.type !== 'opaque';
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // The published snapshot lives on another origin; never hide a fresh copy
  // behind an old cache entry.
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (cacheable(response)) {
          const cache = await caches.open(VERSION);
          cache.put('./index.html', response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  if (SNAPSHOT_PATHS.some((path) => url.pathname.endsWith(path))) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (cacheable(response)) {
          const cache = await caches.open(VERSION);
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match(request)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (cacheable(response)) {
        const cache = await caches.open(VERSION);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
