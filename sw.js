// com internet busca a versão nova; sem internet usa a cópia guardada
const C='aurea-v3',ARQ=['./','index.html','manifest.webmanifest','icone.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(ARQ.map(u=>c.add(new Request(u,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).hostname.endsWith('.supabase.co'))return;
 e.respondWith(fetch(q.url,{cache:'no-cache',mode:q.mode=='navigate'?'same-origin':q.mode}).then(r=>{if(r.ok||r.type=='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(c=>c||(q.mode=='navigate'?caches.match('index.html'):Response.error()))))});
