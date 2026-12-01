// Ads paused: unregister any previously installed ad service worker
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => {
    self.registration.unregister();
});
