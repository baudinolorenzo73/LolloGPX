// LolloGpx è diventata LolloTrek: toglie la vecchia copia salvata e si disattiva.
// Non tocca la libreria (IndexedDB e localStorage), che LolloTrek condivide.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('lollogpx-')) await caches.delete(k);
    await self.registration.unregister();
  })());
});
