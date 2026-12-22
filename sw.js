/* أوهانا service worker.
   Static art (fonts, icons) is cache-first. Everything the app is made of -
   the HTML, the CSS, the JS - is network-first, so a deploy is never hidden
   behind a stale cache; the cache is only the fallback when there is no network. */
const V = 'ohana-2026-12-22-10';

const CORE = [
  './', './index.html', './app.css', './app.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/maskable-512.png', './icons/apple-touch-icon.png',
  './fonts/aref-ruqaa-700.woff2', './fonts/ohana-serif-700.woff2',
  './fonts/almarai-400.woff2', './fonts/almarai-700.woff2',
  './fonts/almarai-400-2.woff2', './fonts/almarai-700-2.woff2',
  './fonts/asma-kufi-400-700.woff2', './fonts/asma-kufi-latin-400-700.woff2',
  './fonts/asma-sans-400-700.woff2', './fonts/asma-sans-latin-400-700.woff2',
  './fonts/elmessiri-arabic.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(V).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return fetch(u, { cache: 'reload' }).then(function (r) {
          return r && r.ok ? c.put(u, r) : null;
        }).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;

  // the page itself: always try the network first, fall back to the cached shell
  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r, { cache: 'no-store' }).then(function (res) {
        if (res && res.ok) { const copy = res.clone(); caches.open(V).then(function (c) { c.put('./index.html', copy); }); }
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (m) { return m || caches.match('./'); });
      })
    );
    return;
  }

  // art: cache first, it never changes under the same name
  if (/\/fonts\/|\/icons\//.test(u.pathname)) {
    e.respondWith(
      caches.match(r).then(function (m) {
        if (m) return m;
        return fetch(r).then(function (res) {
          if (res && res.ok) { const copy = res.clone(); caches.open(V).then(function (c) { c.put(r, copy); }); }
          return res;
        });
      })
    );
    return;
  }

  // app code and everything else: network first, cache as the offline fallback
  e.respondWith(
    fetch(r, { cache: 'no-store' }).then(function (res) {
      if (res && res.ok) { const copy = res.clone(); caches.open(V).then(function (c) { c.put(r, copy); }); }
      return res;
    }).catch(function () { return caches.match(r); })
  );
});
