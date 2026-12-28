// Retirement worker for the former WayPoint app. No fetch interception.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
    await Promise.all((await caches.keys()).filter(key => key.startsWith('waypoint-')).map(key => caches.delete(key)));
    await self.clients.claim();
    await self.registration.unregister();
})()));
