/* Garde une copie du jeu pour l'ouvrir sans réseau. Le réseau passe toujours en premier : une mise à jour s'affiche dès la prochaine ouverture. */
const C = 'pile-poil-1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'icone-192.png', 'manifest.webmanifest']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; const page = e.request.mode === 'navigate' ? './' : u.pathname;
  e.respondWith((async () => {
    const c = await caches.open(C), net = fetch(u.origin + u.pathname, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(page, r.clone()); return r; });
    try { const r = await Promise.race([net, new Promise(k => setTimeout(k, 3500))]); if (r) return r; } catch (x) {}
    return await c.match(page) || net;
  })());
});
