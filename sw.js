// Shows ticket notifications while the Hub is closed. It stores nothing.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch { /* shown without details */ }
  e.waitUntil(self.registration.showNotification(d.title || 'Thikra Hub', { body: d.body || '', tag: d.tag, renotify: !!d.tag, icon: 'icon-192.png', data: d.url || '#/tickets' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const url = new URL('./' + e.notification.data, self.registration.scope).href, open = (await self.clients.matchAll({ type: 'window' }))[0];
    if (!open) return self.clients.openWindow(url);
    await open.focus(); open.postMessage({ go: e.notification.data });
  })());
});
