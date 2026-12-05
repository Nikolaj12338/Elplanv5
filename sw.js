// Elplan service worker: cacher appen, så den virker uden net.
// Skift VERSION, når du uploader en ny udgave, så telefonen henter den.
var VERSION = 'elplan-v5';
var SHELL = ['./', './index.html', './manifest.webmanifest', './symboler.js', './pdfjs/pdf.min.js', './pdfjs/pdf.worker.min.js', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin === location.origin) {
    // net først for siden selv (så opdateringer slår igennem), ellers cache
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); return res;
    }).catch(function () { return caches.match(req).then(function (m) { return m || caches.match('./index.html'); }); }));
  } else {
    // skrifttyper m.m.: cache hvis muligt, ellers ignorér fejl
    e.respondWith(caches.match(req).then(function (m) {
      return m || fetch(req).then(function (res) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); return res; });
    }).catch(function () { return new Response('', { status: 204 }); }));
  }
});
