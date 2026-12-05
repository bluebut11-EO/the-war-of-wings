// The War of Wings offline cache. Bump VERSION whenever the game files change.
const VERSION = 'the-war-of-wings-v5';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './js/strings.js', './media/art/hajun.webp', './media/art/hana.webp', './media/art/sol.webp', './media/art/trio.webp', './fonts/fonts.css', './fonts/jua-korean-400-normal.woff2', './fonts/jua-latin-400-normal.woff2', './fonts/gowun-batang-korean-400-normal.woff2', './fonts/gowun-batang-korean-700-normal.woff2', './fonts/gowun-batang-latin-400-normal.woff2', './fonts/gowun-batang-latin-700-normal.woff2', './fonts/cinzel-latin-600-normal.woff2', './fonts/cinzel-latin-800-normal.woff2'];
const OPTIONAL = ["media/title.png", "media/title.mp4", "media/voice/title1.mp3", "media/voice/ok1.mp3", "media/voice/go1.mp3", "media/voice/no1.mp3", "media/voice/win1.mp3"];  // downloaded media (title art, video, voices) if present
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES).then(() => Promise.all(OPTIONAL.map(f => c.add(f).catch(() => {}))))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// same-site files: cache first. Fonts and other outside files: network first, cache as fallback.
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  if (new URL(req.url).origin === self.location.origin) e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  else e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; }).catch(() => caches.match(req)));
});
