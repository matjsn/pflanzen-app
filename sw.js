const CACHE_NAME = 'pflanzen-app-v1';

// Network-first, fällt bei fehlender Verbindung auf den Cache zurück.
// Jede erfolgreich geladene Datei wird automatisch im Cache abgelegt,
// damit die App danach auch offline funktioniert.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
