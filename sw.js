/* Tự sinh bởi tools/build-mobile.py: không sửa tay */
const CACHE = 'ttc-08bf66efae';
const FILES = ["./", "index.html", "manifest.webmanifest", "assets/style.css", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "assets/vietpy.js", "data/plan.js", "data/vocab2.js", "data/hsk1.js", "data/hsk2.js", "data/hsk3.js", "data/hsk4a.js", "data/hsk4b.js", "data/hsk5a.js", "data/hsk5b.js", "data/hsk5c.js", "data/hsk5d.js", "data/grammar.js", "data/listening.js", "data/listening2.js", "data/listening-hsk12.js", "data/listening-hsk34.js", "data/listening-hsk5.js", "data/speaking.js", "data/pronunciation.js", "data/gthn.js", "data/gthn-lectures.js", "data/gthn-lectures-34.js", "data/gthn-lectures-56.js", "assets/reflex-core.js", "assets/reflex.js", "assets/pron.js", "assets/app.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => caches.match('index.html'))));
});
