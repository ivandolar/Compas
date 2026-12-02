// Offline support. The page itself always tries the network first, so a new version shows up on the next open.
const CACHE = 'compas-v1'
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './foods.json', './app.webmanifest', './icon.png', './icon.svg']))) })
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url)
  if (r.method !== 'GET' || u.origin !== location.origin) return
  const page = r.mode === 'navigate'
  e.respondWith(page
    ? fetch(r).then((res) => { const c = res.clone(); caches.open(CACHE).then((x) => x.put('./', c)); return res }).catch(() => caches.match('./'))
    : caches.match(r).then((hit) => hit || fetch(r).then((res) => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then((x) => x.put(r, c)) } return res })))
})
