/* ع ع: يخلي الموقع ينفتح بدون نت، ويستقبل إشعارات الجهاز. الصفحة نفسها من الشبكة أول دايم عشان ما تعلق نسخة قديمة.
   ملفات a/ وgeo/ اسمها فيه بصمة محتواها وما تتغير، فتطلع من الجهاز على طول. ولمن يتغير الملف يجي باسم جديد ونمسح القديم */
const C = 'ain-v1', FIX = /\/(a|geo)\/[^/]+$/;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const stem = p => p.replace(/-[0-9a-f]{8}\.(js|css|webp|woff2)$/, '');
async function fixed(req, u){ const x = await caches.open(C), hit = await x.match(req.url); if(hit) return hit; const r = await fetch(req.url); if(r.ok){ const c = r.clone(); x.put(req.url, c).then(async () => { const s = stem(u.pathname); if(s === u.pathname) return; for(const k of await x.keys()){ const p = new URL(k.url).pathname; if(p !== u.pathname && FIX.test(p) && stem(p) === s) x.delete(k); } }).catch(() => {}); } return r; }
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if(e.request.method !== 'GET' || u.origin !== location.origin) return; if(FIX.test(u.pathname)) return e.respondWith(fixed(e.request, u).catch(() => Response.error())); const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : e.request; e.respondWith(fetch(e.request).then(r => { if(r.ok){ const c = r.clone(); caches.open(C).then(x => x.put(key, c)); } return r; }).catch(() => caches.match(key).then(r => r || Response.error()))); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type:'window', includeUncontrolled:true }).then(w => w[0] ? w[0].focus() : self.clients.openWindow('./'))); });
