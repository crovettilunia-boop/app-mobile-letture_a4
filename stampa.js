// Crea il PDF A4 con la grafica del diario. Misure in pixel della tavola originale (1055 x 1491).
{
const K=197.3/1055,OX=6.35,OY=9,PT=K*72/25.4,X0=110,X1=940,FONDO=1185,BORDO='#651526',INK='#33110f',RIGA='#b08050';
const img=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s});
const tela=(w,h,f,q=.84)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c.toDataURL('image/jpeg',q)};
const script=s=>window.jspdf?Promise.resolve():new Promise((ok,no)=>{const x=document.createElement('script');x.src=s;x.onload=ok;x.onerror=no;document.head.append(x)});
const b64=async u=>{const a=new Uint8Array(await(await fetch(u)).arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s)};
const pul=v=>String(v??'').normalize('NFC').replace(/\t/g,' ').replace(/[^\n\u0020-\u024F\u0370-\u04FF\u2010-\u203A\u20AC]/gu,'').trim();
let fatti;
window.creaPDF=async(A,{sez,id,vuote})=>{
 const [T,X,hero,alto,lati,basso,corn]=await(fatti??=Promise.all([b64('font/stampa-titoli.ttf'),b64('font/stampa-testo.ttf'),...['hero','alto','lati','fondo','cornice'].map(n=>img(`img/${n}.jpg`)),script('lib/jspdf.umd.min.js')]).catch(x=>{fatti=null;throw x}));
 const d=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
 d.addFileToVFS('t.ttf',T);d.addFont('t.ttf','T','normal');d.addFileToVFS('x.ttf',X);d.addFont('x.ttf','X','normal');
 const bg=tela(1055,1491,g=>{g.drawImage(alto,0,0);g.drawImage(lati,0,0,1055,950,0,240,1055,950);g.drawImage(basso,0,1190)});
 const px=x=>OX+x*K,py=y=>OY+y*K;let prima=true,y=0,titolo='';
 const pagina=(s,n)=>{prima?prima=false:d.addPage();d.addImage(s,'JPEG',OX,OY,1055*K,1491*K,n,'FAST')};
 const f=(n,s,c=INK)=>{d.setFont(n,'normal');d.setFontSize(s*PT);d.setTextColor(c)};
 const larg=t=>d.getTextWidth(t)/K;
 const adatta=(t,w,min=.72)=>{t=pul(t).replace(/\n/g,' ');const s=d.getFontSize();let k=Math.min(1,w/Math.max(1,larg(t)));if(k<min){d.setFontSize(s*min);while(t&&larg(t+'…')>w)t=t.slice(0,-1);t+='…'}else d.setFontSize(s*k);return t};
 const scr=(t,x,yy,o)=>d.text(t,px(x),py(yy),o);
 const linea=(a,b,yy,c=RIGA)=>{d.setDrawColor(c);d.setLineWidth(.2);d.line(px(a),py(yy),px(b),py(yy))};
 const nuova=(t,seg)=>{pagina(bg,'bg');titolo=t;f('T',62,BORDO);scr(adatta(t+(seg?' (segue)':''),560,.5),527.5,133,{align:'center'});y=255};
 const serve=h=>{if(titolo&&y+h>FONDO){nuova(titolo,true);return true}};
 const a_capo=(t,w)=>d.splitTextToSize(t,w*K);
 const domanda=(t,extra=0)=>{f('T',31,BORDO);const L=a_capo(t,X1-X0);serve(L.length*36+52+extra);f('T',31,BORDO);L.forEach(l=>{y+=34;scr(l,X0,y)});y+=8};
 const righe=(v,min=3)=>{f('X',26);const t=pul(v),L=t?a_capo(t,X1-X0-8):[];for(let i=0;i<Math.max(min,L.length);i++){if(y+38>FONDO){if(i>=L.length)break;nuova(titolo,true);y+=6}y+=38;linea(X0,X1,y+7);if(L[i]){f('X',26);scr(L[i],X0+4,y)}}y+=26};
 const campi=(C,a=X0,b=X1)=>{serve(52);y+=46;const tot=C.reduce((s,c)=>s+(c[2]||1),0),g=16;let x=a;C.forEach(([l,v,p=1])=>{const w=(b-a-g*(C.length-1))*p/tot;f('T',26,BORDO);scr(l,x,y);const lw=larg(l)+9;linea(x+lw,x+w,y+7);f('X',26);const t=pul(v);if(t)scr(adatta(t,w-lw-6,.6),x+lw+4,y);x+=w+g})};
 const stella=(cx,cy,r,on)=>{const P=[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;return[(cx+Math.cos(a)*q)*K,(cy+Math.sin(a)*q)*K]});d.setDrawColor(BORDO);d.setLineWidth(.2);d.setFillColor(BORDO);d.lines(P.slice(1).map((p,i)=>[p[0]-P[i][0],p[1]-P[i][1]]),OX+P[0][0],OY+P[0][1],[1,1],on?'FD':'S',true)};
 const stelle=(n,x,yy,r=12,p=29)=>{for(let i=0;i<5;i++)stella(x+i*p,yy,r,i<(+n||0))};
 const casella=(t,on,x,yy)=>{d.setDrawColor(INK);d.setLineWidth(.35);d.roundedRect(px(x),py(yy-20),22*K,22*K,.5,.5,'S');if(on){d.setLineWidth(.7);d.setDrawColor(BORDO);d.line(px(x+4),py(yy-9),px(x+10),py(yy-2));d.line(px(x+10),py(yy-2),px(x+23),py(yy-23))}f('X',26);scr(t,x+34,yy);return x+34+larg(t)+34};
 const riquadro=(x,yy,w,h)=>{d.setDrawColor(RIGA);d.setLineWidth(.3);d.roundedRect(px(x),py(yy),w*K,h*K,2,2,'S')};
 const tabella=(C,R,min=0)=>{const tot=C.reduce((s,c)=>s+c[1],0),W=C.map(c=>c[1]/tot*(X1-X0));
  const capo=()=>{d.setFillColor(BORDO);d.roundedRect(px(X0),py(y),(X1-X0)*K,46*K,1,1,'F');let x=X0;C.forEach((c,i)=>{f('T',24,'#fdeccf');scr(adatta(c[0],W[i]-10),x+W[i]/2,y+31,{align:'center'});x+=W[i]});y+=46};
  serve(120);y+=14;capo();while(R.length<min)R.push([]);
  R.forEach(r=>{f('X',23);const cel=C.map((c,i)=>{const v=r[i];return v?.st!==undefined?v:a_capo(pul(v),W[i]-14).slice(0,8)}),h=Math.max(46,...cel.map(c=>Array.isArray(c)?c.length*27+16:0));if(serve(h)){y+=14;capo()}
   let x=X0;d.setDrawColor(RIGA);d.setLineWidth(.2);cel.forEach((c,i)=>{d.setDrawColor(RIGA);d.setLineWidth(.2);d.rect(px(x),py(y),W[i]*K,h*K);if(Array.isArray(c)){f('X',23);c.forEach((l,j)=>l&&scr(l,x+7,y+29+j*27))}else stelle(c.st,x+W[i]/2-40,y+h/2,8.5,20);x+=W[i]});y+=h});y+=24};
 const {S,data}=A,corta=x=>data(x).replace(/\d\d(\d\d)$/,'$1'),tutti=A.libri(),rev=[...tutti].reverse(),V={st:0};
 const pieno=o=>o&&Object.values(o).some(v=>v&&typeof v=='object'?pieno(v):pul(v));
 const foto=async b=>{if(!b.cover)return null;try{const i=await img(A.url(b.cover));return tela(500,750,g=>g.drawImage(i,0,0,500,750))}catch{return null}};
 const ordine={
 copertina(){const n=S.meta.profilo||{};titolo='';pagina(tela(1055,1491,g=>{g.drawImage(lati,0,0,1055,950,0,541,1055,950);g.drawImage(basso,0,1190);g.drawImage(hero,0,0)}),'cop');y=1090;campi([['Nome',n.nome]],150,905);y+=4;campi([['Archivio iniziato il',data(n.iniziato)]],150,905)},
 profilo(){const p=S.meta.profilo||{};nuova('Il mio profilo di lettrice');campi([['Nome',p.nome],['Alias',p.alias]]);y+=20;domanda('Generi preferiti',120);y+=34;let x=X0;A.GENERI.forEach((g,i)=>{if(i==4){x=X0;y+=44}x=casella(g,(p.generi||[]).includes(g),x,y)});y+=6;campi([['Altro',p.altro]]);y+=20;domanda('Tropes che amo');righe(p.amo,3);domanda('Tropes che evito');righe(p.evito,3);domanda('Il mio rapporto con la lettura');righe(p.rapporto,5)},
 obiettivi(){const o=S.meta.obiettivi||{},q=o.fatti||{};nuova('Obiettivi di lettura');y+=24;[['libri',`Leggere almeno ${o.libri||'____'} libri quest’anno`],['autori','Scoprire nuovi autori'],['saghe',`Completare o iniziare ${o.saghe||'____'} saghe`],['genere','Leggere un genere fuori dalla mia comfort zone'],['cuore','Rileggere un mio libro del cuore'],['tbr','Ridurre la TBR (To Be Read)'],['altro','Altro: '+pul(o.altro).slice(0,60)]].forEach(([k,t])=>{y+=6;casella(t,q[k],X0,y);y+=38});domanda('La mia TBR (libri da leggere)');tabella([['N.',1],['Titolo',6],['Autore',4]],rev.filter(b=>b.stato=='Da leggere').map(b=>[b.n,b.titolo,b.autore]),8)},
 registro(){nuova('Registro delle letture');tabella([['N.',.9],['Titolo',4],['Autore',3],['Formato',1.7],['Inizio',1.9],['Fine',1.9],['Voto',2.2]],rev.filter(b=>b.stato!='Da leggere').map(b=>[b.n,b.titolo,b.autore,b.formato,corta(b.inizio),corta(b.fine),{st:b.voti?.finale||0}]),12)},
 catalogo(){nuova('Catalogo generale');tabella([['N.',.8],['Titolo e autore',4],['Saga e volume',2.6],['Genere',2],['Pagine',1.1]],rev.map(b=>[b.n,[pul(b.titolo),pul(b.autore)].filter(Boolean).join('\n'),b.saga&&b.saga+(b.volume?', '+b.volume:''),b.genere,b.pagine]),12)},
 saghe(){A.saghe().forEach(g=>{const s=S.saghe[g.k]||{};nuova('Archivio delle saghe');campi([['Saga',g.nome,1.5],['Autore',g.b[0].autore]]);campi([['Genere',g.b[0].genere],['Stato',s.stato]]);y+=16;tabella([['Vol.',.9],['Titolo',4.5],['Scheda n.',1.5],['Letto il',1.8],['Voto',2]],g.b.map(b=>[b.volume,b.titolo,b.n,A.letto(b)?data(b.fine):'',{st:b.voti?.finale||0}]),6);domanda('Dove eravamo rimasti? Cosa voglio ricordare prima del seguito?');righe(s.ricordare,3);domanda('Il mio giudizio sulla saga');righe(s.giudizio,3)})},
 async scaffale(){const i=await img('img/scaffale.jpg'),L=rev.filter(A.letto),N=A.SPINE.length;for(let p=0;p<Math.max(1,Math.ceil(L.length/N));p++)pagina(tela(1055,1491,g=>{g.drawImage(i,0,0);g.globalCompositeOperation='multiply';L.slice(p*N,p*N+N).forEach((b,j)=>{g.fillStyle=A.colore(b,j);g.beginPath();A.SPINE[j].forEach(q=>g.lineTo(...q));g.fill()})}),'sc'+p)},
 classifiche(){const Y=Object.keys(S.classifiche).filter(a=>pieno(S.classifiche[a])).sort();(Y.length?Y:[String(new Date().getFullYear())]).forEach(a=>{const c=S.classifiche[a]||{},L=tutti.filter(b=>A.letto(b)&&(b.fine||'').startsWith(a)),v=L.map(b=>+b.voti?.finale).filter(Boolean);nuova('Classifiche e preferiti');campi([['Anno',a],['Libri letti',L.length],['Media voti',v.length?(v.reduce((x,z)=>x+z)/v.length).toFixed(1).replace('.',','):'']]);y+=16;tabella([['Posto',1],['Titolo',3.6],['Scheda n.',1.4],['Voto',1.9],['Perché lo ricordo',4]],[...Array(10)].map((_,i)=>{const p=c.posti?.[i]||{},b=S.libri[p.libro];return[i+1,b?.titolo,b?.n,{st:b?.voti?.finale||0},p.perche]}));campi([['Personaggio del cuore',c.personaggio],['Saga preferita',c.saga]]);y+=20;domanda('La scoperta più bella dell’anno');righe(c.scoperta,3)})},
 abbandonati(){nuova('Libri abbandonati');tabella([['N.',.8],['Titolo e autore',3.4],['Pagina',1.2],['Perché ho smesso',4],['Riprovo?',1.5]],rev.filter(b=>b.stato=='Abbandonato').map(b=>[b.n,[pul(b.titolo),pul(b.autore)].filter(Boolean).join('\n'),b.abbandono?.pagina,b.abbandono?.perche,b.abbandono?.riprovo]),8)},
 riletture(){nuova('Riletture');tabella([['N.',.8],['Titolo',3.2],['Data',1.7],['Voto',1.9],['Cosa ho notato stavolta',4]],rev.flatMap(b=>(b.riletture||[]).map(r=>[b.n,b.titolo,data(r.data),{st:r.voto||0},r.note])),8)},
 autori(){indice('Indice per autore','autore','Autore')},generi(){indice('Indice per genere','genere','Genere')},
 note(){Object.values(S.note).sort((a,b)=>(a.data||'').localeCompare(b.data||'')).forEach(n=>{nuova('Note e spazio libero');campi([['Data',data(n.data)],['Libro o argomento',n.argomento,2]]);y+=8;righe(n.testo,22)})},
 async schede(){for(const b of rev)await libro(b)}};
 const indice=(t,k,c)=>{const q=s=>k=='autore'?pul(s).split(/\s+/).at(-1):pul(s);nuova(t);tabella([[c,3.4],['Titolo',4.6],['Scheda n.',1.5]],tutti.filter(b=>b[k]).sort((a,b)=>q(a[k]).localeCompare(q(b[k]),'it')||(a.n-b.n)).map(b=>[b[k],b.titolo,b.n]),12)};
 const testata=(t,b)=>{nuova(t);campi([['Scheda n.',b.n,1],['Titolo',b.titolo,3.4]]);y+=14};
 async function libro(b){
  nuova('Scheda libro');const im=await foto(b);
  d.addImage(im||tela(189,276,g=>g.drawImage(corn,0,0),.9),'JPEG',px(X0),py(258),220*K,330*K,im?'c'+b.id:'corn','FAST');
  y=240;const r=(...c)=>campi(c,358);r(['Scheda n.',b.n,1],['Volume',b.volume,1]);r(['Titolo',b.titolo]);r(['Autore',b.autore]);r(['Saga',b.saga]);r(['Genere',b.genere,1.6],['Pagine',b.pagine,1]);r(['Inizio',data(b.inizio)],['Fine',data(b.fine)]);
  y+=44;let x=358;A.FORMATI.forEach(v=>x=casella(v,b.formato==v,x,y));
  y=622;riquadro(X0,y,480,352);riquadro(X0+500,y,330,352);f('T',34,BORDO);scr('Valutazioni',X0+240,y+42,{align:'center'});scr('Stato lettura',X0+665,y+42,{align:'center'});
  [...A.VOTI,['finale','Voto finale']].forEach(([k,t],i)=>{const q=y+86+i*39+(i==6?8:0);f(i==6?'T':'X',i==6?29:26,i==6?BORDO:INK);scr(t,X0+24,q);stelle(b.voti?.[k],X0+318,q-8,13,33)});A.STATI.forEach((s,i)=>casella(s,b.stato==s,X0+546,y+98+i*50));
  y=990;domanda('Appunti');righe(b.note,4);
  if(vuote||pieno(b.tappe)){testata('Diario delle impressioni',b);A.TAPPE.forEach((t,i)=>{const q=b.tappe?.['t'+(i+1)]||{};domanda(t,100);y-=8;campi([['Data',data(q.data)],['Pagina',q.pagina]]);righe(q.testo,3)})}
  if(vuote||(b.citazioni||[]).some(pieno)){testata('Frasi da ricordare',b);const L=[...(b.citazioni||[]).filter(c=>pul(c.testo))];if(vuote)while(L.length<4)L.push({});L.forEach(c=>{serve(150);campi([['Pagina',c.pagina,1],['Personaggio o voce',c.voce,2.4]]);righe(c.testo&&'«'+pul(c.testo)+'»',c.testo?1:3)})}
  const te=(b.teorie||[]).filter(t=>A.TEORIA.some(([k])=>pul(t[k])));(te.length?te:vuote?[{}]:[]).forEach(t=>{testata('Teorie e sospetti',b);y-=10;campi([['Data',data(t.data)],['Pagina o capitolo',t.pagina]]);y+=22;A.TEORIA.forEach(([k,q])=>{domanda(q);righe(t[k],3)})});
  Object.entries(A.PAGINE).forEach(([s,[t,Q]])=>{if(!vuote&&!pieno(b[s]))return;testata(t,b);if(s=='tempo'){y-=10;campi([['Oggi è il',data(b.tempo?.oggi)],['Ho finito il libro il',data(b.fine),1.3]]);y+=22}Q.forEach(([k,q])=>{domanda(q);righe(b[s]?.[k],/rileggerei|consiglierei/.test(k)?1:3)})});
 }
 if(id)await libro(tutti.find(b=>b.id==id));else for(const s of Object.keys(ordine))if(sez.includes(s))await ordine[s]();
 if(prima)nuova('Archivio delle Letture');
 d.setProperties({title:'Archivio delle Letture'});return{blob:d.output('blob'),pagine:d.getNumberOfPages()}};
}
