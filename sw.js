const CACHE_PREFIX = 'siddhavidya-';
const CACHE_NAME = CACHE_PREFIX + 'v7';
const APP_SCOPE = self.registration.scope;
const APP_URL = (path) => new URL(path, APP_SCOPE).href;

// Keep this list limited to files required for the app shell.
// All icon paths must match the repository's /icons/ directory.
const PRECACHE_URLS = [
  APP_URL('./'),
  APP_URL('./index.html'),
  APP_URL('./manifest.webmanifest'),
  APP_URL('./icons/sv-192.png'),
  APP_URL('./icons/sv-512.png'),
  APP_URL('./icons/sv-maskable-512.png')
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(APP_SCOPE)) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          event.waitUntil(
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
          );
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;

        if (request.mode === 'navigate') {
          return (await caches.match(APP_URL('./index.html'))) ||
                 (await caches.match(APP_URL('./')));
        }

        return Response.error();
      })
  );
});
