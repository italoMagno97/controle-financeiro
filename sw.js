// Guarda o app no celular para abrir sem internet. Mude a versão a cada atualização.
const CACHE="financas-v10";
const ARQS=["./","./index.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQS.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
// rede primeiro, sem usar o cache do navegador (o GitHub Pages guarda por 10 min); cache do app só se estiver offline
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  const mesmo=new URL(e.request.url).origin===location.origin;
  const rede=mesmo?fetch(e.request.url,{cache:"no-cache",credentials:"same-origin"}):fetch(e.request);
  e.respondWith(rede.then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
