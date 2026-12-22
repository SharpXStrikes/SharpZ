const CACHE = 'sharpstrikes-app-v1';
const FILES = ['./', './index.html', './styles.css', './theme.css', './winter.css', './script.js', './config.js', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './sharpstrikes-hero.jpg', './sharpstrikes-overworld.jpg', './sharpstrikes-profile.jpg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
