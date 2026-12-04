const V='ctool-pwa-74';
const FILES=['./','index.html','app.css','manifest.webmanifest','version.json','c73-1.txt','c73-2.txt','c73-3.txt'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'no-store'}).then(r=>r.ok?c.put(f,r):null).catch(()=>null)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(V);const cached=()=>c.match(q,{ignoreSearch:true});
try{const res=await Promise.race([fetch(q,{cache:'no-store'}),new Promise((_,rj)=>setTimeout(()=>rj(new Error('t')),4000))]);if(res&&res.ok){c.put(q,res.clone());return res}return (await cached())||res}
catch(err){return (await cached())||(await c.match('index.html'))||Response.error()}})())});
