const CACHE_NAME = 'temperature-converter-v1';
const ASSETS = [
  './',
  './index.html',
  './converter.css',
  './converter.js',
  './manifest.json',
  './icon512.png'
];

// Instalar el Service Worker i desar fitxers en memòria cau
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

// Interceptar peticions de xarxa per respondre des de la memòria cau si no hi ha internet
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      return cachedResponse || fetch(event.request);
    })
  );
});