// Versione autonoma: quando la pagina non è dentro Claude, i dati e le foto stanno sul telefono (IndexedDB).
if(!window.claude&&!/claude/.test(location.hostname)){
 const apri=new Promise((ok,no)=>{const r=indexedDB.open('archivio-letture',1);
  r.onupgradeneeded=()=>{r.result.createObjectStore('doc');r.result.createObjectStore('foto')};
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 const op=async(s,m,f)=>{const d=await apri;return new Promise((ok,no)=>{const t=d.transaction(s,m),q=f(t.objectStore(s));
  t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no({code:/Quota/.test((t.error||q?.error)?.name)?'quota_exceeded':'unavailable'})})};
 const D={},U={},ascolti=[],cp=x=>JSON.parse(JSON.stringify(x)),canale='BroadcastChannel'in window?new BroadcastChannel('archivio'):null;
 const fondi=(a,b)=>{for(const k in b)if(k!='__proto__')a[k]=b[k]&&typeof b[k]=='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]=='object'&&!Array.isArray(a[k])?fondi({...a[k]},b[k]):b[k];return a};
 const manda=([c,f])=>f({docs:Object.keys(D).filter(k=>k.startsWith(c+'/')).map(k=>({id:k.slice(c.length+1),exists:true,data:()=>cp(D[k])})),metadata:{fromCache:false}});
 const avvisa=c=>ascolti.filter(a=>a[0]==c).forEach(manda);
 const leggi=async()=>{const [k,v,fk,fv]=await Promise.all([op('doc','readonly',s=>s.getAllKeys()),op('doc','readonly',s=>s.getAll()),op('foto','readonly',s=>s.getAllKeys()),op('foto','readonly',s=>s.getAll())]);
  Object.keys(D).forEach(x=>delete D[x]);k.forEach((x,i)=>D[x]=v[i]);fk.forEach((x,i)=>U[x]??=URL.createObjectURL(new Blob([fv[i].d],{type:fv[i].t})))};
 const pronto=leggi();
 canale&&(canale.onmessage=async()=>{await leggi();ascolti.forEach(manda)});
 const scrivi=async(p,v)=>{await op('doc','readwrite',s=>v?s.put(v,p):s.delete(p));if(v)D[p]=v;else delete D[p];avvisa(p.split('/')[0]);canale?.postMessage(1)};
 const db={doc:p=>({get:async()=>(await pronto,{exists:p in D}),set:async v=>{await pronto;await scrivi(p,cp(v))},update:async v=>{await pronto;if(!(p in D))throw{code:'invalid_argument'};await scrivi(p,fondi(cp(D[p]),cp(v)))},delete:async()=>{await pronto;await scrivi(p)}}),
  collection:c=>({onSnapshot:(f,err)=>{pronto.then(()=>{const a=[c,f];ascolti.push(a);manda(a)},err)}})};
 const assets={upload:async b=>{const id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),d=await b.arrayBuffer();await op('foto','readwrite',s=>s.put({d,t:b.type},id));U[id]=URL.createObjectURL(b);canale?.postMessage(1);return{id}},
  delete:async id=>{await op('foto','readwrite',s=>s.delete(id));if(U[id])URL.revokeObjectURL(U[id]);delete U[id]}};
 const downloads={save:async({filename,data})=>{const u=URL.createObjectURL(data),a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}};
 window.LOCALE={url:id=>U[id]||'',installata:matchMedia('(display-mode: standalone)').matches||navigator.standalone===true};
 window.claude={use:async n=>({db,assets,downloads}[n]||null)};
 navigator.storage?.persist?.().catch(()=>{});
 if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
