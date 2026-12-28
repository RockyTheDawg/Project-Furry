// Retire only the former service worker for this repository's scope.
(async () => {
    if (!('serviceWorker' in navigator)) return;
    try {
        const scope = new URL('../', document.currentScript.src).href;
        const worker = new URL('sw.js', scope).href;
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const registration of registrations) {
            if (registration.scope !== scope) continue;
            if ([registration.active, registration.waiting, registration.installing].some(w => w && w.scriptURL === worker)) {
                await registration.unregister();
            }
        }
        if ('caches' in window) {
            await Promise.all((await caches.keys()).filter(key => key.startsWith('waypoint-')).map(key => caches.delete(key)));
        }
    } catch (error) { console.warn('Legacy cache cleanup could not finish:', error); }
})();
