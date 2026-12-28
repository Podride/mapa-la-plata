const C='mapalp-c5b879b054';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-cache'}).then(n=>{const c=n.clone();caches.open(C).then(k=>k.put('./index.html',c));return n}).catch(()=>caches.match('./index.html')));return}e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
