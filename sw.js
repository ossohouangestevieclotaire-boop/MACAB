// MaCabine — Service Worker
// Permet l'installation comme application et le fonctionnement hors ligne

const CACHE = 'macabine-v1';
const OFFLINE_URL = '/';

// Fichiers à mettre en cache au premier chargement
const PRECACHE = [
  '/',
  '/index.html',
];

// Installation du service worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => {
      return cache.addAll(PRECACHE);
    }).then(() => self.skipWaiting())
  );
});

// Activation — nettoyer les anciens caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Interception des requêtes
self.addEventListener('fetch', event => {
  // Ne pas intercepter les appels API externes
  if (
    event.request.url.includes('paydunya.com') ||
    event.request.url.includes('reloadly.com') ||
    event.request.url.includes('callmebot.com') ||
    event.request.url.includes('api.')
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Mettre en cache la réponse fraîche
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => {
        // Hors ligne → retourner depuis le cache
        return caches.match(event.request)
          .then(cached => cached || caches.match(OFFLINE_URL));
      })
  );
});
