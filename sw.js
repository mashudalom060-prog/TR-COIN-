const CACHE = 'tr-coin-cache-v1';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll(['./', './index.html', './manifest.webmanifest'])
    )
  );
});￼Enter
