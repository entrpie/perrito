const CACHE_NAME = 'temperature-converter-v2';

// Lista de recursos estructurada con las nuevas rutas de carpetas
const ASSETS = [
  './',
  './index.html',
  './css/converter.css',
  './js/converter.js',
  './manifest.json',
  './img/icono.jpeg'
];

// Evento de instalación: Almacena los archivos en la caché local
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Cache abierto. Guardando archivos en carpetas...');
      return cache.addAll(ASSETS);
    })
  );
});

// Evento de recuperación (Fetch): Intercepta la red y prioriza la caché offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      return cachedResponse || fetch(event.request);
    })
  );
});