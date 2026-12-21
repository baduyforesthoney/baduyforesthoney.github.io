// Baduy Forest Honey — Service Worker v15.0
// Network-first for HTML/JS/JSON (no stale code bugs) + notification click routing
const CACHE_NAME = 'bfh-shell-v15.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './app.js?v=15.0',
  './manifest.json?v=15',
  './logo.png?v=15'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: 'reload' }).then((res) => {
            if (res && res.status === 200) return cache.put(url, res);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Bypass external APIs (Apps Script, Google Sign-In, Tailwind CDN, Fonts)
  if (url.origin !== self.location.origin) return;

  // Network-first for app shell & scripts so GitHub Pages commits show up immediately
  if (
    req.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.json')
  ) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => {
            if (hit) return hit;
            if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
              return caches.match('./index.html').then((shell) => shell || Response.error());
            }
            return Response.error();
          })
        )
    );
    return;
  }

  // Stale-while-revalidate for local images (logo.png, product & hamper photos)
  event.respondWith(
    caches.match(req).then((cached) => {
      const fresh = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached || Response.error());
      return cached || fresh;
    })
  );
});

// Tapping a reminder notification opens the exact tab inside the app
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const rawUrl = (event.notification.data && event.notification.data.url) || './';
  const targetUrl = new URL(rawUrl, self.registration.scope).href;

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if (client.url.startsWith(self.registration.scope) && 'focus' in client) {
          return client.focus().then((focused) => {
            const c = focused || client;
            if (rawUrl !== './' && c.url !== targetUrl && typeof c.navigate === 'function') {
              return c.navigate(targetUrl).catch(() => {});
            }
          });
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});

// Ready for optional external Web Push payloads (Step 5)
self.addEventListener('push', (event) => {
  if (!event.data) return;
  let data = {};
  try {
    data = event.data.json();
  } catch (_) {
    data = { title: 'Baduy Forest Honey', body: event.data.text() };
  }
  event.waitUntil(
    self.registration.showNotification(data.title || 'Baduy Forest Honey', {
      body: data.body || 'Time for a spoon of wild Baduy honey!',
      icon: './logo.png?v=15',
      badge: './logo.png?v=15',
      data: { url: data.url || './' }
    })
  );
});
