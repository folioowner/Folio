const CACHE = 'folio-v9-scroll';
const CORE = ['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await Promise.allSettled(['./icons/icon-192.png','./icons/icon-512.png'].map(x=>c.add(x)));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('folio-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;event.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r);if(res.ok)await c.put(r,res.clone()).catch(()=>{});return res}catch{const hit=await c.match(r);if(hit)return hit;if(r.mode==='navigate')return await c.match('./index.html')||Response.error();return Response.error()}})())});
