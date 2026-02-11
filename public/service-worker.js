// const CACHE_NAME = 'farmland-map-cache';
// const urlsToCache = [
//   '/',
//   '/index.html',
//   // Add other assets and map tiles to cache
// ];

// self.addEventListener('install', (event) => {
//   event.waitUntil(
//     caches.open(CACHE_NAME)
//       .then((cache) => {
//         return cache.addAll(urlsToCache);
//       })
//   );
// });

// self.addEventListener('fetch', (event) => {
//   event.respondWith(
//     caches.match(event.request)
//       .then((response) => {
//         if (response) {
//           return response;
//         }
//         return fetch(event.request);
//       })
//   );
// });


// sw.js









const CACHE_NAME = 'farmland-cache-v2';
const OFFLINE_URL = '/offline.html';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        '/',
        '/_next/static/css/',
        '/_next/static/chunks/',
        '/map-tiles/',
        '/icons/',
        '/manifest.json',
        OFFLINE_URL
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  // Network-first strategy for API calls
  if (event.request.url.includes('/api/')) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(OFFLINE_URL))
    );
  }
  // Cache-first for static assets
  else {
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request).catch(() => caches.match(OFFLINE_URL));
      })
    );
  }
});



// const CACHE_NAME = 'farmland-cache-v3';
// const OFFLINE_URL = '/offline.html';

// self.addEventListener('install', (event) => {
//   event.waitUntil(
//     caches.open(CACHE_NAME).then(cache => 
//       cache.addAll([
//         '/',
//         '/_next/static/chunks/main.js',
//         '/icons/*',
//         '/map-tiles/',
//         OFFLINE_URL
//       ])
//     )
//   );
// });