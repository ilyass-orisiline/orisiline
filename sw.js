/* Retours Orisiline : garde le logo, la photo et la page sur le téléphone pour une ouverture instantanée.
   La page est toujours redemandée en ligne d'abord (pour recevoir les mises à jour) ; les images viennent de la mémoire. */
const CACHE = 'retours-v10';
const ASSETS = ['./', './index.html', './scene.webp', './logo.webp', 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.url.includes('script.google.com') || req.url.includes('/preparation/')) return;   // l'app Préparation n'est pas gérée ici          // le serveur (scans) n'est jamais mis en cache
  if (req.mode === 'navigate') {                                                       // page : en ligne d'abord, mémoire si pas de réseau
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; })));
});
