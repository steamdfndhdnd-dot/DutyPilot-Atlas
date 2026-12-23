const key='dp-atlas-a55eefbc0d88'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dp-atlas-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))}