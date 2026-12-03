self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('push', event => {
  event.waitUntil(self.registration.showNotification('Время выпить воды 💧', {
    icon: new URL('assets/icon-192.png', self.registration.scope).href,
    tag: 'water-reminder'
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const home = self.registration.scope;
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const existing = windows.find(client => client.url === home
      || client.url === new URL('index.html', home).href);
    if (existing) await existing.focus();
    else await self.clients.openWindow(home);
  })());
});
