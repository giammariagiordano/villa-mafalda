// ---------- CLASSIFICA CONDIVISA ----------
// Contatore pubblico gratuito (Abacus). Si inviano solo codici anonimi pg01..pg12, uno per partita iniziata.
const CL={url:'https://abacus.jasoncameron.dev',ns:'c4ddb37cf1a76a301190f',conta:/\.github\.io$/.test(location.hostname),invio:false,
 chiave:id=>'pg'+String(IDS.indexOf(id)+1).padStart(2,'0'),
 async chiama(az,id){const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);try{const r=await fetch(`${CL.url}/${az}/${CL.ns}/${CL.chiave(id)}`,{signal:c.signal,cache:'no-store',referrerPolicy:'no-referrer',credentials:'omit'});if(az=='get'&&r.status==404)return 0;if(!r.ok)throw new Error(r.status);const v=(await r.json()).value;if(!Number.isFinite(v))throw new Error('risposta');return v}finally{clearTimeout(t)}},
 // le partite giocate senza rete restano in coda e partono dopo
 scelto(id){if(!CL.conta||VM.veloce)return;const q=mem.get('vm_coda','localStorage')||[];q.push(id);mem.set('vm_coda',q.slice(-50),'localStorage');CL.svuota()},
 async svuota(){if(!CL.conta||CL.invio)return;CL.invio=true;try{let q;while((q=mem.get('vm_coda','localStorage')||[]).length){if(PG[q[0]])await CL.chiama('hit',q[0]);q=mem.get('vm_coda','localStorage')||[];q.shift();mem.set('vm_coda',q,'localStorage');mem.set('vm_cla',null,'localStorage')}}catch(e){}finally{CL.invio=false}},
 // una volta sola: aggiunge i personaggi gia' completati su questo dispositivo prima della classifica
 recupera(){if(!CL.conta||mem.get('vm_rec','localStorage'))return;mem.set('vm_rec',1,'localStorage');if(!mem.get('vm_rec','localStorage'))return;const f=(mem.get('vm_finiti','localStorage')||[]).filter(i=>PG[i]);if(f.length)mem.set('vm_coda',[...(mem.get('vm_coda','localStorage')||[]),...f],'localStorage')},
 async leggi(){const c=mem.get('vm_cla','localStorage');if(c&&Date.now()-c.t<30000)return{...c,ok:true};
  try{const v=await Promise.all(IDS.map(i=>CL.chiama('get',i)));const n={t:Date.now(),v};mem.set('vm_cla',n,'localStorage');return{...n,ok:true}}catch(e){return c?{...c,ok:false}:null}},
 async apri(){const e=$('#cla'),l=$('#cla ol'),m=$('#cla p');CL.prima=document.activeElement;e.hidden=false;l.replaceChildren();m.textContent='Conto le partite di tutto il reparto…';$('#clax').focus({preventScroll:true});
  await Promise.race([CL.svuota(),new Promise(r=>setTimeout(r,3000))]);const d=await CL.leggi();if(e.hidden)return;
  if(!d){m.textContent='Classifica non raggiungibile. Controlla la connessione e riprova tra poco.';return}
  const tot=d.v.reduce((a,b)=>a+b,0),max=Math.max(1,...d.v),r=IDS.map((id,i)=>({id,v:d.v[i]})).sort((a,b)=>b.v-a.v);
  m.textContent=(tot?`${tot} ${tot==1?'partita iniziata':'partite iniziate'} in tutto.`:'Ancora nessuna partita contata. Inizia tu!')+(d.ok?'':' Dati non aggiornati: rete assente.');
  l.replaceChildren(...r.map(({id,v})=>{const pos=1+r.filter(q=>q.v>v).length,li=document.createElement('li');if(v&&pos<4)li.className='m'+pos;const n=document.createElement('b');n.textContent=v?pos:'–';const im=new Image();im.src=RITRATTI[id];im.alt='';const c=document.createElement('div'),s=document.createElement('span'),b=document.createElement('div'),i=document.createElement('i'),k=document.createElement('em');s.textContent=PG[id].n;b.className='bar';i.style.width=v/max*100+'%';b.append(i);c.append(s,b);k.textContent=v;li.append(n,im,c,k);return li}))},
 chiudi(){$('#cla').hidden=true;AU.fx('mov');CL.prima&&CL.prima.focus&&CL.prima.focus({preventScroll:true})}};
$('#cla1').onclick=$('#cla2').onclick=()=>{AU.init();AU.fx('su');CL.apri()};$('#clax').onclick=CL.chiudi;
addEventListener('keydown',e=>{if($('#cla').hidden)return;if(e.key=='Tab')e.preventDefault();else if(e.key=='Escape'||e.key=='Enter'||e.key==' '){e.preventDefault();CL.chiudi()}else if(e.key=='ArrowDown'||e.key=='ArrowUp')$('#cla ol').scrollBy(0,e.key=='ArrowDown'?80:-80);e.stopImmediatePropagation()},true);
addEventListener('online',CL.svuota);VM.CL=CL;CL.recupera();CL.svuota();
