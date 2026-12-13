const CACHE_NAME = 'aipe-ferrieres-v23';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './prevention-content.js',
  './app.js',
  './manifest.json',
  './logo-aipe.png',
  './icon-192.png',
  './icon-512.png',
  './assets/equipe/murielle.jpg',
  './assets/equipe/virginie.jpg',
  './assets/equipe/morgane.jpg',
  './assets/equipe/nora.jpg',
  './assets/equipe/fanny.jpg',
  './assets/equipe/claire.jpg'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url || '';
  // Ne jamais intercepter ni mettre en cache les appels API Google Apps Script
  if (url.includes('script.google.com') || url.includes('script.googleusercontent.com')) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
