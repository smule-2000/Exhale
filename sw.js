const V="bloom-v5",CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"].concat(["m0","m1","m2","m3","m4","m5","m6","m7","mstart"].map(n=>`mood/${n}.png`),["river.png"].concat(["morning","tea","park","window","bath","path","dinner","night","sunset","books","vase"].map(n=>`p_${n}.jpg`)).map(n=>`mood/${n}`));
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque"))c.put(r,res.clone());return res;}).catch(()=>hit);
  return r.mode==="navigate"?(net.then(x=>x||hit)):(hit||net);}));});
