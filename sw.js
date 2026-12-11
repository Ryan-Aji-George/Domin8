const C='domin8-v10',F=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-180.png','icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const net=()=>fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(r,c))}return n});
e.respondWith(r.mode==='navigate'||r.url.endsWith('.html')?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))):caches.match(r,{ignoreSearch:true}).then(m=>m||net()))});
