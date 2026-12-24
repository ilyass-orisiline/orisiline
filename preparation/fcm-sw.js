/* Notifications de l'application Préparation (Firebase Cloud Messaging) */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyApEPaLNdk-NedR4B5_VRH7KS-lWvcbyJw',
  authDomain: 'orisiline-preparation.firebaseapp.com',
  projectId: 'orisiline-preparation',
  storageBucket: 'orisiline-preparation.firebasestorage.app',
  messagingSenderId: '592138174236',
  appId: '1:592138174236:web:ea4df25aaadb2114a104d9'
});
const messaging = firebase.messaging();
// Style « conversation » : une seule notification qui se complète (la plus récente en haut, avec l'heure).
// Elle repart à zéro quand l'app est ouverte (l'app ferme la notification).
messaging.onBackgroundMessage(async p => {
  const d = (p && p.data) || {};
  let items = [];
  try { const old = await self.registration.getNotifications({ tag: 'prepa' }); if (old.length && old[0].data && old[0].data.items) items = old[0].data.items; } catch (e) {}
  items.unshift({ t: d.time || '', p: d.p || 'Nouvelle commande' });
  items = items.slice(0, 8);
  const n = items.length;
  const tot = Number(d.total) || 0;
  const title = '📦 ' + tot + (tot > 1 ? ' confirmées' : ' confirmée') + ' · ' + n + (n > 1 ? ' nouvelles' : ' nouvelle');
  // \u200E : la ligne reste de gauche à droite (l'heure toujours à gauche) ; \u2068…\u2069 : le produit arabe s'affiche correctement
  const body = items.map(x => '\u200E' + (x.t ? x.t + '  ' : '') + '\u2068' + x.p + '\u2069').join('\n');
  return self.registration.showNotification(title, {
    body, tag: 'prepa', renotify: true,
    icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || './', items }
  });
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const w = list.find(c => c.url.indexOf('/preparation') >= 0);
    return w ? w.focus() : clients.openWindow(url);
  }));
});
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
