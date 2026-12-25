// Reisebuch – Offline-Betrieb. Bei jeder neuen Version VERSION erhöhen.
const VERSION = 'reisebuch-v4';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Wechselkurse nie aus dem Cache – die App merkt sich Kurse selbst
  if (url.hostname.includes('frankfurter')) return;
  // App-Seite: zuerst Netz (damit Updates ankommen), offline aus dem Cache
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(k => k.put('index.html', c)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // Rest (Icons, Schriften): Cache, im Hintergrund auffrischen
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSION).then(k => k.put(e.request, c)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
