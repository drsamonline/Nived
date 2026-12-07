/* Kill switch for the v1.1/v1.2 service worker.
 *
 * That worker served the app shell stale-while-revalidate, so a deployed fix
 * could take two visits to appear — and a browser holding the old HTML kept
 * running the old code. Pages that still register this file will install this
 * stub, which clears every cache and unregisters itself, so the next load comes
 * straight from the network. The real worker now lives at sw-v2.js.
 */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate(client.url).catch(() => {}));
  })());
});
