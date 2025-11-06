self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('tamilbayan-static-v1').then(cache => {
      return cache.addAll([
        'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js',
        'https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.url.endsWith('.js')) {
    event.respondWith(
      caches.match(event.request).then(resp => resp || fetch(event.request))
    );
  }
});
