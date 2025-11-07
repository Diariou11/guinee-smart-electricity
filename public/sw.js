const CACHE_NAME = 'guinea-smart-v1';
const OFFLINE_URL = '/offline.html';

const urlsToCache = [
  '/',
  '/offline.html',
  '/guinea-smart-logo.png',
  '/icon-192.png',
  '/icon-512.png'
];

// Installation du Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Cache ouvert');
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting();
});

// Activation et nettoyage des anciens caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Suppression ancien cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Stratégie de cache: Network First, fallback to Cache
self.addEventListener('fetch', (event) => {
  // Ignorer les requêtes non-GET
  if (event.request.method !== 'GET') return;

  // Ignorer les requêtes vers des APIs externes
  if (
    event.request.url.includes('supabase') ||
    event.request.url.includes('api')
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Si la réponse est valide, on la met en cache
        if (response && response.status === 200 && response.type === 'basic') {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return response;
      })
      .catch(() => {
        // En cas d'erreur réseau, on essaie le cache
        return caches.match(event.request).then((response) => {
          if (response) {
            return response;
          }
          // Si pas de cache et navigation, retourner la page offline
          if (event.request.mode === 'navigate') {
            return caches.match(OFFLINE_URL);
          }
        });
      })
  );
});

// Gestion des messages push (pour futures notifications)
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'Nouvelle notification',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [200, 100, 200],
    tag: 'guinea-smart-notification',
    actions: [
      { action: 'open', title: 'Ouvrir', icon: '/icon-192.png' },
      { action: 'close', title: 'Fermer', icon: '/icon-192.png' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('Guinea Smart Electricity', options)
  );
});

// Gestion des clics sur notifications
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'open') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Background Sync pour les opérations hors ligne
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-tickets') {
    event.waitUntil(syncTickets());
  }
  if (event.tag === 'sync-payments') {
    event.waitUntil(syncPayments());
  }
});

async function syncTickets() {
  // Récupérer les tickets en attente de synchronisation
  const cache = await caches.open('pending-tickets');
  const requests = await cache.keys();
  
  await Promise.all(
    requests.map(async (request) => {
      try {
        await fetch(request.clone());
        await cache.delete(request);
      } catch (error) {
        console.error('Erreur sync ticket:', error);
      }
    })
  );
}

async function syncPayments() {
  // Récupérer les paiements en attente
  const cache = await caches.open('pending-payments');
  const requests = await cache.keys();
  
  await Promise.all(
    requests.map(async (request) => {
      try {
        await fetch(request.clone());
        await cache.delete(request);
      } catch (error) {
        console.error('Erreur sync paiement:', error);
      }
    })
  );
}
