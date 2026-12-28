// Keeps the app usable with no connection. The page itself is fetched fresh
// when there is a network, so a new version shows on the next visit.
const CACHE = 'tennis-stats-1';
const FILES = ['./', 'manifest.webmanifest', 'rubik-hebrew.woff2', 'rubik-latin.woff2', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('tennis-stats-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  if (e.request.mode !== 'navigate') {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
    return;
  }
  const cached = () => caches.match('./');
  const fresh = fetch(e.request).then(async r => {
    if (!r.ok) return (await cached()) || r;
    const copy = r.clone();
    e.waitUntil(caches.open(CACHE).then(c => c.put('./', copy)));
    return r;
  });
  // A weak courtside signal must not hold the app up for long.
  const slow = new Promise(ok => setTimeout(ok, 3000)).then(cached).then(r => r || fresh);
  e.respondWith(Promise.race([fresh, slow]).catch(async () => (await cached()) || Response.error()));
});
