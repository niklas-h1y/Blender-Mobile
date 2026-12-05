const CACHE="blender-lite-v2";
const CORE=["./","./index.html","./src/styles.css","./src/main.jsx","./src/ui.js","./src/App.jsx","./src/components/Header.jsx","./src/components/Toolbar.jsx","./src/components/TouchActionBar.jsx","./src/components/Outliner.jsx","./src/components/PropertiesPanel.jsx","./src/engine/Viewport.jsx","./src/engine/meshData.js","./src/engine/editMode.js","./src/engine/modifiers.js","./src/engine/exporter.js","./public/manifest.json"];
self.addEventListener("install",event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE).catch(()=>{})));});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url),sameOrigin=url.origin===self.location.origin;
 event.respondWith(caches.match(event.request).then(cached=>{
  if(cached)return cached;
  return fetch(event.request).then(response=>{
   if(response.ok||response.type==="opaque"){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
   return response;
  }).catch(()=>sameOrigin?caches.match("./index.html"):Promise.reject(new Error("Offline resource unavailable")));
 }));
});
