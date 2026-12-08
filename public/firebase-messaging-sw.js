/* SAHABAT KALUPAN Service Worker for Background Push Notifications */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  if (!event.data) return;
  let payload = {};
  try {
    payload = event.data.json();
  } catch {
    payload = { notification: { title: 'SAHABAT KALUPAN', body: event.data.text() } };
  }

  const title = payload.notification?.title || 'SAHABAT KALUPAN';
  const options = {
    body: payload.notification?.body || '',
    icon: '/assets/aistudio/FB_IMG_1796723899180_24a9e8de.jpg',
    badge: '/assets/aistudio/FB_IMG_1796723899180_24a9e8de.jpg',
    data: payload.data || {},
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('/');
    }),
  );
});
