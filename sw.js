// Minimal PWA Service Worker for 4대장 원탁회의
// Enables official "Install App" on Chrome PC & Mobile without caching API calls.
const CACHE_NAME = 'roundtable-shell-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Always let OpenRouter API & external requests pass straight through to network
  if (!event.request.url.startsWith(self.location.origin)) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
