const CACHE = 'plan-javier-v1';
const FILES = [
  '/plan-javier/',
  '/plan-javier/index.html',
  '/plan-javier/manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
