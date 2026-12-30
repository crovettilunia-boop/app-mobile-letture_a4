{
const $=s=>document.querySelector(s), vista=$('#vista'), dlg=$('#dlg');
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SPINE=[[[144,314],[144,410],[140,414],[108,414],[104,410],[102,392],[102,340],[104,314],[108,308],[114,308],[134,306],[140,310]],[[148,398],[148,260],[152,256],[158,254],[170,254],[192,254],[198,260],[198,272],[198,376],[198,420],[194,424],[154,424],[148,420]],[[202,408],[202,236],[206,232],[226,222],[266,232],[272,236],[272,404],[266,428],[262,432],[216,432],[208,428]],[[330,260],[330,390],[328,428],[324,432],[318,432],[286,432],[280,432],[276,428],[274,408],[274,262],[280,254],[288,246],[306,246],[326,256]],[[332,416],[332,284],[336,276],[340,272],[358,272],[366,276],[368,282],[368,288],[368,410],[368,416],[362,422],[338,422]],[[372,416],[372,276],[374,266],[378,262],[390,262],[404,262],[408,266],[408,276],[410,342],[410,368],[408,428],[404,432],[380,432],[376,428]],[[460,232],[460,392],[458,406],[452,416],[448,420],[418,410],[414,406],[412,260],[412,240],[412,232],[416,228],[422,226],[428,224],[438,224],[452,226]],[[468,420],[464,416],[462,318],[462,292],[464,258],[466,252],[478,240],[486,240],[496,240],[504,246],[510,252],[512,338],[512,398],[512,416],[508,420]],[[584,432],[566,416],[556,398],[550,378],[530,324],[526,312],[520,292],[520,272],[524,268],[530,266],[540,262],[556,274],[564,278],[566,286],[574,306],[580,322],[598,372],[610,404],[610,422],[604,426],[592,430],[584,432]],[[128,642],[128,532],[136,524],[172,522],[182,532],[182,618],[180,648],[176,652],[172,652],[138,652],[134,652],[130,648]],[[184,644],[184,504],[186,492],[190,488],[202,488],[228,488],[236,488],[244,494],[244,644],[240,648],[234,650],[198,648],[188,648]],[[246,648],[246,520],[250,516],[260,514],[274,514],[282,520],[286,534],[286,614],[284,660],[280,664],[260,664],[256,660]],[[340,508],[340,646],[336,650],[330,652],[292,652],[288,648],[288,508],[292,504],[308,494],[318,494],[336,504]],[[352,514],[368,510],[380,518],[386,522],[414,622],[420,642],[424,654],[418,658],[404,662],[398,664],[386,656],[378,650],[370,624],[366,606],[362,592],[354,562],[350,542],[346,530],[348,518]],[[658,520],[658,650],[652,660],[648,664],[614,664],[610,660],[608,648],[608,520],[622,506],[648,506],[652,510]],[[714,502],[714,548],[712,658],[708,662],[668,664],[662,658],[662,526],[662,504],[666,500],[678,490],[696,490],[700,490],[710,498]],[[756,518],[756,648],[752,652],[722,652],[716,646],[716,620],[716,520],[720,508],[724,504],[730,502],[750,512]],[[760,622],[760,498],[764,494],[784,482],[798,482],[802,486],[812,498],[812,634],[810,646],[806,650],[800,652],[772,652],[764,650],[760,646]],[[814,646],[814,528],[818,524],[830,514],[848,514],[864,526],[864,536],[864,620],[864,646],[860,650],[836,652],[820,652]],[[920,510],[920,646],[916,650],[904,650],[880,650],[872,648],[868,644],[866,512],[868,500],[872,494],[882,494],[904,494],[914,494],[918,498]],[[128,864],[128,762],[130,750],[134,746],[158,744],[164,750],[164,866],[160,872],[138,870]],[[222,726],[222,780],[220,876],[216,880],[212,882],[180,882],[172,880],[168,876],[168,860],[168,726],[172,722],[182,720],[210,720],[218,722]],[[286,740],[286,868],[284,878],[280,882],[262,882],[228,872],[224,868],[224,792],[224,740],[228,736],[238,734],[272,734],[282,736]],[[290,862],[290,726],[296,716],[300,712],[324,712],[338,722],[342,726],[342,790],[342,866],[338,870],[294,870],[290,866]],[[346,864],[346,748],[350,744],[364,734],[380,734],[394,744],[398,748],[398,776],[398,866],[394,870],[370,870],[354,870]],[[734,750],[734,866],[728,872],[694,870],[690,866],[690,814],[690,756],[690,750],[698,740],[702,736],[714,736],[730,746]],[[782,740],[782,864],[782,876],[778,880],[750,882],[742,880],[738,876],[736,864],[736,738],[746,728],[750,724],[770,724],[774,728]],[[834,728],[834,876],[830,880],[796,882],[790,880],[786,876],[786,852],[786,718],[790,714],[798,714],[812,714],[822,714],[826,718]],[[888,720],[888,864],[884,868],[878,870],[848,870],[842,868],[838,864],[838,718],[846,710],[850,706],[884,716]],[[920,750],[920,866],[916,870],[896,870],[890,864],[890,750],[898,744],[914,738],[918,742]],[[290,942],[290,1000],[288,1102],[284,1106],[274,1108],[254,1108],[240,1106],[236,1102],[236,1090],[236,944],[244,934],[248,930],[278,928],[282,932]],[[292,998],[292,960],[296,956],[318,944],[338,956],[344,960],[344,1056],[342,1090],[338,1094],[308,1094],[296,1094],[292,1090],[292,1062]],[[386,1098],[380,1094],[376,1086],[372,1070],[358,1024],[354,1010],[350,990],[348,986],[358,972],[362,968],[380,974],[386,978],[390,986],[394,1002],[404,1034],[412,1062],[418,1082],[414,1090],[408,1094],[390,1098]],[[490,956],[490,998],[490,1090],[486,1094],[478,1094],[434,1094],[430,1094],[426,1090],[424,1066],[424,956],[428,952],[448,942],[464,942],[486,952]],[[494,1090],[494,942],[498,932],[502,928],[510,926],[534,926],[550,938],[554,942],[554,950],[552,1090],[548,1094],[538,1094],[504,1094],[498,1094]],[[600,966],[600,1102],[596,1106],[590,1108],[570,1108],[560,1106],[556,1102],[556,1078],[556,968],[564,956],[568,952],[588,952],[592,956]],[[608,1106],[604,1102],[604,1064],[604,958],[608,946],[612,942],[624,940],[634,940],[646,952],[652,956],[652,1076],[650,1102],[646,1106]],[[714,940],[714,1090],[714,1102],[710,1106],[692,1108],[674,1108],[660,1106],[656,1102],[654,1090],[654,942],[656,930],[660,926],[674,926],[686,926],[704,926],[708,930]],[[766,1098],[758,1092],[748,1066],[740,1042],[730,1002],[722,974],[730,956],[734,952],[744,950],[752,958],[758,964],[768,988],[778,1018],[784,1038],[792,1066],[796,1080],[798,1086],[794,1090],[784,1094],[778,1096],[768,1098]],[[114,1334],[114,1216],[118,1212],[140,1210],[146,1216],[146,1334],[142,1338],[120,1338]],[[194,1186],[194,1332],[190,1336],[158,1338],[150,1332],[148,1194],[150,1186],[158,1176],[162,1172],[184,1172],[188,1176]],[[196,1328],[196,1168],[200,1164],[222,1152],[228,1152],[246,1164],[250,1168],[250,1222],[250,1344],[246,1348],[204,1350],[198,1344]],[[304,1186],[304,1328],[304,1332],[300,1336],[288,1338],[270,1338],[258,1336],[254,1332],[252,1298],[252,1190],[254,1186],[258,1176],[262,1172],[272,1170],[286,1170],[300,1182]],[[342,1214],[342,1334],[338,1346],[334,1350],[316,1350],[312,1344],[308,1334],[308,1200],[312,1196],[320,1196],[330,1196],[336,1196],[340,1200]],[[392,1196],[392,1326],[390,1344],[386,1348],[352,1350],[346,1344],[344,1332],[344,1194],[352,1182],[356,1178],[378,1178],[382,1182],[390,1192]],[[440,1176],[440,1332],[440,1344],[436,1348],[430,1350],[404,1350],[398,1348],[394,1344],[394,1178],[408,1162],[426,1162]],[[444,1332],[444,1166],[452,1156],[456,1152],[482,1152],[496,1162],[500,1168],[500,1344],[496,1348],[452,1350],[444,1344]],[[548,1182],[548,1320],[548,1332],[544,1336],[538,1338],[514,1338],[508,1336],[504,1332],[502,1240],[502,1212],[504,1182],[510,1176],[530,1176],[542,1178]],[[552,1332],[552,1200],[560,1190],[564,1186],[574,1186],[590,1196],[594,1200],[594,1296],[586,1346],[582,1350],[562,1350],[558,1346]],[[784,1196],[792,1192],[812,1196],[820,1198],[824,1202],[816,1240],[806,1302],[802,1322],[800,1330],[794,1338],[782,1338],[776,1336],[766,1334],[760,1330],[762,1310],[768,1278],[780,1216]],[[804,1326],[806,1316],[812,1282],[822,1226],[832,1176],[838,1166],[848,1160],[858,1160],[864,1160],[868,1164],[878,1178],[878,1188],[876,1202],[866,1258],[860,1292],[856,1320],[854,1330],[850,1334],[840,1334],[830,1334],[818,1332],[808,1330]],[[880,1332],[880,1192],[888,1184],[892,1180],[902,1180],[916,1188],[920,1194],[920,1334],[918,1344],[914,1348],[886,1348],[882,1344]]];
const GENERI=['Fantasy','Romantasy','Urban Fantasy','Romance','Young Adult','Sport Romance','New Adult'];
const STATI=['Letto','In lettura','Da leggere','Abbandonato','Rilettura'];
const FORMATI=['Cartaceo','Ebook','Audiobook'];
const COLORI=['#8e2036','#b5532d','#d19a2e','#6f7d3a','#2f6b62','#3e5f94','#6d4a86','#b8708a','#7a4d31','#4a4a52'];
const VOTI=[['trama','Trama'],['scrittura','Scrittura'],['personaggi','Personaggi'],['ambientazione','Ambientazione'],['coinvolgimento','Coinvolgimento'],['romance','Romance']];
const TAPPE=['0–25% · Inizio lettura','25–50% · Sviluppo','50–75% · Svolta','75–100% · Verso il finale'];
// domande del diario: sezione -> [titolo, [campo, domanda]...]
const PAGINE={
 storia:['Dentro la storia',[['trama','Se dovessi raccontare la trama a un’amica…'],['mondo','I luoghi, l’atmosfera e le regole di questo mondo'],['svolta','Il momento in cui tutto cambia'],['finale','Come finisce la storia e cosa rimane in sospeso?']]],
 personaggi:['Personaggi e legami',[['protagonisti','Chi sono i protagonisti e come cambiano?'],['secondario','Un personaggio secondario che meritava più spazio'],['tifo','Per chi ho fatto il tifo e chi mi ha fatto perdere la pazienza?'],['legame','Una coppia, un’amicizia o una rivalità che ricorderò']]],
 recensione:['La mia recensione',[['incollata','Cosa mi ha tenuta incollata alle pagine?'],['interesse','Dove ho perso interesse? Cosa avrei cambiato?'],['scena','La scena che mi è rimasta dentro e il perché'],['giudizio','Il mio giudizio, a libro appena chiuso'],['rileggerei','Lo rileggerei?'],['consiglierei','A chi lo consiglierei?']]],
 tempo:['A distanza di tempo',[['mente','Senza rileggere gli appunti, cosa mi torna in mente per primo?'],['vivendo','Cosa stavo vivendo mentre leggevo questa storia?'],['idea','Rileggendo le prime impressioni, su cosa ho cambiato idea?'],['frase','Una frase che oggi ha un significato diverso per me']]]};
const TEORIA=[['sospetto','Chi mi insospettisce e quale dettaglio mi ha messo la pulce nell’orecchio?'],['teoria','La mia teoria e gli indizi che la sostengono'],['finale','Come immagino che andrà a finire?'],['dopo','Dopo il finale, cosa avevo intuito e cosa mi era sfuggito?']];
const SCHEDE=[['scheda','Scheda'],['diario','Impressioni'],['frasi','Frasi'],['teorie','Teorie'],['storia','Storia'],['personaggi','Personaggi'],['recensione','Recensione'],['tempo','Nel tempo']];
const INDICE=[['profilo','Il mio profilo di lettrice'],['obiettivi','Obiettivi di lettura e TBR'],['registro','Registro delle letture'],['catalogo','Catalogo generale'],['saghe','Archivio delle saghe'],['scaffale','Libreria da colorare'],['frasi','Frasi da ricordare'],['teorie','Teorie e sospetti'],['classifiche','Classifiche e preferiti'],['abbandonati','Libri abbandonati'],['riletture','Riletture'],['autori','Indice per autore'],['generi','Indice per genere'],['note','Note e spazio libero']];

/* ---------- dati ---------- */
const COL=['libri','saghe','classifiche','note','meta'];
const S=Object.fromEntries(COL.map(c=>[c,{}]));
const pronto={}, pend={}, volo={};
let db=null, assets=null, sample=null, scarica=null, limiti={}, errore='', filtro='Tutti', cerca='', tab='scheda', pagScaf=0, anno=new Date().getFullYear(), sporco=false;
const clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
const stab=x=>JSON.stringify(x,(k,v)=>v&&typeof v=='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(i=>[i,v[i]])):v);
const doc=p=>{const [c,i]=p.split('/');return S[c][i]};
const get=(o,p)=>p.split('.').reduce((a,k)=>a?.[k],o);
const nuovoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const tutto=()=>COL.every(c=>pronto[c]);
function metti(d,p,v){
 if(!tutto()){toast('Aspetta un momento, sto ancora aprendo l’archivio.');return false}
 const [c,i]=d.split('/'), o=S[c][i]??={}; const k=p.split('.'); let a=o;
 k.slice(0,-1).forEach((x,n)=>{ if(a[x]==null||typeof a[x]!='object') a[x]=/^\d+$/.test(k[n+1])?[]:{}; a=a[x]; if(Array.isArray(a)&&/^\d+$/.test(k[n+1])) for(let j=0;j<=+k[n+1];j++) a[j]??={} });
 a[k.at(-1)]=v; (pend[d]??=new Set).add(k[0]); segna('Salvo…'); clearTimeout(volo[d+'t']); volo[d+'t']=setTimeout(()=>salva(d),600); return true}
async function salva(d){
 if(volo[d]||!pend[d]?.size||!db) return;
 const ks=[...pend[d]], o=doc(d); delete pend[d]; if(!o) return;
 volo[d]=new Set(ks); const dati=clone(Object.fromEntries(ks.map(k=>[k,o[k]??''])));
 try{ const r=db.doc(d);
  try{ await r.update(dati) }catch(x){ if(x.code!='invalid_argument') throw x; if((await r.get()).exists) throw x; await r.set(dati) }
  volo[d+'n']=0; if(!Object.keys(pend).length) segna('Salvato')
 }catch(x){ (pend[d]??=new Set); ks.forEach(k=>pend[d].add(k)); segna('Non salvato');
  if(x.code=='quota_exceeded') toast('Lo spazio dell’archivio è pieno.');
  else { volo[d+'n']=(volo[d+'n']||0)+1; toast('Non riesco a salvare. Controlla la connessione: il testo resta qui.'); if(volo[d+'n']<6) setTimeout(()=>salva(d),4000*volo[d+'n']) } 
  delete volo[d]; return }
 delete volo[d]; if(pend[d]?.size) salva(d)}
const salvaTutto=()=>Object.keys(pend).forEach(salva);
addEventListener('visibilitychange',()=>document.hidden&&salvaTutto()); addEventListener('pagehide',salvaTutto);
let stato=''; function segna(t){stato=t;const x=$('#stato');if(x)x.textContent=t}
async function elimina(d){const [c,i]=d.split('/');clearTimeout(volo[d+'t']);delete pend[d];await db.doc(d).delete();delete S[c][i]}

function ascolta(){ COL.forEach(c=>{
 db.collection(c).onSnapshot(q=>{
  const m={}; q.docs.forEach(x=>{const d=c+'/'+x.id,v=clone(x.data()); [pend[d],volo[d]].forEach(s=>s?.forEach?.(k=>v[k]=clone(S[c][x.id]?.[k]))); m[x.id]=v});
  Object.keys(S[c]).forEach(i=>{if(!m[i]&&(pend[c+'/'+i]||volo[c+'/'+i])) m[i]=S[c][i]});
  const prima=tutto(), cambia=stab(m)!=stab(S[c]); S[c]=m;
  if(!q.metadata.fromCache) pronto[c]=true;
  if(tutto()){errore='';clearTimeout(ritardo)}
  if(cambia||prima!=tutto()) ridisegna()
 },x=>{errore='Non riesco ad aprire l’archivio. Chiudi e riapri l’app.';ridisegna()})})}
let ritardo;
function ridisegna(){const a=document.activeElement; if(vista.contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.type!='checkbox'){sporco=true;return} sporco=false;disegna(true)}
vista.addEventListener('focusout',()=>setTimeout(()=>sporco&&ridisegna(),250));

/* ---------- pezzi ---------- */
const libri=()=>Object.entries(S.libri).map(([id,b])=>({id,...b})).sort((a,b)=>(+b.n||0)-(+a.n||0));
const letto=b=>b.stato=='Letto'||b.stato=='Rilettura';
const data=d=>/^\d{4}-\d\d-\d\d/.test(d||'')?d.slice(8,10)+'/'+d.slice(5,7)+'/'+d.slice(0,4):(d||'');
const oggi=()=>{const d=new Date;return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const url=id=>window.LOCALE?LOCALE.url(id):'/_blob/'+id;
const colore=(b,i)=>COLORI.includes(b.colore)?b.colore:COLORI[(b.n||i)%COLORI.length];
const slug=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'x';
const stelle=n=>`<span class="st" role="img" aria-label="${+n||0} stelle su 5">${'★'.repeat(+n||0)}<s>${'★'.repeat(5-(+n||0))}</s></span>`;
const cop=b=>`<div class="cop">${/^[\w-]+$/.test(b.cover||'')?`<img loading="lazy" src="${e(url(b.cover))}" alt="Copertina di ${e(b.titolo)}">`:`<i>${e(b.titolo||'Senza titolo')}</i>`}</div>`;
const testa=(t,sub='')=>`<header class="testa"><h1${t.length>25?' class="lungo"':''}>${e(t)}</h1></header><div class="foglio">${sub?`<p class="sotto">${sub}</p>`:''}`;
const coda='</div><div class="coda"></div>';
const barra=(h,t)=>`<div class="barra"><a href="#${h}">‹ ${t}</a><span id="stato" role="status">${stato}</span></div>`;
const campo=(d,p,l,o={})=>{const v=e(get(doc(d),p)),id='c-'+slug(d+'-'+p),x=`id="${id}" data-d="${d}" data-p="${p}"`;
 return `<label class="c"><span>${l}</span>${o.righe?`<textarea ${x} rows="${o.righe}">${v}</textarea>`:`<input ${x} type="${o.tipo||'text'}" value="${v}" ${o.lista?`list="${o.lista}"`:''} ${o.num?'inputmode="numeric"':''} autocomplete="off">`}</label>`};
const scelta=(d,p,vs)=>`<div class="chips">${vs.map(v=>`<button type="button" class="chip" data-a="scegli" data-d="${d}" data-p="${p}" data-v="${e(v)}" aria-pressed="${get(doc(d),p)===v}">${e(v)}</button>`).join('')}</div>`;
const stelline=(d,p,l,c='')=>{const n=+get(doc(d),p)||0;return `<div class="voto ${c}"><span>${l}</span><span class="stelle" role="group" aria-label="${l}">${[1,2,3,4,5].map(i=>`<button type="button" class="${i<=n?'on':''}" data-a="stella" data-d="${d}" data-p="${p}" data-v="${i}" aria-label="${i} su 5" aria-pressed="${i==n}">${i<=n?'★':'☆'}</button>`).join('')}</span></div>`};
const riga=(b,m,dx='')=>`<a class="riga" href="#libro-${b.id}">${cop({...b,titolo:b.titolo?.[0]||'?'})}<span><b>${e(b.titolo||'Senza titolo')}</b>${m.filter(Boolean).map(x=>`<small>${x}</small>`).join('')}</span><span>${dx}</span></a>`;
const vuoto=(t,b='')=>`<p class="vuoto">${t}</p>${b?`<p style="text-align:center">${b}</p>`:''}`;
const bAgg='<button class="b" type="button" data-a="aggiungi">Aggiungi un libro</button>';
const uniti=(...x)=>x.filter(Boolean).map(e).join(' · ');

/* ---------- viste ---------- */
const V={
libreria(){
 const L=libri(), n=S.meta.profilo?.nome, q=cerca.toLowerCase();
 const F=L.filter(b=>(filtro=='Tutti'||b.stato==filtro)&&(!q||[b.titolo,b.autore,b.saga,b.genere].join(' ').toLowerCase().includes(q)));
 return `<div class="hero${L.length?'':' corta'}"><img src="img/hero.jpg" alt="Archivio delle Letture, Book Journal"></div><div class="foglio">
 <h1 class="nas">Archivio delle Letture</h1>${n?`<h2 style="text-align:center;margin-top:16px">L’archivio di ${e(n)}</h2>`:''}
 ${L.length?`<label class="c"><span class="nas">Cerca</span><input id="cerca" type="search" placeholder="Cerca titolo, autore, saga…" value="${e(cerca)}"></label>
 <div class="scorri">${['Tutti',...STATI].map(s=>`<button type="button" class="chip" data-a="filtro" data-v="${s}" aria-pressed="${filtro==s}">${s} ${s=='Tutti'?L.length:L.filter(b=>b.stato==s).length}</button>`).join('')}</div>
 <div class="griglia" id="griglia">${F.map(b=>`<a class="libro" href="#libro-${b.id}">${cop(b)}<b>${e(b.titolo||'Senza titolo')}</b>${b.voti?.finale?stelle(b.voti.finale):`<small>${e(b.stato||'')}</small>`}</a>`).join('')||'</div><div>'+vuoto('Nessun libro qui.')}</div>`
 :vuoto('La libreria è ancora vuota.<br>Fotografa la prima copertina e comincia da lì.',bAgg)}${window.LOCALE&&!LOCALE.installata?'<p class="sotto" style="margin-top:22px">Prima di inserire i libri aggiungi l’app alla schermata Home e aprila da lì: i libri restano dove li scrivi.</p>':''}`+coda},
registro(){const L=libri().filter(b=>b.stato!='Da leggere');
 return testa('Registro delle letture')+(L.length?L.map(b=>riga(b,[uniti('n. '+(b.n||'?'),b.autore),uniti(b.formato),b.inizio||b.fine?`${data(b.inizio)||'…'} → ${data(b.fine)||'…'}`:''],stelle(b.voti?.finale))).join(''):vuoto('Qui compaiono i libri iniziati e finiti.',bAgg))+coda},
catalogo(){const L=libri().reverse();
 return testa('Catalogo generale','Ogni libro ha il suo numero progressivo.')+(L.length?L.map(b=>riga(b,[e(b.autore),uniti(b.saga&&b.saga+(b.volume?', vol. '+b.volume:''),b.genere,b.pagine&&b.pagine+' pagine')],'n. '+e(b.n||'?'))).join(''):vuoto('Il catalogo è vuoto.',bAgg))+coda},
indice(){return testa('Indice dell’archivio')+INDICE.map(([h,t])=>{const L=libri(),c={registro:L.filter(b=>b.stato!='Da leggere').length,catalogo:L.length,saghe:saghe().length,scaffale:L.filter(letto).length,frasi:L.reduce((a,b)=>a+(b.citazioni||[]).length,0),teorie:L.reduce((a,b)=>a+(b.teorie||[]).length,0),abbandonati:L.filter(b=>b.stato=='Abbandonato').length,riletture:L.reduce((a,b)=>a+(b.riletture||[]).length,0),autori:new Set(L.map(b=>b.autore).filter(Boolean)).size,generi:new Set(L.map(b=>b.genere).filter(Boolean)).size,note:Object.keys(S.note).length}[h];return `<a class="ind" href="#${h}">${t}<u></u><em>${c||''}</em></a>`}).join('')+coda},
profilo(){const d='meta/profilo',g=doc(d)?.generi||[];
 return testa('Il mio profilo di lettrice')+`<div class="barra"><span></span><span id="stato" role="status">${stato}</span></div><img class="ritratto" src="img/lettrice.jpg" alt="Una lettrice accanto a una finestra gotica">
 <div class="due">${campo(d,'nome','Nome')}${campo(d,'alias','Alias')}</div>${campo(d,'iniziato','Archivio iniziato il',{tipo:'date'})}
 <h3>Generi preferiti</h3><div class="chips">${GENERI.map(x=>`<button type="button" class="chip" data-a="genere" data-v="${x}" aria-pressed="${g.includes(x)}">${x}</button>`).join('')}</div>${campo(d,'altro','Altro')}
 ${campo(d,'amo','Tropes che amo',{righe:3})}${campo(d,'evito','Tropes che evito',{righe:3})}${campo(d,'rapporto','Il mio rapporto con la lettura',{righe:5})}
 <div class="az"><a class="b" style="font-style:normal;color:#fdeccf;text-decoration:none" href="#obiettivi">Obiettivi e TBR</a></div>
 <h3>Stampa</h3><p>Crea un PDF A4 con la grafica del diario.</p><button class="b pieno" type="button" data-a="stampa">Stampa l’archivio</button>
 <h3>Copia di sicurezza</h3><p>${window.LOCALE?'I libri stanno solo su questo telefono: scarica una copia ogni tanto.':'Scarica tutto quello che hai scritto, o riprendi una copia.'}</p><div class="az">${scarica?'<button class="b chiaro" type="button" data-a="json">Scarica l’archivio completo</button><button class="b chiaro" type="button" data-a="csv">Catalogo per foglio di calcolo</button>':''}<label class="b chiaro" for="fimp">Importa una copia<input type="file" id="fimp" accept=".json,application/json"></label></div>`+coda},
obiettivi(){const d='meta/obiettivi',o=doc(d)||{},y=String(new Date().getFullYear()),n=libri().filter(b=>letto(b)&&(b.fine||'').startsWith(y)).length,m=+o.libri||0;
 const sp=(k,t)=>`<label class="sp"><input type="checkbox" id="o-${k}" data-d="${d}" data-p="fatti.${k}" ${o.fatti?.[k]?'checked':''}><span>${t}</span></label>`;
 const T=libri().filter(b=>b.stato=='Da leggere').reverse();
 return testa('Obiettivi di lettura')+barra('indice','Indice')+`<div class="due">${campo(d,'libri','Libri da leggere quest’anno',{num:1})}${campo(d,'saghe','Saghe da iniziare o finire',{num:1})}</div>
 <p style="margin-top:12px">${m?`${n} su ${m} letti nel ${y}`:`${n} letti nel ${y}`}</p>${m?`<div class="prog"><i style="width:${Math.min(100,n/m*100)}%"></i></div>`:''}
 ${sp('libri','Raggiungere il numero di libri')}${sp('autori','Scoprire nuovi autori')}${sp('saghe','Completare o iniziare le saghe')}${sp('genere','Leggere un genere fuori dalla mia comfort zone')}${sp('cuore','Rileggere un mio libro del cuore')}${sp('tbr','Ridurre la TBR')}${sp('altro','Altro:')}${campo(d,'altro','<span class="nas">Altro obiettivo</span>')}
 <h2>La mia TBR (libri da leggere)</h2><form id="ftbr" class="az" style="margin:0 0 8px"><input id="tbr" placeholder="Titolo da aggiungere" aria-label="Titolo da aggiungere"><button class="b">Aggiungi</button></form>
 ${T.map(b=>riga(b,[e(b.autore)])).join('')||vuoto('Nessun libro in attesa.')}`+coda},
saghe(){const G=saghe();return testa('Archivio delle saghe')+barra('indice','Indice')+(G.map(g=>`<a class="ind" href="#saga-${g.k}">${e(g.nome)}<u></u><em>${g.b.filter(letto).length} / ${g.b.length}</em></a>`).join('')||vuoto('Scrivi il nome della saga nella scheda di un libro e la trovi qui.'))+coda},
saga(k){const g=saghe().find(x=>x.k==k);if(!g)return V.saghe();const d='saghe/'+k,b0=g.b[0];
 return testa(g.nome)+barra('saghe','Saghe')+`<p>${uniti(b0.autore,b0.genere)}</p><p class="et">Stato</p>${scelta(d,'stato',['In corso','Conclusa','In pausa','Abbandonata'])}
 ${g.b.map(b=>riga(b,[uniti(b.volume&&'vol. '+b.volume,'scheda n. '+(b.n||'?')),b.fine&&letto(b)?'letto il '+data(b.fine):e(b.stato)],stelle(b.voti?.finale))).join('')}
 ${campo(d,'ricordare','Dove eravamo rimasti? Cosa voglio ricordare prima del seguito?',{righe:4})}${campo(d,'giudizio','Il mio giudizio sulla saga',{righe:4})}`+coda},
scaffale(){const L=libri().filter(letto).reverse(),N=SPINE.length,P=Math.max(1,Math.ceil(L.length/N));pagScaf=Math.min(pagScaf,P-1);const Q=L.slice(pagScaf*N,(pagScaf+1)*N);
 return `<h1 class="nas">La mia libreria</h1><div class="scaf"><img src="img/scaffale.jpg" alt="Libreria illustrata con dorsi da colorare e un gatto addormentato"><svg viewBox="0 0 1055 1491">${Q.map((b,i)=>`<a href="#libro-${b.id}" aria-label="${e(b.titolo)}"><title>${e(b.titolo)}</title><polygon points="${SPINE[i].map(p=>p.join()).join(' ')}" fill="${colore(b,i)}"/></a>`).join('')}</svg></div><div class="foglio">${barra('indice','Indice')}
 <p>${L.length?`Ogni libro letto colora un dorso: ${Q.length} su ${N}. Tocca un dorso per aprire la scheda; il colore si cambia da lì.`:'Ogni libro letto colorerà un dorso. Per ora la libreria è tutta da riempire.'}</p>
 ${P>1?`<div class="az">${pagScaf?'<button class="b chiaro" type="button" data-a="scaf" data-v="-1">Libreria precedente</button>':''}${pagScaf<P-1?'<button class="b chiaro" type="button" data-a="scaf" data-v="1">Libreria successiva</button>':''}</div>`:''}</div>`},
frasi(){const L=libri().flatMap(b=>(b.citazioni||[]).filter(c=>c.testo).map(c=>({b,c})));return testa('Frasi da ricordare')+barra('indice','Indice')+(L.map(({b,c})=>`<div class="riquadro"><p class="frase">«${e(c.testo)}»</p><a class="link" href="#libro-${b.id}">${uniti(c.voce,b.titolo,c.pagina&&'p. '+c.pagina)}</a></div>`).join('')||vuoto('Le frasi che salvi in ogni libro si raccolgono qui.'))+coda},
teorie(){const L=libri().flatMap(b=>(b.teorie||[]).map(c=>({b,c})));return testa('Teorie e sospetti')+barra('indice','Indice')+(L.map(({b,c})=>`<div class="riquadro"><p style="white-space:pre-wrap">${e(c.teoria||c.sospetto||'Teoria ancora da scrivere')}</p><a class="link" href="#libro-${b.id}">${uniti(b.titolo,data(c.data),c.pagina)}</a></div>`).join('')||vuoto('Le teorie che scrivi durante la lettura si raccolgono qui.'))+coda},
classifiche(){const y=String(anno),d='classifiche/'+y,L=libri().filter(b=>letto(b)&&(b.fine||'').startsWith(y)),v=L.map(b=>+b.voti?.finale).filter(Boolean),P=doc(d)?.posti||[],tutti=libri().filter(letto);
 return testa('Classifiche e preferiti')+barra('indice','Indice')+`<div class="barra"><button class="b chiaro" type="button" data-a="anno" data-v="-1" aria-label="Anno precedente">‹</button><h2 style="margin:0">${y}</h2><button class="b chiaro" type="button" data-a="anno" data-v="1" aria-label="Anno successivo">›</button></div>
 <p class="sotto">${L.length} ${L.length==1?'libro letto':'libri letti'}${v.length?` · media voti ${(v.reduce((a,b)=>a+b,0)/v.length).toFixed(1).replace('.',',')}`:''}</p>
 ${Array.from({length:10},(_,i)=>{const p=P[i]||{},b=S.libri[p.libro];return `<div class="riquadro"><label class="c" style="margin-top:0"><span>${i+1}° posto ${b?.voti?.finale?stelle(b.voti.finale):''}</span><select id="posto${i}" data-d="${d}" data-p="posti.${i}.libro"><option value="">Scegli un libro letto</option>${tutti.map(x=>`<option value="${x.id}" ${x.id==p.libro?'selected':''}>${e(x.titolo)}</option>`).join('')}</select></label>${p.libro?campo(d,`posti.${i}.perche`,'Perché lo ricordo'):''}</div>`}).join('')}
 <div class="due">${campo(d,'personaggio','Personaggio del cuore')}${campo(d,'saga','Saga preferita')}</div>${campo(d,'scoperta','La scoperta più bella dell’anno',{righe:3})}`+coda},
abbandonati(){const L=libri().filter(b=>b.stato=='Abbandonato');return testa('Libri abbandonati','Dove mi sono fermata e cosa potrebbe farmi riprendere la lettura.')+(L.map(b=>riga(b,[uniti(b.autore,b.abbandono?.pagina&&'ferma a p. '+b.abbandono.pagina),e(b.abbandono?.perche),b.abbandono?.riprovo&&'Riprovo? '+e(b.abbandono.riprovo)])).join('')||vuoto('Nessun libro abbandonato.'))+coda},
riletture(){const L=libri().flatMap(b=>(b.riletture||[]).map(r=>({b,r})));return testa('Riletture')+(L.map(({b,r})=>riga(b,[data(r.data),e(r.note)],stelle(r.voto))).join('')||vuoto('Le riletture si aggiungono dalla scheda del libro.'))+coda},
autori(){return gruppi('Indice per autore','autore')},
generi(){return gruppi('Indice per genere','genere')},
note(){const L=Object.entries(S.note).sort((a,b)=>(b[1].data||'').localeCompare(a[1].data||''));return testa('Note e spazio libero')+barra('indice','Indice')+`<button class="b pieno" type="button" data-a="nota">Nuova nota</button><div style="margin-top:14px">${L.map(([i,n])=>`<a class="ind" href="#nota-${i}">${e(n.argomento||(n.testo||'').slice(0,40)||'Senza titolo')}<u></u><em>${data(n.data)}</em></a>`).join('')||vuoto('Ancora nessuna nota.')}</div>`+coda},
nota(i){const d='note/'+i;if(!doc(d))return V.note();return testa('Note e spazio libero')+barra('note','Note')+`<div class="due">${campo(d,'data','Data',{tipo:'date'})}${campo(d,'argomento','Libro o argomento')}</div>${campo(d,'testo','<span class="nas">Testo</span>',{righe:12})}<button class="link" type="button" data-a="elimina" data-d="${d}">Elimina la nota</button>`+coda},
libro(id){
 const d='libri/'+id,b=doc(d); if(!b) return testa('Scheda libro')+vuoto(tutto()?'Questo libro non c’è più.':'Apro la scheda…','<a href="#libreria">Torna alla libreria</a>')+coda;
 let h=testa(b.titolo||'Scheda libro')+barra('libreria','Libreria')+`<div class="scorri" id="schede">${SCHEDE.map(([k,t])=>`<button type="button" class="chip" data-a="tab" data-v="${k}" aria-pressed="${tab==k}">${t}</button>`).join('')}</div>`;
 const claude=sample?`<button class="b pieno" type="button" data-a="claude" style="margin:10px 0">Compila con Claude</button>`:'';
 if(tab=='scheda') h+=`<div class="scheda"><div>${cop(b)}${assets?`<button class="b chiaro pieno" type="button" data-a="foto">${b.cover?'Cambia foto':'Metti la foto'}</button>`:''}</div><div>${campo(d,'titolo','Titolo')}${campo(d,'autore','Autore')}${campo(d,'n','Scheda n.',{num:1})}</div></div>${claude}
 <div class="due">${campo(d,'saga','Saga / serie')}${campo(d,'volume','Volume')}${campo(d,'genere','Genere',{lista:'gen'})}${campo(d,'pagine','Pagine',{num:1})}</div><datalist id="gen">${GENERI.map(g=>`<option>${g}</option>`).join('')}</datalist>
 ${scelta(d,'formato',FORMATI)}<div class="due">${campo(d,'inizio','Inizio lettura',{tipo:'date'})}${campo(d,'fine','Fine lettura',{tipo:'date'})}<button class="link" type="button" data-a="oggi" data-d="${d}" data-p="inizio">Iniziato oggi</button><button class="link" type="button" data-a="oggi" data-d="${d}" data-p="fine">Finito oggi</button></div>
 <h2>Stato lettura</h2>${scelta(d,'stato',STATI)}
 ${b.stato=='Abbandonato'?`<div class="riquadro"><h3>Perché l’ho lasciato</h3>${campo(d,'abbandono.pagina','Pagina a cui mi sono fermata',{num:1})}${campo(d,'abbandono.perche','Perché ho smesso',{righe:3})}${campo(d,'abbandono.riprovo','Riprovo?')}</div>`:''}
 <div class="riquadro"><h2>Valutazioni</h2>${VOTI.map(([k,t])=>stelline(d,'voti.'+k,t)).join('')}${stelline(d,'voti.finale','Voto finale','fin')}</div>
 ${campo(d,'note','Appunti',{righe:6})}
 ${(b.riletture||[]).map((r,i)=>`<div class="riquadro"><h3>Rilettura ${i+1}</h3>${campo(d,`riletture.${i}.data`,'Data',{tipo:'date'})}${stelline(d,`riletture.${i}.voto`,'Voto')}${campo(d,`riletture.${i}.note`,'Cosa ho notato stavolta',{righe:3})}${togli(d,'riletture',i)}</div>`).join('')}
 ${letto(b)?`<button class="link" type="button" data-a="piu" data-d="${d}" data-p="riletture">Aggiungi una rilettura</button>`:''}
 <h3>Colore del dorso in libreria</h3><div class="col">${COLORI.map(c=>`<button type="button" data-a="scegli" data-d="${d}" data-p="colore" data-v="${c}" aria-label="Colore ${c}" aria-pressed="${b.colore==c}"><i style="background:${c}"></i></button>`).join('')}</div>
 <button class="b chiaro pieno" type="button" data-a="stampa" data-v="${id}" style="margin:22px 0 6px">Stampa questo libro</button><button class="link" type="button" data-a="elimina" data-d="${d}">Elimina il libro</button>`;
 else if(tab=='diario') h+=`<h2>Diario delle impressioni</h2><p>Le mie impressioni durante la lettura, per ricordare come si è evoluta la storia.</p>${claude}${TAPPE.map((t,i)=>`<div class="riquadro"><span class="targa">${t}</span><div class="due">${campo(d,`tappe.t${i+1}.data`,'Data',{tipo:'date'})}${campo(d,`tappe.t${i+1}.pagina`,'Pagina',{num:1})}</div>${campo(d,`tappe.t${i+1}.testo`,'<span class="nas">Impressioni</span>',{righe:4})}</div>`).join('')}`;
 else if(tab=='frasi') h+=`<h2>Frasi da ricordare</h2>${(b.citazioni||[]).map((c,i)=>`<div class="riquadro">${campo(d,`citazioni.${i}.testo`,'«',{righe:3})}<div class="due">${campo(d,`citazioni.${i}.pagina`,'Pagina',{num:1})}${campo(d,`citazioni.${i}.voce`,'Personaggio o voce')}</div>${togli(d,'citazioni',i)}</div>`).join('')}<button class="b pieno" type="button" data-a="piu" data-d="${d}" data-p="citazioni">Aggiungi una frase</button>`;
 else if(tab=='teorie') h+=`<h2>Teorie e sospetti</h2>${(b.teorie||[]).map((c,i)=>`<div class="riquadro"><div class="due">${campo(d,`teorie.${i}.data`,'Data',{tipo:'date'})}${campo(d,`teorie.${i}.pagina`,'Pagina o capitolo')}</div>${TEORIA.map(([k,t])=>campo(d,`teorie.${i}.${k}`,t,{righe:3})).join('')}${togli(d,'teorie',i)}</div>`).join('')}<button class="b pieno" type="button" data-a="piu" data-d="${d}" data-p="teorie">Aggiungi una teoria</button>`;
 else {const [t,Q]=PAGINE[tab];h+=`<h2>${t}</h2>${claude}${tab=='tempo'?campo(d,'tempo.oggi','Oggi è il',{tipo:'date'})+(b.fine?`<p>Ho finito il libro il ${data(b.fine)}.</p>`:''):''}${Q.map(([k,q])=>campo(d,tab+'.'+k,q,{righe:/rileggerei|consiglierei/.test(k)?2:4})).join('')}`}
 return h+coda}
};
const togli=(d,p,i)=>`<button class="link" type="button" data-a="togli" data-d="${d}" data-p="${p}" data-v="${i}">Togli</button>`;
function saghe(){const m={};libri().forEach(b=>{if(b.saga){const k=slug(b.saga);(m[k]??={k,nome:b.saga,b:[]}).b.push(b)}});return Object.values(m).map(g=>(g.b.sort((a,b)=>(parseFloat(a.volume)||99)-(parseFloat(b.volume)||99)),g)).sort((a,b)=>a.nome.localeCompare(b.nome,'it'))}
function gruppi(t,k){const m={};libri().forEach(b=>{if(b[k])(m[b[k].trim()]??=[]).push(b)});
 const cogn=s=>k=='autore'?s.split(/\s+/).at(-1):s;
 return testa(t)+(Object.keys(m).sort((a,b)=>cogn(a).localeCompare(cogn(b),'it')).map(g=>`<h2>${e(g)}</h2>${m[g].map(b=>riga(b,[k=='autore'?e(b.genere):e(b.autore)],'n. '+e(b.n||'?'))).join('')}`).join('')||vuoto(`Si riempie da solo quando scrivi ${k=='autore'?'gli autori':'i generi'} nelle schede.`))+coda}

let ultima='';
function disegna(tieni){
 const h=location.hash.slice(1)||'libreria', m=h.match(/^(libro|saga|nota)-(.+)$/), v=m?m[1]:(h in V?h:'libreria');
 if(h!=ultima&&!tieni&&m?.[1]=='libro'&&h!=ultima) tab='scheda';
 const y=scrollY, sx=$('#schede')?.scrollLeft||0;
 vista.innerHTML=errore&&!tutto()?`<div class="hero"><img src="img/hero.jpg" alt="Archivio delle Letture"></div><div class="foglio">${vuoto(e(errore))}`+coda
  :!tutto()&&!Object.keys(S.libri).length?`<div class="hero"><img src="img/hero.jpg" alt="Archivio delle Letture"></div><div class="foglio">${vuoto('Apro l’archivio…')}`+coda : V[v](m?.[2]);
 vista.querySelectorAll('textarea').forEach(cresci);
 document.querySelectorAll('#nav a').forEach(a=>a.dataset.v==(v=='libro'?'libreria':v)||(a.dataset.v=='indice'&&!['libreria','registro','profilo','libro'].includes(v))?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const s=$('#schede'); if(s){s.scrollLeft=sx;const c=s.querySelector('[aria-pressed=true]');if(c&&(c.offsetLeft<s.scrollLeft||c.offsetLeft+c.offsetWidth>s.scrollLeft+s.clientWidth))s.scrollLeft=c.offsetLeft-40}
 scrollTo(0,h==ultima?y:0); ultima=h}
const cresci=t=>{t.style.height='auto';t.style.height=Math.max(t.rows*32,t.scrollHeight)+'px'};
addEventListener('hashchange',()=>{salvaTutto();dlg.open&&dlg.close();disegna()});
addEventListener('resize',()=>vista.querySelectorAll('textarea').forEach(cresci));

/* ---------- gesti ---------- */
vista.addEventListener('change',ev=>{if(ev.target.id=='fimp'){const f=ev.target.files[0];ev.target.value='';f&&importa(f)}});
vista.addEventListener('input',ev=>{const t=ev.target;
 if(t.id=='cerca'){cerca=t.value;const p=t.selectionStart;disegna(true);const n=$('#cerca');n.focus();try{n.setSelectionRange(p,p)}catch{}return}
 if(!t.dataset.p) return; if(t.tagName=='TEXTAREA')cresci(t);
 let v=t.type=='checkbox'?t.checked:t.value; if(/^(n|libri|saghe)$/.test(t.dataset.p)) v=v.trim()===''||isNaN(+v)?v:+v;
 metti(t.dataset.d,t.dataset.p,v);
 if(t.dataset.p=='titolo'){const h=$('.testa h1');if(h){h.textContent=v||'Scheda libro';h.classList.toggle('lungo',String(v).length>25)}}
 if(t.tagName=='SELECT') {t.blur();disegna(true)}});
vista.addEventListener('submit',async ev=>{ev.preventDefault();const i=$('#tbr'),v=i?.value.trim();if(v&&await crea({titolo:v,stato:'Da leggere'}))disegna(true)});
async function crea(x){ if(!tutto()){toast('Aspetta un momento, sto ancora aprendo l’archivio.');return}
 const id=nuovoId(), n=Math.max(0,...libri().map(b=>+b.n||0))+1, b={n,titolo:'',autore:'',colore:COLORI[(n-1)%COLORI.length],creato:oggi(),...x};
 S.libri[id]=b; pend['libri/'+id]=new Set(Object.keys(b)); segna('Salvo…'); salva('libri/'+id); return id}
document.addEventListener('click',async ev=>{
 const t=ev.target.closest('[data-a],#piu'); if(!t) return; const {a,d,p,v}=t.dataset;
 if(t.id=='piu'||a=='aggiungi') return apriAggiungi();
 const R=()=>disegna(true);
 if(a=='filtro'){filtro=v;R()} else if(a=='tab'){tab=v;R();$('.barra')?.scrollIntoView()}
 else if(a=='scegli'){if(metti(d,p,get(doc(d),p)===v?'':v))R()}
 else if(a=='stella'){if(metti(d,p,+get(doc(d),p)==+v?0:+v))R()}
 else if(a=='genere'){const g=doc('meta/profilo')?.generi||[];if(metti('meta/profilo','generi',g.includes(v)?g.filter(x=>x!=v):[...g,v]))R()}
 else if(a=='oggi'){if(metti(d,p,oggi()))R()}
 else if(a=='piu'){const l=clone(doc(d)[p]||[]);l.push(p=='citazioni'?{testo:'',pagina:'',voce:''}:{data:oggi()});if(metti(d,p,l)){R();const r=vista.querySelectorAll('.riquadro');r[r.length-1]?.scrollIntoView({block:'center'})}}
 else if(a=='togli'){const l=clone(doc(d)[p]),x=l.splice(+v,1)[0];if(metti(d,p,l)){R();toast('Tolto.',()=>{const k=clone(doc(d)?.[p]||[]);k.splice(+v,0,x);metti(d,p,k);R()})}}
 else if(a=='anno'){anno+=+v;R()} else if(a=='scaf'){pagScaf+=+v;R()}
 else if(a=='nota'){if(!tutto())return;const i=nuovoId();metti('note/'+i,'data',oggi());location.hash='nota-'+i}
 else if(a=='elimina') conferma(d); else if(a=='foto') apriFoto(location.hash.slice(7)); else if(a=='claude') apriClaude(location.hash.slice(7));
 else if(a=='chiudi') dlg.close(); else if(a=='csv'||a=='json') esporta(a); else if(a=='stampa') apriStampa(v)
});
let tt; function toast(m,annulla){const x=$('#toast');x.textContent=m;if(annulla){const b=document.createElement('button');b.className='link';b.style.cssText='color:#ffd98a;margin-left:14px;padding:0';b.textContent='Annulla';b.onclick=()=>{x.classList.remove('on');annulla()};x.append(b)}
 (dlg.open?dlg:document.body).append(x);x.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>x.classList.remove('on'),annulla?7000:4500)}
const apri=h=>{const x=$('#toast');document.body.append(x);dlg.innerHTML=h;if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
dlg.addEventListener('close',()=>{document.body.append($('#toast'));ferma?.abort();dlg.innerHTML=''});
const chiudi='<button class="b chiaro" type="button" data-a="chiudi">Chiudi</button>';

function conferma(d){const lib=d.startsWith('libri/');
 apri(`<h2>${lib?'Eliminare questo libro?':'Eliminare questa nota?'}</h2><p>${lib?`Spariscono la scheda di «${e(doc(d).titolo||'Senza titolo')}», la foto e tutto quello che hai scritto.`:'Il testo della nota sparisce.'} Non si può annullare.</p><div class="az"><button class="b" type="button" id="si">Elimina</button><button class="b chiaro" type="button" data-a="chiudi">Tieni</button></div>`);
 $('#si').onclick=async()=>{const c=doc(d)?.cover;try{await elimina(d);if(c)assets?.delete(c).catch(()=>{});dlg.close();location.hash=lib?'libreria':'note'}catch{toast('Non sono riuscita a eliminare. Riprova.')}}}

/* ---------- foto ---------- */
const pulsantiFoto=`<div class="az"><label class="b" for="f1">Scatta la foto<input type="file" id="f1" accept="image/*" capture="environment"></label><label class="b chiaro" for="f2">Scegli dalla galleria<input type="file" id="f2" accept="image/*"></label></div>`;
const ultimoBlob={};
function legaFoto(fatto){['#f1','#f2'].forEach(s=>$(s).onchange=ev=>{const f=ev.target.files[0];if(f)ritaglia(f,fatto)})}
function apriAggiungi(){
 apri(`<h2>Aggiungi un libro</h2>${assets?`<p>Parti dalla copertina${sample?': Claude legge titolo e autore al posto tuo':''}.</p>${pulsantiFoto}<h3>Oppure scrivi il titolo</h3>`:''}<form id="fn"><label class="c"><span>Titolo</span><input id="nt" required autocomplete="off"></label><label class="c"><span>Autore</span><input id="na" autocomplete="off"></label><label class="c"><span>Stato</span><select id="ns">${STATI.map(s=>`<option ${s=='In lettura'?'selected':''}>${s}</option>`).join('')}</select></label><div class="az"><button class="b">Aggiungi</button>${chiudi}</div></form>`);
 if(assets) legaFoto(async b=>{const id=await crea({stato:'In lettura'});if(!id)return;await carica(id,b);location.hash='libro-'+id;setTimeout(()=>sample&&limiti.images&&apriClaude(id,true),120)});
 $('#fn').onsubmit=async ev=>{ev.preventDefault();const id=await crea({titolo:$('#nt').value.trim(),autore:$('#na').value.trim(),stato:$('#ns').value});if(id){dlg.close();location.hash='libro-'+id}}}
function apriFoto(id){apri(`<h2>Foto della copertina</h2>${pulsantiFoto}<div class="az">${chiudi}</div>`);legaFoto(async b=>{await carica(id,b);dlg.close();disegna(true)})}
async function carica(id,blob){
 const vecchia=S.libri[id].cover, r=await assets.upload(blob); ultimoBlob[id]=blob; metti('libri/'+id,'cover',r.id); await salva('libri/'+id); if(vecchia)assets.delete(vecchia).catch(()=>{})}
function ritaglia(file,fatto){
 const u=URL.createObjectURL(file),im=new Image;
 im.onerror=()=>{URL.revokeObjectURL(u);toast('Questa immagine non si apre. Prova con una foto JPG o PNG.')};
 im.onload=()=>{
  apri(`<h2>Inquadra la copertina</h2><div class="crop"><canvas id="cv" width="800" height="1200"></canvas></div><label class="c"><span>Ingrandisci</span><input type="range" id="zm" min="1" max="4" step="0.01" value="1"></label><p class="sotto">Trascina la foto per centrarla.</p><div class="az"><button class="b" type="button" id="ok">Usa questa foto</button><button class="b chiaro" type="button" data-a="chiudi">Annulla</button></div>`);
  const cv=$('#cv'),g=cv.getContext('2d'),W=800,H=1200,k0=Math.max(W/im.width,H/im.height);let z=1,x=0,y=0,P=new Map,d0=0;
  const dis=()=>{const k=k0*z,w=im.width*k,h=im.height*k,mx=(w-W)/2,my=(h-H)/2;x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));g.drawImage(im,(W-w)/2+x,(H-h)/2+y,w,h)};dis();
  const zoom=n=>{n=Math.max(1,Math.min(4,n));x*=n/z;y*=n/z;z=n;dis()};
  $('#zm').oninput=ev=>zoom(+ev.target.value);
  const dist=()=>{const [a,b]=[...P.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
  cv.onpointerdown=ev=>{cv.setPointerCapture(ev.pointerId);P.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});if(P.size==2)d0=dist()};
  cv.onpointermove=ev=>{const q=P.get(ev.pointerId);if(!q)return;const s=W/cv.clientWidth;if(P.size==1){x+=(ev.clientX-q.x)*s;y+=(ev.clientY-q.y)*s;dis()}q.x=ev.clientX;q.y=ev.clientY;if(P.size==2){const n=dist();if(d0)zoom(z*n/d0);d0=n;$('#zm').value=z}};
  cv.onpointerup=cv.onpointercancel=ev=>P.delete(ev.pointerId);
  $('#ok').onclick=ev=>{const b=ev.target;b.disabled=true;b.textContent='Carico la foto…';cv.toBlob(async bl=>{try{await fatto(bl);URL.revokeObjectURL(u)}catch(x){b.disabled=false;b.textContent='Riprova';toast('La foto non si è caricata. Controlla la connessione e riprova.')}},'image/jpeg',.85)}};
 im.src=u}

/* ---------- Claude ---------- */
let ferma=null, bozza={};
const CAMPI={titolo:'Titolo',autore:'Autore',saga:'Saga / serie',volume:'Volume',genere:'Genere',pagine:'Pagine',note:'Appunti',...Object.fromEntries(VOTI.map(([k,t])=>['voti.'+k,'Voto: '+t])),'voti.finale':'Voto finale',...Object.fromEntries(TAPPE.map((t,i)=>[`tappe.t${i+1}.testo`,t])),...Object.fromEntries(Object.entries(PAGINE).flatMap(([s,[,Q]])=>Q.map(([k,q])=>[s+'.'+k,q])))};
const FATTI=['titolo','autore','saga','volume','genere','pagine'];
function apriClaude(id,subito){
 const b=S.libri[id]; if(!b) return;
 apri(`<h2>Compila con Claude</h2><p id="cl">Dai dati del libro${b.cover&&limiti.images?' e dalla copertina':''} Claude ricava autore, saga, genere e pagine. Se racconti cosa ne pensi, distribuisce le tue parole nelle pagine del diario.</p><label class="c"><span>Racconta, se vuoi</span><textarea id="rac" rows="5" placeholder="Per esempio: mi è piaciuto il finale, ma il protagonista…">${e(bozza[id])}</textarea></label><div class="az"><button class="b" type="button" id="vai">Compila</button>${chiudi}</div>`);
 $('#rac').oninput=ev=>{bozza[id]=ev.target.value;cresci(ev.target)};cresci($('#rac'));
 $('#vai').onclick=()=>chiedi(id); if(subito) chiedi(id)}
async function foto(id){ if(!limiti.images||!S.libri[id].cover) return null; if(ultimoBlob[id]) return ultimoBlob[id];
 try{const r=await fetch(url(S.libri[id].cover));if(r.ok){const b=await r.blob();if(/^image\//.test(b.type))return b}}catch{}
 try{const im=new Image;im.src=url(S.libri[id].cover);await im.decode();const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);return await new Promise(r=>c.toBlob(r,'image/jpeg',.85))}catch{return null}}
async function chiedi(id){
 const b=S.libri[id], rac=(bozza[id]||'').trim(), img=await foto(id);
 if(!rac&&!img&&!b.titolo){toast('Scrivi almeno il titolo, o metti la foto della copertina.');return}
 const vai=$('#vai'); if(!vai) return; vai.disabled=true;vai.textContent='Claude sta leggendo…'; const ctl=ferma=new AbortController;
 const amm=rac?Object.keys(CAMPI):FATTI;
 const pr=`Aiuti una lettrice italiana a compilare la scheda di un libro nel suo diario di letture. Rispondi solo con un oggetto JSON {"campi":{"<chiave>":"<valore>"}}, in italiano.
${img?'L’immagine è la foto della copertina: leggi da lì titolo e autore.\n':''}Dati già presenti: ${JSON.stringify(Object.fromEntries(FATTI.map(k=>[k,b[k]||''])))}
Chiavi ammesse:\n${amm.map(k=>k+' = '+CAMPI[k]).join('\n')}
Regole: per ${FATTI.join(', ')} usa solo dati di cui sei sicuro su questo preciso libro; ometti la chiave se non lo sei. Titolo come appare sull’edizione in copertina. "volume" e "pagine" sono solo numeri. "genere" è un solo genere, se possibile tra ${GENERI.join(', ')}.
${rac?`Le altre chiavi si riempiono solo con ciò che la lettrice racconta qui sotto: usa le sue parole, in prima persona, correggendo soltanto refusi e punteggiatura. Non aggiungere opinioni, fatti di trama o voti che non ha espresso; i voti sono interi da 1 a 5 e solo se li dice lei. Ometti tutto ciò di cui non parla.\nRacconto della lettrice:\n"""${rac.slice(0,12000)}"""`:''}`;
 const op={signal:ctl.signal,cache:false}; if(img)op.images=[img]; if(!rac&&limiti.webSearch)op.webSearch=true;
 try{
  const r=await sample.json(pr,op); if(ctl.signal.aborted||!dlg.open) return;
  const P=Object.entries(r?.campi||{}).filter(([k,v])=>amm.includes(k)&&['string','number'].includes(typeof v)&&String(v).trim()).map(([k,v])=>[k,k.startsWith('voti.')?Math.round(+v):String(v).trim()]).filter(([k,v])=>(!k.startsWith('voti.')||(v>=1&&v<=5))&&String(get(S.libri[id],k)??'')!==String(v));
  if(!P.length){vai.disabled=false;vai.textContent='Riprova';toast('Claude non ha trovato niente di nuovo da compilare.');return}
  apri(`<h2>Controlla e conferma</h2><p>Togli la spunta a quello che non va bene.</p>${P.map(([k,v],i)=>{const o=get(S.libri[id],k);return `<label class="prop"><input type="checkbox" id="pr${i}" ${o?'':'checked'}><span><b>${e(CAMPI[k])}</b><br>${k.startsWith('voti.')?stelle(v):e(v)}${o?`<small>Sostituisce: ${e(o)}</small>`:''}</span></label>`}).join('')}<div class="az"><button class="b" type="button" id="inserisci">Inserisci</button>${chiudi}</div>`);
  $("#inserisci").onclick=()=>{const prima=P.map(([k])=>[k,get(S.libri[id],k)??'']).filter((_,i)=>$('#pr'+i).checked);P.forEach(([k,v],i)=>$('#pr'+i).checked&&metti('libri/'+id,k,v));if(rac)delete bozza[id];dlg.close();disegna(true);toast('Scheda compilata.',()=>{prima.forEach(([k,v])=>metti('libri/'+id,k,v));disegna(true)})}
 }catch(x){ if(x?.code=='cancelled') return;
  if(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(x?.code)){sample=null;dlg.open&&dlg.close();disegna(true);toast('Claude non è disponibile in questa visita. Puoi compilare a mano.');return}
  if($('#vai')){vai.disabled=false;vai.textContent='Riprova'} toast(x?.code=='rate_limited'?'Hai raggiunto il limite di richieste a Claude. Riprova più tardi.':x?.code=='session_expired'?'Accedi di nuovo a Claude e riprova.':'Claude non ha risposto. Riprova tra poco.')}}

/* ---------- copia ---------- */
async function esporta(t){
 const c=v=>{let s=String(v??'');if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 const f=t=='csv'?'\ufeff'+[['N.','Titolo','Autore','Saga','Volume','Genere','Pagine','Formato','Stato','Inizio','Fine','Voto finale'],...libri().reverse().map(b=>[b.n,b.titolo,b.autore,b.saga,b.volume,b.genere,b.pagine,b.formato,b.stato,b.inizio,b.fine,b.voti?.finale])].map(r=>r.map(c).join(',')).join('\r\n'):JSON.stringify({archivio:1,...S,foto:await fotoTutte()});
 try{await scarica.save({filename:t=='csv'?'catalogo-letture.csv':'archivio-letture.json',data:new Blob([f],{type:t=='csv'?'text/csv':'application/json'})})}catch(x){if(x?.code!='declined'&&x?.code!='cancelled')toast('Il file non è stato scaricato.')}}

async function fotoTutte(){const F={};let m=0;for(const b of libri()){if(!b.cover)continue;try{const r=await fetch(url(b.cover));if(!r.ok)throw 0;const x=await r.blob();if(!/^image\//.test(x.type))throw 0;F[b.cover]=await new Promise((ok,no)=>{const l=new FileReader;l.onload=()=>ok(l.result);l.onerror=no;l.readAsDataURL(x)})}catch{m++}}
 if(m)toast(m==1?'Una foto non è entrata nella copia.':m+' foto non sono entrate nella copia.');return F}
async function importa(file){
 let J;try{J=JSON.parse(await file.text())}catch{} const ok=x=>x&&typeof x=='object'&&!Array.isArray(x);
 if(!ok(J)||!ok(J.libri)&&!COL.some(c=>ok(J[c]))) return toast('Questo file non è una copia dell’archivio.');
 if(!tutto()) return toast('Aspetta un momento, sto ancora aprendo l’archivio.');
 const L=COL.flatMap(c=>Object.entries(ok(J[c])?J[c]:{}).filter(([i,v])=>/^[\w.~-]{1,80}$/.test(i)&&!/^\.+$|^__proto__$/.test(i)&&ok(v)).map(([i,v])=>[c,i,v])),n=L.filter(x=>x[0]=='libri').length,gia=L.filter(([c,i])=>S[c][i]).length;
 if(!L.length) return toast('Nel file non c’è niente da importare.');
 apri(`<h2>Importare questa copia?</h2><p>Contiene ${n} ${n==1?'libro':'libri'}.${gia?` ${gia} ${gia==1?'pagina già presente verrà sostituita':'pagine già presenti verranno sostituite'} con quelle del file.`:' Quello che hai già resta com’è.'}</p><div class="az"><button class="b" type="button" id="imp">Importa</button>${chiudi}</div>`);
 $('#imp').onclick=async ev=>{const b=ev.target;b.disabled=true;b.textContent='Importo…';let persi=0;
  try{salvaTutto();const max=()=>Math.max(0,...libri().map(x=>+x.n||0));let num=max();
   for(const [c,i,v] of L){const o=clone(v);
    if(c=='libri'){const u=J.foto?.[o.cover];if(o.cover&&typeof u=='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(u)&&assets){try{const [h,k]=u.split(','),y=Uint8Array.from(atob(k),q=>q.charCodeAt(0));o.cover=(await assets.upload(new Blob([y],{type:h.slice(5,-7)}))).id}catch{persi++;o.cover=S.libri[i]?.cover||''}}else if(o.cover){o.cover=S.libri[i]?.cover||'';if(!o.cover)persi++}
     if(!+o.n)o.n=++num}
    await db.doc(c+'/'+i).set(o);S[c][i]=o}
   dlg.close();disegna(true);toast('Copia importata.'+(persi?` ${persi} foto non erano nel file.`:''))
  }catch{b.disabled=false;b.textContent='Riprova';toast('L’importazione si è interrotta. Premi Riprova: quello già inserito resta.')}}}

/* ---------- stampa ---------- */
const SEZ=[['copertina','Copertina',()=>1],['profilo','Profilo di lettrice',()=>S.meta.profilo],['obiettivi','Obiettivi e TBR',()=>S.meta.obiettivi||libri().some(b=>b.stato=='Da leggere')],['registro','Registro delle letture',()=>libri().some(b=>b.stato!='Da leggere')],['catalogo','Catalogo generale',()=>libri().length],['saghe','Saghe',()=>saghe().length],['scaffale','Libreria colorata',()=>libri().some(letto)],['classifiche','Classifiche e preferiti',()=>Object.keys(S.classifiche).length],['abbandonati','Libri abbandonati',()=>libri().some(b=>b.stato=='Abbandonato')],['riletture','Riletture',()=>libri().some(b=>b.riletture?.length)],['autori','Indice per autore',()=>libri().some(b=>b.autore)],['generi','Indice per genere',()=>libri().some(b=>b.genere)],['note','Note',()=>Object.keys(S.note).length],['schede','Le schede di tutti i libri',()=>0]];
function apriStampa(id){
 if(!tutto()) return toast('Aspetta un momento, sto ancora aprendo l’archivio.');
 const vuote='<label class="sp"><input type="checkbox" id="s-vuote"><span>Stampa anche le pagine vuote, da compilare a mano</span></label>';
 apri(id?`<h2>Stampa questo libro</h2><p>La scheda e le pagine del diario in cui hai scritto qualcosa.</p>${vuote}<div class="az"><button class="b" type="button" id="crea">Crea il PDF</button>${chiudi}</div>`
 :`<h2>Stampa l’archivio</h2>${SEZ.map(([k,t,c])=>`<label class="sp"><input type="checkbox" id="s-${k}" ${c()?'checked':''}><span>${t}</span></label>`).join('')}<div class="riquadro">${vuote.replace('pagine vuote','pagine vuote delle schede')}</div><div class="az"><button class="b" type="button" id="crea">Crea il PDF</button>${chiudi}</div>`);
 $('#crea').onclick=async ev=>{const b=ev.target,sez=SEZ.map(x=>x[0]).filter(k=>$('#s-'+k)?.checked);if(!id&&!sez.length)return toast('Scegli almeno una pagina.');
  const v=$('#s-vuote').checked;b.disabled=true;b.textContent='Preparo le pagine…';
  try{if(!window.creaPDF)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='stampa.js';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
   const r=await creaPDF({S,libri,letto,data,url,colore,saghe,SPINE,GENERI,FORMATI,STATI,VOTI,TAPPE,TEORIA,PAGINE},{sez,id,vuote:v});if(dlg.open&&b.isConnected)pdfPronto(r,id)}
  catch(x){console.error(x);b.disabled=false;b.textContent='Riprova';toast('Il PDF non è riuscito. Riprova tra poco.')}}}
function pdfPronto({blob,pagine},id){
 const nome=(id?slug(S.libri[id]?.titolo||'scheda-libro'):'archivio-letture')+'.pdf',f=new File([blob],nome,{type:'application/pdf'}),cond=!!window.LOCALE&&!!navigator.canShare?.({files:[f]});
 apri(`<h2>Il PDF è pronto</h2><p>${pagine} ${pagine==1?'pagina':'pagine'} in A4. ${cond?'Tocca il pulsante e scegli <b>Stampa</b> dall’elenco, oppure salvalo in File.':'Salvalo, aprilo e scegli Stampa. Su iPhone trovi Stampa nel menu Condividi.'}</p><div class="az">${cond?'<button class="b" type="button" id="cond">Stampa o condividi</button>':''}${scarica?`<button class="b ${cond?'chiaro':''}" type="button" id="salva">Salva il PDF</button>`:''}${chiudi}</div>`);
 if(cond)$('#cond').onclick=()=>navigator.share({files:[f],title:'Archivio delle Letture'}).catch(x=>x.name!='AbortError'&&toast('Non riesco ad aprire la condivisione. Usa Salva il PDF.'));
 if(scarica)$('#salva').onclick=async()=>{try{await scarica.save({filename:nome,data:blob})}catch(x){if(x?.code!='declined'&&x?.code!='cancelled')toast('Il PDF non è stato salvato.')}};
 else if(!cond) toast('In questa visita non posso salvare file. Apri l’app con il tuo account.')}

/* ---------- avvio ---------- */
async function avvio(prec){
 disegna(); const C=window.claude;
 if(prec?.bozza) bozza=prec.bozza;
 ritardo=setTimeout(()=>{if(!tutto()){errore='Ci sto mettendo più del solito. Controlla la connessione: appena torna, l’archivio si apre da solo.';ridisegna()}},12000);
 const usa=n=>C?.use?C.use(n).catch(()=>null):Promise.resolve(null);
 usa('assets').then(x=>{assets=x;x&&ridisegna()}); usa('downloads').then(x=>{scarica=x;x&&ridisegna()});
 usa('sample').then(async x=>{if(!x)return;limiti=await x.limits().catch(()=>({}));sample=x;ridisegna()});
 db=await usa('db'); if(!db){clearTimeout(ritardo);errore='Per aprire l’archivio entra con il tuo account Claude.';disegna();return}
 ascolta();
 if(prec?.pend) {const i=setInterval(()=>{if(!tutto())return;clearInterval(i);Object.entries(prec.pend).forEach(([d,o])=>Object.entries(o).forEach(([k,v])=>metti(d,k,v)));disegna(true)},200)}
}
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({bozza,pend:Object.fromEntries([...new Set([...Object.keys(pend),...Object.keys(volo).filter(k=>volo[k]instanceof Set)])].map(d=>[d,Object.fromEntries([...(pend[d]||[]),...(volo[d]||[])].map(k=>[k,doc(d)?.[k]??'']))]))}));
hot?.ready?hot.ready(avvio):avvio(hot?.data);
}
