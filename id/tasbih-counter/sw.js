/* Tasbih app service worker — scope /id/tasbih-counter/ only.
   Page: network-first (fresh content + ads), cache fallback for offline.
   Never caches cross-origin requests or ads-config.js. */
var VERSION = 'tasbih-id-v1';
var CORE = [
  '/id/tasbih-counter/',
  '/id/tasbih-counter/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/maskable-512.png',
  '/icons/apple-touch-icon.png',
  '/tasbih-counter/audio/subhanallah.mp3',
  '/tasbih-counter/audio/alhamdulillah.mp3',
  '/tasbih-counter/audio/allahu-akbar.mp3',
  '/tasbih-counter/audio/astaghfirullah.mp3',
  '/tasbih-counter/audio/la-ilaha-illallah.mp3',
  '/tasbih-counter/audio/subhanallahi-wa-bihamdihi.mp3',
  '/tasbih-counter/audio/subhanallahil-azim.mp3',
  '/tasbih-counter/audio/la-hawla.mp3',
  '/tasbih-counter/audio/hasbunallah.mp3',
  '/tasbih-counter/audio/durud.mp3',
  '/tasbih-counter/audio/la-ilaha-illa-anta.mp3',
  '/tasbih-counter/audio/raditu.mp3'
];
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(VERSION).then(function (c) { return c.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === VERSION ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/ads-config.js') return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put('/id/tasbih-counter/', copy); });
        return res;
      }).catch(function () {
        return caches.match('/id/tasbih-counter/', { ignoreSearch: true });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
