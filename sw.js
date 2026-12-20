/* Offline support for the GitHub Pages copy. Bump V whenever SHELL changes. */
const V = 'marta-v3';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest',
  'img/marta-window.jpg', 'img/marta-star.jpg',
  'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png', 'img/icon-maskable-512.png'
];
const FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  if (!same && !FONTS.test(req.url)) return;
  if (req.mode === 'navigate') {
    // Page: network first so updates show up, cached copy when offline
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(V).then(c => c.put('index.html', copy)); return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  // Images, icons, fonts: cache first, refreshed in the background
  e.respondWith(caches.open(V).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; });
    if (hit) { net.catch(() => {}); return hit; }
    return net;
  })));
});
