const P='hausbudget-',C=P+'v8';
const FILES=['./','./index.html','./style.css','./app.js','./sync.js','./export.js','./config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./fonts/cairo-arabic.woff2','./fonts/cairo-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
/* منحذف نسخنا القديمة بس: باقي أدوات الموقع إلها كاش على نفس الدومين */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&!r.redirected){const cp=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,cp)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
