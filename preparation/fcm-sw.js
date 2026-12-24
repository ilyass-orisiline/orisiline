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
// une seule notification à la fois : la nouvelle remplace la précédente (même « tag »)
messaging.onBackgroundMessage(p => {
  const d = (p && p.data) || {};
  return self.registration.showNotification(d.title || 'Orisiline Préparation', {
    body: d.body || '', tag: 'prepa', renotify: true,
    icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || './' }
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
