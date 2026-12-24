const version='caldera-ipad-7',assets=['./','./app.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png']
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
if(request.mode==='navigate'){
  const home=new URL('./',self.registration.scope)
  const target=new URL(request.url)
  if(target.pathname!==home.pathname&&target.pathname!==home.pathname+'index.html')return fetch(request)
  try{
    const page=await fetch(request,{cache:'no-cache'})
    if(page.ok){await cache.put(home.href,page.clone());return page}
    return await cache.match(home.href)||page
  }catch(e){return await cache.match(home.href)||Response.error()}
}
return await cache.match(request)||fetch(event.request)
})())
})
