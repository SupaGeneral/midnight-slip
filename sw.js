const C='midnight-slip-ea7b4616d5';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('midnight-slip-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(Array.isArray(e.data))e.waitUntil(caches.open(C).then(async c=>{for(const u of e.data)if(!await c.match(u))await c.add(u).catch(()=>{})}))});
// pages: newest from the network, saved copy when offline. Everything else: saved copy first.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
  if(r.mode==='navigate')e.respondWith(fetch(r).catch(()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||c.match(new URL('./',self.location.href).href)))));
  else e.respondWith(caches.open(C).then(c=>c.match(r)).then(m=>m||fetch(r)))});
