/* Guarda una copia de la página en el celular para abrirla sin señal */
var COPIA = 'horometros-1';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(COPIA).then(function (c) { return c.add('./'); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copia = r.clone(); e.waitUntil(caches.open(COPIA).then(function (c) { return c.put('./', copia); })); }
    return r;
  }).catch(function () { return caches.match('./'); }));
});
