/* Retired: the whole-site Noryvello PWA was removed 2026-12-22.
   The installable app now lives only at /tasbih-counter/.
   This worker unregisters itself and clears old caches. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (clients) {
        clients.forEach(function (c) {
          if (c.url.indexOf('/tasbih-counter/') === -1) c.navigate(c.url);
        });
      })
  );
});
