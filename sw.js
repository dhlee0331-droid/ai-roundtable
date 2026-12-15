// Minimal PWA Service Worker for 4대장 원탁회의
// Enables official "Install App" on Chrome PC & Mobile without caching API calls.
const CACHE_NAME = 'roundtable-shell-v2';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // Always let OpenRouter API & external requests pass straight through to network
  if (!event.request.url.startsWith(self.location.origin)) return;
  const req = event.request.mode === 'navigate'
    ? new Request(event.request, { cache: 'no-cache' })
    : event.request;
  event.respondWith(
    fetch(req).catch(() => caches.match(event.request))
  );
});
