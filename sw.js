const V='pe-guide-v78',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='pe-meta').map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});

self.addEventListener('push',e=>{e.waitUntil((async()=>{let items=[];
try{const c=await caches.open('pe-meta');const r=await c.match('/__meta');if(r){const m=await r.json();if(m.api){const f=await fetch(m.api+'/due',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({dev:m.dev})});if(f.ok)items=(await f.json()).items||[]}}}catch(x){}
if(!items.length)items=[{id:'gen',t:'새 알림이 있어요. 눌러서 확인하세요.',url:'./?tab=inq'}];
for(const m of items.slice(0,3))await self.registration.showNotification('학교체육 길잡이',{body:m.t,icon:'icon-192.png',badge:'icon-192.png',tag:m.id||'n',data:{url:m.url||'./'}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./?tab=inq',self.registration.scope).href;
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.startsWith(self.registration.scope)&&'focus'in c){c.navigate(u);return c.focus()}}return clients.openWindow(u)}))});
