self.addEventListener('install', (e) => {
    e.waitUntil(
      caches.open('quiz-master-cache').then((cache) => {
        return cache.addAll([
          '/',
          '/index.html',
          '/quiz.html',
          '/puzzle.html',
          '/tetris.html',
          '/css/style.css',
          '/js/quiz.js',
          '/js/questions.js',
          '/js/puzzle.js',
          '/js/tetris.js',
          '/manifest.json',
          '/icons/icon-192.png',
          '/icons/icon-512.png'
        ]);
      })
    );
  });
  
  self.addEventListener('fetch', (e) => {
    e.respondWith(
      caches.match(e.request).then((response) => {
        return response || fetch(e.request);
      })
    );
  });
  