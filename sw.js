const version='caldera-ipad-2',assets=['./','./app.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
const cache=await caches.open(version)
await cache.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))
await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
for(const k of await caches.keys())if(k.startsWith('caldera-ipad-')&&k!==version)await caches.delete(k)
await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return
event.respondWith((async()=>{
const cache=await caches.open(version)
let request=event.request
if(request.mode==='navigate')request=new URL('./',self.registration.scope).href
return await cache.match(request)||fetch(event.request)
})())
})
