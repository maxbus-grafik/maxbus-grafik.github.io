/* Max Bus: робота сторінки водіїв без інтернету */
var CACHE = 'maxbus-v3';
var CORE = ['vodii.html', 'icon.png', 'firebase-config.txt', 'offline.js', 'apple.css', 'ios-ui.js'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var same = url.origin === self.location.origin;
  var cdn = /(^|\.)gstatic\.com$/.test(url.hostname) || url.hostname === 'fonts.googleapis.com';
  if (!same && !cdn) return;
  // Сторінку менеджерів не чіпаємо: вона завжди йде з інтернету.
  if (same && req.mode === 'navigate' && !/vodii\.html$/.test(url.pathname)) return;

  if (cdn) {
    // Бібліотеки Firebase і шрифти: спершу з памʼяті телефона.
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      });
    }));
    return;
  }

  // Свої файли: спершу з інтернету (щоб оновлення приходили), без інтернету — збережена копія.
  // no-cache: браузер щоразу перевіряє на сервері, чи є новіша версія (не чекає 10 хвилин).
  e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
    if (res.ok) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true });
  }));
});
