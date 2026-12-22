const CACHE = 'sharpstrikes-app-v8';
const FILES = ['./launcher.html', './launcher.css', './launcher.js', './launcher-config.js', './favicon.ico?v=5', './favicon.svg', './favicon.png', './', './index.html', './styles.css', './theme.css?v=6', './winter.css', './typography.css?v=7', './Poppins-Regular.ttf', './Poppins-Medium.ttf', './Poppins-SemiBold.ttf', './Poppins-Bold.ttf', './script.js?v=2', './config.js', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './sharpstrikes-hero.jpg', './sharpstrikes-overworld.jpg', './sharpstrikes-profile.jpg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('sharpstrikes-app-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match(event.request)));
});
