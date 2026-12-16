const version='thinking-reader-v5'
const assets=['./','style.css','app.js','data.js','notes.js','chip.js','tip.js','mobile.js','manifest.webmanifest','book.jpg','tip.png','icon180.png','icon192.png','icon512.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(assets.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('thinking-reader-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(url.origin!==location.origin||event.request.method!=='GET')return
 const root=new URL(self.registration.scope).pathname
 if(!url.pathname.startsWith(root))return
 const path=url.pathname.slice(root.length)||'./'
 if(!assets.includes(path))return
 event.respondWith((async()=>{const cache=await caches.open(version);return await cache.match(path)||fetch(event.request)})())
})
