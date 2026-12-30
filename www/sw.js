/* Offline cache. Files are served from the cache at once and refreshed in the background,
   so the game opens with no connection and still picks up a new version on the next launch. */
const V='ww-35',F=["./","index.html","core.js","data.js","portrait.js","sim.js","events.js","player.js","depth.js","ui.js","depthui.js","three.min.js","art.js","troops.js","camp.js","realm.js","battle.js","battle3d.js","mapview.js","town.js","skills.js","items.js","life.js","walk.js","surv.js","cast-major.js","cast-minor.js","cast.js","asks.js","parts.js","unrest.js","guide.js","opening.js","tidings.js","art/manifest.json","manifest.webmanifest","icon-192.png","icon-512.png",
 "fonts/cinzel-latin-700-normal.woff2","fonts/alegreya-latin-400-normal.woff2","fonts/alegreya-latin-400-italic.woff2","fonts/alegreya-latin-700-normal.woff2","fonts/atkinson-hyperlegible-next-latin-400-normal.woff2","fonts/atkinson-hyperlegible-next-latin-700-normal.woff2"];
/* the artwork listed in art/manifest.json is cached too, so every picture is there offline */
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(F);try{const r=await c.match('art/manifest.json'),list=await r.json();if(Array.isArray(list))await c.addAll(list.map(f=>'art/'+f))}catch{}}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request).then(hit=>{const net=fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}).catch(()=>hit||c.match('index.html'));return hit||net})))});
