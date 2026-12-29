/* =====================================================================
   NADAM · sw.js (service worker)
   A small helper the browser keeps in the background. It saves the app's
   files on the device, so the site opens fast and works offline.
   WHEN YOU CHANGE THE SITE: raise the number in NAME (nadam-5, nadam-6...)
   so every visitor gets a clean, matching set of the new files.
   ===================================================================== */
const NAME = 'nadam-4';
const FILES = ['./', 'styles.css', 'lessons.js', 'audio.js', 'app.js', 'manifest.webmanifest', 'serif-normal.woff2', 'serif-italic.woff2', 'icon.svg', 'voice-f.mp3', 'voice-m.mp3'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nadam-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(caches.match('./').then(h => h || fetch(r))); return; }     // the page
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(h => h || fetch(r)));                       // everything else
});
