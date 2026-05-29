const CACHE_NAME = 'criando-croche-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/manifest.json',
  '/pages/ideias.html',
  '/pages/receitas.html',
  '/pages/loja.html',
  '/pages/favoritos.html',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/img/banner.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
