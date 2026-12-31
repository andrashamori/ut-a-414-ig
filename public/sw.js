// Az app net nélkül is megnyílik, és ez fogadja az értesítéseket.
const V = 'v20', FILES = ['/', '/app.js', '/core.js', '/scenes.js', '/map.js', '/levelek.js', '/dijak.js', '/seged.js', '/esemenyek.js', '/uzenetek.js', '/rejtett.js', '/napkelte.js', '/tuzijatek.js', '/nyelv.js', '/en.js', '/style.css', '/manifest.webmanifest', '/icon-192.png', '/fonts/figtree.woff2', '/fonts/figtree-ext.woff2', '/fonts/barlow.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.pathname.startsWith('/api/') || (u.origin !== location.origin && !/fonts\.g/.test(u.host))) return;
  const key = e.request.mode === 'navigate' && u.pathname === '/' ? '/' : e.request; // előbb a friss változat, net nélkül a mentett
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(V).then((x) => x.put(key, c)); } return r; }).catch(() => caches.match(key, { ignoreSearch: true })));
});
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(Promise.all([self.registration.showNotification(d.title || 'No Matter What', { body: d.body || '', tag: d.tag, renotify: !!d.tag, icon: '/icon-192.png', badge: '/badge.png', data: { url: d.url || '/' } }), self.clients.matchAll({ type: 'window' }).then((L) => L.forEach((c) => c.postMessage('friss')))]));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const url = new URL(e.notification.data.url, location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((L) => { const c = L[0]; if (!c) return self.clients.openWindow(url); c.postMessage({ url }); return c.focus(); }));
});
