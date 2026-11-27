/* =====================================================================
   MY JEANNY COFFEE POS - offline helper (service worker)
   ---------------------------------------------------------------------
   The first time the POS opens with internet, this file saves a copy of
   every file below on the phone. After that the POS opens even with
   no signal at the market.

   IMPORTANT: after you change any file, change the version number below
   (for example from 'mjc-pos-v2' to 'mjc-pos-v3'). The phone then downloads the new files.
   ===================================================================== */

const CACHE = 'mjc-pos-v2';

// Every file the POS needs to work offline
const FILES = [
  './',
  './index.html',
  './styles/pos.css',
  './scripts/pos.js',
  './manifest.json',
  './images/logo.png',
  './images/icon-192.png',
  './images/icon-512.png',
];

// 1. Install: save all the files
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

// 2. Activate: delete copies from older versions
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

// 3. Fetch: try the internet first (to get updates), use the saved copy if offline
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
