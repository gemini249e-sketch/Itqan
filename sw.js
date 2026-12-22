// Offline cache for Itqan Stage 1 Unit 1 (works when the app is hosted on its own https site).
const CACHE = 'itqan-s1u1-v1';
const FILES = ["./", "index.html", "style.css", "data.js", "app.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "img/ant.jpg", "img/apple.jpg", "img/ball.jpg", "img/bus.jpg", "img/car.jpg", "img/cat.jpg", "img/dog.jpg", "img/duck.jpg", "img/egg.jpg", "img/elephant.jpg", "img/fish.jpg", "img/flower.jpg", "img/pr_1.jpg", "img/pr_2.jpg", "img/sc_goodbye.jpg", "img/sc_hello.jpg", "img/sc_here.jpg", "img/sc_name.jpg", "img/sc_robbie.jpg", "img/sc_thanks.jpg", "img/sc_who.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok && (e.request.url.startsWith(self.location.origin) || e.request.url.includes('fonts.g'))) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
