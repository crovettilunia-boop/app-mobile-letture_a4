// Funziona senza internet: risponde dalla copia salvata e intanto cerca aggiornamenti.
const N='letture-1',F=['./','index.html','stile.css','locale.js','app.js','stampa.js','manifest.webmanifest','lib/jspdf.umd.min.js',
 ...['hero','scaffale','alto','lati','fondo','cornice','lettrice'].map(x=>`img/${x}.jpg`),...['cg','cgi','eb','ebi'].map(x=>`font/${x}.woff2`),'font/stampa-titoli.ttf','font/stampa-testo.ttf','icone/180.png','icone/192.png'];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('letture-')&&x!=N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||!q.url.startsWith(registration.scope))return;
 e.respondWith(caches.open(N).then(async c=>{const v=await c.match(q,{ignoreSearch:true}),r=fetch(q,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(q,x.clone());return x});
  if(v){e.waitUntil(r.catch(()=>{}));return v}return r}))});
