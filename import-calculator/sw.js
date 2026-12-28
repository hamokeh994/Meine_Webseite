const C='import-calc-v11';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png?v=2','./icon-512.png?v=2','./apple-touch-icon.png','./fonts/cairo-arabic.woff2','./fonts/cairo-latin.woff2','./fonts/jetbrainsmono-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('import-calc-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
