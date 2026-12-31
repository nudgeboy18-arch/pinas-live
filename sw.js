// opens fast and keeps the page itself; the radio streams are never touched
const C='radyo-4',F=['./','index.html','manifest.json','icon-180.png','icon-512.png','maestra1.jpg','aralin.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('radyo-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin||e.request.url.includes('?v=')||e.request.url.match(/\.mp[34]/))return; // ?v= is the update check: online only
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone(),q=new URL(e.request.url);q.search='';e.waitUntil(caches.open(C).then(c=>c.put(q.href,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
