const V='ps-v5';
const SDK=['app','auth','firestore'].map(n=>'https://www.gstatic.com/firebasejs/12.0.0/firebase-'+n+'.js');
const SHELL=['./','./index.html','./v4.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(SDK.concat(SHELL).map(u=>c.add(u)))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const sdk=u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/');
 if(sdk){e.respondWith(caches.open(V).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}));return}
 if(u.origin===location.origin&&!u.pathname.endsWith('/sw.js')){
  e.respondWith(caches.open(V).then(async c=>{
   try{const n=await fetch(r,{cache:'no-cache'});if(n.ok)c.put(r,n.clone());return n}
   catch(err){const h=await c.match(r,{ignoreSearch:true});if(h)return h;
    if(r.mode==='navigate'){for(const p of ['./index.html','./v4.html','./']){const f=await c.match(new URL(p,self.registration.scope));if(f)return f}}
    throw err}}));
 }});
