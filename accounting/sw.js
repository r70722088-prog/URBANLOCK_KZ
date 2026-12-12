const CACHE='ul-bookkeeping-v6';
const SHELL=['./','./index.html','./app.js','./manifest.webmanifest','./icon.svg','./catalog.json'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL))));
self.addEventListener('message',event=>{if(event.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('ul-bookkeeping-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 const inApp=url.pathname.includes('/URBANLOCK_KZ/accounting/')||url.pathname.endsWith('/URBANLOCK_KZ/pricelist.html');
 if(!inApp)return;
 event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   try{
     const fresh=await fetch(req,{cache:'no-store'});
     if(fresh.ok)await cache.put(req,fresh.clone());
     return fresh;
   }catch(error){
     const saved=await cache.match(req)||await cache.match('./index.html');
     if(saved)return saved;
     throw error;
   }
 })());
});
