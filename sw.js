// Offline support: app shell cached, MAL images cached, MAL data network-first with cached fallback.
const V = 'anime-tracker-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('anime-tracker-') && k !== V && k !== 'anime-img' && k !== 'anime-api').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function trim(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);

  // Cover art, character and voice actor photos
  if (u.hostname.endsWith('myanimelist.net') && u.hostname.startsWith('cdn')) {
    e.respondWith(caches.open('anime-img').then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') { c.put(req, res.clone()); trim('anime-img', 1500); }
      return res;
    }));
    return;
  }

  // MyAnimeList data via Jikan: fresh when online, cached when offline
  if (u.hostname === 'api.jikan.moe') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open('anime-api').then(c => { c.put(req, copy); trim('anime-api', 400); }); }
      return res;
    }).catch(() => caches.open('anime-api').then(c => c.match(req)).then(r => r || Response.error())));
    return;
  }

  // App files: network first so updates arrive, cache when offline
  if (u.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
  }
});
