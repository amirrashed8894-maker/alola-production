/* الصفحات من الموبايل على طول (أوفلاين)، والتحديث بينزل مع أي نسخة جديدة من الملف ده */
const C='alola-engineer-v13',O='alola-engineer-ocr-7',F=['index.html','packing.html','loading.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const at=f=>new URL(f,self.registration.scope).href;
const good=async(f,r)=>r.ok&&(!/html$/.test(f)||(await r.clone().text()).includes('alola-engineer-app'));
const get=async f=>{const r=await fetch(at(f),{cache:'reload'});if(!await good(f,r))throw new Error(f);await(await caches.open(C)).put(at(f),r.clone());return r};
self.addEventListener('install',e=>{e.waitUntil(Promise.all(F.map(get)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^alola-engineer-/.test(x)&&x!==C&&x!==O).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,s=self.registration.scope;if(q.method!=='GET'||!q.url.startsWith(s))return;const f=q.url.slice(s.length).split(/[?#]/)[0]||'index.html';
 if(f.startsWith('ocr/')){e.respondWith(caches.open(O).then(async c=>{const h=await c.match(at(f));if(h)return h;const r=await fetch(q);if(r.ok)c.put(at(f),r.clone());return r}));return}
 if(F.includes(f))e.respondWith(caches.open(C).then(c=>c.match(at(f))).then(h=>h||get(f).catch(()=>fetch(q))))});
