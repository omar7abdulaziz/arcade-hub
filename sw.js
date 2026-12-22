/* ع ع: يخلي الموقع ينفتح بدون نت، ويستقبل إشعارات الجهاز. الشبكة أول دايم عشان ما تعلق نسخة قديمة */
const C = 'ain-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if(e.request.method !== 'GET' || u.origin !== location.origin) return; const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : e.request; e.respondWith(fetch(e.request).then(r => { if(r.ok){ const c = r.clone(); caches.open(C).then(x => x.put(key, c)); } return r; }).catch(() => caches.match(key).then(r => r || Response.error()))); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type:'window', includeUncontrolled:true }).then(w => w[0] ? w[0].focus() : self.clients.openWindow('./'))); });
