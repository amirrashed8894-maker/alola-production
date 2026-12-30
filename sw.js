const C='alola-engineer-v1';const F=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
/* v38: only this site's own files are cached. The login server (other origin: session check, pallet numbers) always goes to the network —
   a stored reply was replayed offline (iPhone: an old «expired» answer logged staff out with no signal; pallets showed «متزامنة» offline).
   Only OK answers are stored; a 5xx/404 from the server falls back to the stored copy. Install bypasses the HTTP cache. */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const fromCache=q=>caches.open(C).then(c=>c.match(q).then(r=>r||c.match(q,{ignoreSearch:true})).then(r=>r||(q.mode==='navigate'?c.match('./index.html'):undefined)));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;let u;try{u=new URL(q.url)}catch(x){return}if(u.origin!==self.location.origin)return;
 e.respondWith(fetch(q).then(r=>{if(r&&r.ok&&r.type==='basic'){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp)).catch(()=>{});return r}return fromCache(q).then(x=>x||r)}).catch(()=>fromCache(q).then(x=>x||Response.error())))});
