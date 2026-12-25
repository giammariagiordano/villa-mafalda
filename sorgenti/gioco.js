// ---------- MOTORE E STORIA ----------
const $=s=>document.querySelector(s), IDS=Object.keys(PG), who=id=>PG[id]||ALTRI[id];
const cv=$('#cv'),cx=cv.getContext('2d');
let VW=320,VH=200,SC=2;
function misura(){const d=window.devicePixelRatio||1,w=innerWidth*d,h=innerHeight*d;if(!w||!h)return;SC=Math.max(1,w>h?Math.round(Math.min(w/216,h/232)):Math.floor(Math.min(w/216,h/192)));VW=Math.ceil(w/SC);VH=Math.ceil(h/SC);cv.width=VW;cv.height=VH;cv.style.width=VW*SC/d+'px';cv.style.height=VH*SC/d+'px';cx.imageSmoothingEnabled=false}
misura();
// iPhone aggiorna le misure in ritardo dopo la rotazione: rimisura piu' volte
const rimisura=()=>{for(const t of[0,120,350,800])setTimeout(()=>{scrollTo(0,0);misura()},t)};
addEventListener('resize',rimisura);addEventListener('orientationchange',()=>{ferma();rimisura()});addEventListener('pageshow',rimisura);
// niente zoom: pizzico (anche croce + A insieme) e doppio tocco
for(const n of['gesturestart','gesturechange','gestureend'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
// ogni dito e' seguito da solo: se il clic del browser viene bloccato, lo rifacciamo noi
{const dita=new Map();let ut=0;
 document.addEventListener('touchstart',e=>{const blocca=e.touches.length>1||!!e.target.closest('#pad,#cv');if(blocca&&e.cancelable)e.preventDefault();for(const t of e.changedTouches)dita.set(t.identifier,{x:t.clientX,y:t.clientY,b:blocca&&e.cancelable})},{passive:false});
 document.addEventListener('touchmove',e=>{if(e.cancelable&&(e.touches.length>1||e.target.closest('#pad,#cv')))e.preventDefault()},{passive:false});
 document.addEventListener('touchcancel',e=>{for(const t of e.changedTouches)dita.delete(t.identifier)});
 document.addEventListener('touchend',e=>{const ora=e.timeStamp,rapido=ora-ut<400;ut=ora;for(const t of e.changedTouches){const d=dita.get(t.identifier);dita.delete(t.identifier);if(!d||e.target.closest('#pad,#cv')||!(d.b||rapido&&e.cancelable)||Math.hypot(t.clientX-d.x,t.clientY-d.y)>12)continue;if(e.cancelable)e.preventDefault();e.target.click()}},{passive:false})}
document.addEventListener('contextmenu',e=>e.preventDefault()); // pressione lunga su Android
document.addEventListener('dblclick',e=>e.preventDefault());
// se lo zoom scatta comunque, torna da solo alla misura giusta
if(window.visualViewport){let zt;visualViewport.addEventListener('resize',()=>{clearTimeout(zt);if(visualViewport.scale>1.02)zt=setTimeout(()=>{const m=document.querySelector('meta[name=viewport]'),c=m.content;m.content=c.replace('initial-scale=1','initial-scale=1.0001,minimum-scale=1');setTimeout(()=>{m.content=c;rimisura()},60)},200)})}
const attesa=ms=>new Promise(r=>setTimeout(r,ms*(VM.veloce?0.02:1)));
// alcuni Android (pennino) dichiarano un puntatore preciso: conta anche il tipo di dispositivo
const TELEFONO=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad/.test(navigator.userAgent);
const caso=a=>a[Math.random()*a.length|0];
const VM=window.VM={}; // appiglio per le prove automatiche
// ---------- memoria ----------
const mem={get(k,s='sessionStorage'){try{return JSON.parse(window[s].getItem(k))}catch(e){return null}},set(k,v,s='sessionStorage'){try{window[s].setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let S=null, modo='titolo', occupato=false;
const RIT={};for(const k in RITRATTI){const i=new Image();i.src=RITRATTI[k];RIT[k]=i}
const SPR={};for(const k of [...IDS,'norma','antonello'])SPR[k]=sprite(who(k).look);
const BASE=mappaBase();for(const o of OGG){o.img=immOgg(o);if(o.wall)BASE.getContext('2d').drawImage(o.img,o.x*T,o.y*T)}
// ---------- suono ----------
const AU={on:mem.get('vm_audio','localStorage')!==false,c:null,song:null,
 init(){if(!this.c){try{const A=window.AudioContext||window.webkitAudioContext;this.c=new A();this.m=this.c.createGain();this.m.gain.value=this.on?.5:0;this.m.connect(this.c.destination);const n=this.c.sampleRate*.3|0;this.nb=this.c.createBuffer(1,n,this.c.sampleRate);const d=this.nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;setInterval(()=>this.tick(),60)}catch(e){this.c=null}}if(this.c&&this.c.state!='running'&&this.c.state!='closed'){const p=this.c.resume();if(p)p.catch(()=>{})}},
 nota(f,t,d,ty='square',v=.08,f2){if(!this.c)return;const o=this.c.createOscillator(),g=this.c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+d*.6);g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(this.m);o.start(t);o.stop(t+d+.02)},
 noise(t,d,v=.05,hp=4000){if(!this.c)return;const s=this.c.createBufferSource(),g=this.c.createGain(),f=this.c.createBiquadFilter();s.buffer=this.nb;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(this.m);s.start(t);s.stop(t+d)},
 play(n){if(this.nome==n)return;this.nome=n;const s=BRANI[n];this.song=s?{...s,p:s.v.map(x=>x.trim().split(/\s+/))}:null;this.i=0;this.next=this.c?this.c.currentTime+.08:0},
 tick(){const s=this.song,c=this.c;if(!s||!c||c.state!='running'||document.hidden)return;if(this.next<c.currentTime-.3)this.next=c.currentTime+.05;
  while(this.next<c.currentTime+.18){const st=60/s.bpm/2;s.p.forEach((p,k)=>{const x=p[this.i%p.length];if(x=='.'||x=='-')return;if(k==3){x=='x'?this.noise(this.next,.05,.035,6000):this.noise(this.next,.12,.07,1200);return}let l=1;while(p[(this.i+l)%p.length]=='-'&&l<8)l++;this.nota(hz(x),this.next,st*l*.92,k==2?'triangle':'square',[.05,.028,.13][k])});this.i++;this.next+=st}},
 fx(n){if(!this.c||!this.on)return;const t=this.c.currentTime,q=(a,d=.07,ty='square',v=.09)=>a.forEach((x,i)=>this.nota(hz(x),t+i*d,d*1.3,ty,v));
  ({ok:()=>q(['E5','A5'],.05),su:()=>q(['C5','E5','G5','C6'],.07),mov:()=>q(['A4'],.03,'square',.04),no:()=>q(['E3','C3'],.12),colpo:()=>{this.noise(t,.18,.25,500);this.nota(220,t,.18,'sawtooth',.1,60)},ahi:()=>{this.noise(t,.2,.2,300);this.nota(330,t,.25,'square',.08,90)},
   cura:()=>q(['G4','C5','E5','G5','C6'],.06,'triangle',.18),drin:()=>{for(let i=0;i<10;i++)this.nota(i%2?1250:1000,t+i*.045,.045,'square',.06)},timbro:()=>{this.nota(130,t,.12,'square',.2,50);this.noise(t,.09,.3,300);this.nota(1400,t+.13,.08,'triangle',.12)},boing:()=>this.nota(180,t,.35,'square',.09,620),fuga:()=>this.nota(700,t,.4,'square',.08,130),speciale:()=>q(['C4','G4','C5','G5','C6','E6','G6'],.05,'square',.08),ruggito:()=>{this.noise(t,.8,.25,120);this.nota(110,t,.9,'sawtooth',.16,38)},porta:()=>{this.nota(90,t,.2,'square',.12,60);this.noise(t+.05,.15,.12,900)}}[n]||(()=>{}))();},
 voce(id){if(!this.c||!this.on)return;const i=IDS.indexOf(id);const f=id=='mostro'?70:id=='norma'?430:id?[150,390,440,330,160,175,410,460,190,350,480,370][i]||180:240;this.nota(f*(1+Math.random()*.14),this.c.currentTime,.035,'square',.035)},
 muta(){this.on=!this.on;mem.set('vm_audio',this.on,'localStorage');if(this.m)this.m.gain.value=this.on?.5:0;$('#muto').textContent=this.on?'♪ Sì':'♪ No';$('#muto').setAttribute('aria-label',this.on?'Disattiva audio':'Attiva audio')}};
const hz=n=>{const m=/^([A-G])(#?)(\d)$/.exec(n);return 440*2**(('C.D.EF.G.A.B'.indexOf(m[1])+(m[2]?1:0)-9+(m[3]-4)*12)/12)};
const BRANI={ // melodie originali: voce, controcanto, basso, batteria
 titolo:{bpm:126,v:['G4 - C5 - E5 - D5 C5 A4 - C5 - E5 - - - F5 - E5 D5 C5 - A4 - B4 - D5 - G5 - - - G4 - C5 - E5 - G5 E5 A5 - G5 - E5 - C5 - F5 E5 D5 C5 B4 - D5 - C5 - - - . . . .','E4 . G4 . E4 . G4 . C4 . E4 . C4 . E4 . F4 . A4 . F4 . A4 . D4 . G4 . B4 . G4 .','C3 . G3 . C3 . G3 . A2 . E3 . A2 . E3 . F2 . C3 . F2 . C3 . G2 . D3 . G2 . D3 .','o . x . o x x . ']},
 reparto:{bpm:132,v:['C5 . E5 F5 G5 . E5 . A5 G5 E5 . C5 . . . D5 . F5 G5 A5 . F5 . G5 F5 D5 . B4 . . . C5 . E5 F5 G5 . C6 . B5 A5 G5 . E5 . G5 . F5 E5 D5 . G4 . B4 . C5 - - . . . . .','. . G4 . . . G4 . . . A4 . . . A4 . . . A4 . . . A4 . . . G4 . . . G4 .','C3 . . G3 . . C3 . A2 . . E3 . . A2 . D3 . . A3 . . D3 . G2 . . D3 . . G2 .','o . x . o . x x']},
 lotta:{bpm:168,v:['A4 A4 C5 A4 E5 - D5 C5 B4 B4 D5 B4 F5 - E5 D5 C5 C5 E5 C5 A5 - G5 E5 F5 E5 D5 C5 B4 - G#4 -','E4 . E4 . A4 . E4 . F4 . F4 . B4 . F4 . E4 . E4 . C5 . E4 . D4 . D4 . E4 . E4 .','A2 A2 A3 A2 A2 A2 A3 A2 G2 G2 G3 G2 G2 G2 G3 G2 F2 F2 F3 F2 F2 F2 F3 F2 E2 E2 E3 E2 E2 E2 E3 E2','o x x x o x o x']},
 boss:{bpm:176,v:['D5 . D5 F5 E5 . C#5 . D5 . A5 . G#5 - A5 . A#5 . A5 G5 F5 . D5 . E5 F5 E5 D5 C#5 - A4 - D5 . D5 F5 E5 . C#5 . D5 . D6 . C6 - A5 . A#5 A5 G5 F5 E5 D5 C#5 E5 D5 - - - . . . .','A4 F4 D4 F4 A4 F4 D4 F4 A4 F4 D4 F4 B4 F4 D4 F4 A#4 G4 D4 G4 A#4 G4 D4 G4 A4 E4 C#4 E4 A4 E4 C#4 E4','D2 D3 D2 D3 D2 D3 D2 D3 D2 D3 D2 D3 F2 F3 E2 E3 G2 G3 G2 G3 A#2 A#3 A#2 A#3 A2 A3 A2 A3 A2 A3 G2 A2','o . x o o . x x']},
 festa:{bpm:140,v:['C5 C5 C5 . G5 - E5 . F5 G5 A5 F5 G5 - - . A5 A5 G5 F5 E5 . C5 . D5 E5 F5 D5 C5 - - .','E4 . G4 . E4 . G4 . F4 . A4 . E4 . G4 . F4 . A4 . E4 . G4 . D4 . B4 . E4 . . .','C3 . G3 . C3 . G3 . F2 . C3 . C3 . G3 . F2 . C3 . C3 . G3 . G2 . D3 . C3 . C3 .','o . x . o . x x']}
};
// ---------- dialoghi ----------
let dlgOk=null,scelteOk=null;
async function dici(righe){
  const was=occupato;occupato=true;document.body.classList.add('parla');$('#dlg').hidden=false;
  for(let [w,t] of righe){if(w=='P')w=S.p;t=t.replace(/\{P\}/g,who(S.p).n);
    const p=w&&who(w),im=$('#dlg img');im.hidden=!p;if(p)im.src=RITRATTI[w];
    $('#dlg').classList.toggle('mio',w==S.p);$('#dlg b').textContent=p?p.n:'';$('#dlg b').hidden=!p;const el=$('#dlg p');$('#avanti').hidden=true;el.textContent='';el.setAttribute('aria-label',t);
    let salta=false;dlgOk=()=>salta=true;NPC.forEach(n=>n.parla=n.id==w);
    for(let i=1;i<=t.length&&!salta&&!VM.veloce;i++){el.textContent=t.slice(0,i);if(i%3==1&&/\w/.test(t[i-1]))AU.voce(w);await attesa(/[.!?…]/.test(t[i-1])&&t[i]==' '?150:20)}
    el.textContent=t;$('#avanti').hidden=false;if(VM.veloce){VM.log&&VM.log.push((w||'-')+': '+t);continue}
    await new Promise(r=>dlgOk=r);AU.fx('mov')}
  dlgOk=null;NPC.forEach(n=>n.parla=false);$('#dlg').hidden=true;document.body.classList.remove('parla');occupato=was;
}
async function chiedi(testo,opz){ // opz: stringhe -> indice scelto
  const was=occupato;occupato=true;document.body.classList.add('parla');$('#scelte h3').textContent=testo;const d=$('#scelte div');d.replaceChildren();$('#scelte').hidden=false;
  const r=await new Promise(ok=>{opz.forEach((o,i)=>{const b=document.createElement('button');b.textContent=o;if(o[0]=='★')b.className='stella';b.onclick=()=>ok(i);d.append(b)});d.firstChild.focus({preventScroll:true});if(VM.veloce)ok(VM.scegli?VM.scegli(testo,opz):0)});
  AU.fx('ok');$('#scelte').hidden=true;document.body.classList.remove('parla');occupato=was;return r}
let toastT;function avviso(t,k){const e=$('#toast');e.textContent=t;e.className=k||'';e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,2400)}
// ---------- stato, colleghi, oggetti ----------
let NPC=[],FOE=[],ITEM=[],G={px:0,py:0,dir:0,mv:null,anim:0},path=[],pathAct=null,emo=[],part=[],guida=null,radar=0,invis=0,ultimo=0,tempo=0,stanza=-1,cool=0,flash=0;
const MONETE=[[9,16],[31,12],[46,16],[22,7],[33,6],[41,8],[4,23],[20,27],[27,26],[36,26],[14,17]],CAFFE=[[12,5],[42,25],[31,26]],CORN=[[20,23],[28,3],[40,4]];
function ruoli(p){return{capo:p=='benito'?'julia':'benito',mat:p=='marta'?'anna':'marta',tes:p=='carlos'?'elisa':'carlos',cuoco:p=='denisa'?'alex':'denisa',fug:p=='michele'?'gaia':'michele'}}
const POS={benito:[22,15],julia:[25,14],gaia:[7,26],elisa:[29,5],alex:[16,26],michele:[43,12],marta:[27,23],olesea:[32,16],carlos:[41,24],anna:[41,5],chiara:[15,13],denisa:[18,22],antonello:[14,5]};
function nuovo(p){S={p,ph:1,x:2,y:12,hp:0,max:80+10*PG[p].st[0],mon:0,caffe:1,corn:1,tel:0,pc:0,leg:0,ind:[],met:[],m1:0,ing:{},m2:0,m3:0,preso:[],vinti:[],t:0,reg:0,lotte:0,ult:null,quiz:0};S.hp=S.max;mem.set('vm_pers',p,'localStorage')}
function popola(){const r=ruoli(S.p);
  NPC=[...IDS.filter(i=>i!=S.p),'antonello'].map(id=>{let [x,y]=POS[id];if(id==r.fug&&S.m3<2)[x,y]=[43,12];else if(id=='michele'&&S.m3>1)[x,y]=[38,6];else if(id=='gaia'&&S.p=='michele'&&S.m3>1)[x,y]=[7,26];return{id,x,y,px:x*T,py:y*T,dir:0,hx:x,hy:y,t:Math.random()*4,vaga:id=='olesea'||id=='chiara'}});
  if(S.ph>=4)NPC.push({id:'norma',x:5,y:3,px:5*T,py:3*T,dir:0,hx:5,hy:3,t:0});
  FOE=[];if(S.ph==3)for(const [k,x,y] of[['carrello',13,15],['stampante',34,14]])if(!S.vinti.includes(k))FOE.push({k,x,y,px:x*T,py:y*T,hx:x,hy:y,t:1});
  ITEM=[];const add=(k,x,y,a)=>{const id=k+x+'_'+y;if(!S.preso.includes(id))ITEM.push({k,x,y,id,a:a||0})};
  MONETE.forEach(q=>add('moneta',...q));CAFFE.forEach(q=>add('caffe',...q));CORN.forEach(q=>add('cornetto',...q));
  if(S.ph==3&&S.m2==1){add('pollo',3,25,6);add('penne',23,28,12);add('cipolla',20,6,6)}
  if(S.ph==5&&!S.reg)add('registro',5,6);
  G.x=S.x;G.y=S.y;G.px=S.x*T;G.py=S.y*T;G.mv=null;path=[];guida=null;hud()}
const salva=()=>{if(S){S.x=G.x;S.y=G.y;mem.set('vm_save',S,'localStorage')}};
const npcA=(x,y)=>NPC.find(n=>n.x==x&&n.y==y),foeA=(x,y)=>FOE.find(n=>n.x==x&&n.y==y),itemA=(x,y)=>ITEM.find(n=>n.x==x&&n.y==y),timbri=()=>(S.m1==4)+(S.m2==3)+(S.m3==2);
const chiusa=(x,y)=>y==10&&(x==5||x==6)&&S.ph<4;
const libero=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!solid[y][x]&&!chiusa(x,y)&&!npcA(x,y);
function strada(tx,ty){ // percorso a caselle: fino alla casella o accanto
  const q=[[G.x,G.y]],da={[G.x+','+G.y]:null};const fin=(x,y)=>libero(tx,ty)?x==tx&&y==ty:vicino(x,y,tx,ty);
  while(q.length){const [x,y]=q.shift();if(fin(x,y)){const r=[];let k=x+','+y;while(da[k]){r.unshift(k.split(',').map(Number));k=da[k]}return r}
    for(const [a,b] of[[0,1],[0,-1],[1,0],[-1,0]]){const X=x+a,Y=y+b,k=X+','+Y;if(!(k in da)&&libero(X,Y)&&!foeA(X,Y)){da[k]=x+','+y;q.push([X,Y])}}}return null}
const vicino=(x,y,tx,ty)=>{const o=oggA[ty]?.[tx];if(Math.abs(x-tx)+Math.abs(y-ty)==1)return true;
  if(o&&!o.desk&&!npcA(tx,ty)&&x>=o.x-1&&x<=o.x+o.w&&y>=o.y-1&&y<=o.y+o.h&&((x>=o.x&&x<o.x+o.w)||(y>=o.y&&y<o.y+o.h)))return true;
  if(o&&o.wall||grid[ty]?.[tx]<0)return x==tx&&y==ty+1;
  const dx=Math.sign(tx-x),dy=Math.sign(ty-y);return (dx==0||dy==0)&&Math.abs(x-tx)+Math.abs(y-ty)==2&&!!oggA[y+dy]?.[x+dx]?.desk&&!!npcA(tx,ty)};
// ---------- obiettivi ----------
function mete(){const r=ruoli(S.p),n=id=>{const q=NPC.find(z=>z.id==id);return q&&{x:q.x,y:q.y}},O=o=>({x:o.x,y:o.y});
  if(S.ph==1){if(!S.met.includes('avvio'))return[n(r.capo)];return[!S.tel&&O(TEL),!S.pc&&O(PC),!S.leg&&O(LEG)].filter(Boolean)}
  if(S.ph==2)return S.ind.length<3?NPC.filter(q=>PG[q.id]&&q.id!=r.capo&&!S.ind.includes(q.id)).map(O):[n(r.capo)];
  if(S.ph==3){if(timbri()==3)return[{x:5,y:10}];const m=[];
    if(S.m1==0)m.push(n(r.mat));if(S.m1==1)m.push(n(r.tes));if(S.m1==2)m.push(O(PACCHI));if(S.m1==3)m.push(n(r.mat));
    if(S.m2==0||S.m2==2)m.push(n(r.cuoco));if(S.m2==1)ITEM.filter(i=>/pollo|penne|cipolla/.test(i.k)).forEach(i=>m.push(O(i)));
    if(S.m3<2)m.push(n(r.fug));return m}
  if(S.ph==4)return[n('norma')];if(S.ph==5)return S.reg?[O(LEG)]:[{x:5,y:6}];return[]}
function obiettivo(){const r=ruoli(S.p),N=k=>who(r[k]).n;
  if(S.ph==1)return!S.met.includes('avvio')?`Parla con ${N('capo')} alla postazione infermieri`:`Ferma il caos alla postazione: ${[!S.tel&&'telefono',!S.pc&&'computer',!S.leg&&'leggio vuoto'].filter(Boolean).join(', ')}`;
  if(S.ph==2)return S.ind.length<3?`Raccogli indizi dai colleghi: ${S.ind.length} su 3`:`Riferisci gli indizi a ${N('capo')}`;
  if(S.ph==3)return timbri()==3?'Tre timbri! Vai all’ufficio del caposala':`Modulo 27-B: ${timbri()} timbri su 3`;
  if(S.ph==4)return'Affronta Norma nell’ufficio';return S.reg?'Riporta il Registro sul leggio':'Raccogli il Registro Supremo!'}
function missioni(){const r=ruoli(S.p),N=k=>who(r[k]).n,L=[];const a=(ok,t)=>L.push([ok,t]);
  a(S.ph>1,'Fermare il caos alla postazione');a(S.ph>2,`Raccogliere tre indizi (${Math.min(3,S.ind.length)}/3)`);
  if(S.ph>=3){a(S.m1==4,'Guanti spariti: '+['chiedi a '+N('mat')+' nel deposito','chiedi a '+N('tes'),'cerca tra i pacchi nello spogliatoio','riportali a '+N('mat'),'fatto!'][S.m1]);
   a(S.m2==3,'Cucina: '+['parla con '+N('cuoco')+' in cucinetta','trova '+['pollo','penne','cipolla'].filter(k=>!S.ing[k]).join(', '),'torna a cucinare','fatto!'][S.m2]);
   a(S.m3==2,'Collega in fuga: '+(S.m3<2?'convinci '+N('fug')+' vicino all’uscita':'fatto!'))}
  if(S.ph>=4)a(S.ph>4,'Affrontare chi ha preso il Registro');if(S.ph==5)a(false,'Riportare il Registro sul leggio');return L}
function hud(){if(!S)return;$('#hud img').src=RITRATTI[S.p];$('#hud b').textContent=PG[S.p].n;barra($('#hud i'),S.hp,S.max);$('#hud .hp').textContent=S.hp+'/'+S.max;$('#mon').textContent=S.mon;$('#ob span').textContent=obiettivo();$('#faseN').textContent='Fase '+S.ph}
const barra=(e,v,m)=>{e.style.width=Math.max(0,v/m*100)+'%';e.style.background=v/m>.5?'#3cc060':v/m>.22?'#f0b020':'#e84050'};
const cura=n=>{S.hp=Math.min(S.max,S.hp+n);hud()},danno=n=>{S.hp=Math.max(1,S.hp-n);hud();AU.fx('ahi');flash=.25};
async function fase(n,t){S.ph=n;salva();popola();AU.fx('su');const e=$('#fase');e.querySelector('small').textContent=n==5?'Fase finale':'Fase '+n;e.querySelector('b').textContent=t;e.hidden=false;occupato=true;await attesa(1900);e.hidden=true;occupato=false;hud()}
const V=()=>PG[S.p].v;
// ---------- conversazioni ----------
async function parla(n){
  const id=n.id,r=ruoli(S.p);n.dir=G.y>n.y?0:G.y<n.y?1:G.x<n.x?2:3;S.ult=PG[id]?id:S.ult;const nuovoI=!S.met.includes(id);
  const cop=COPPIE[S.p+'>'+id],saluto=()=>{if(!nuovoI)return[];S.met.push(id);return cop?[[id,cop[0]],['P',cop[1]]]:PG[id]?[[id,PG[id].greet]]:[]};
  if(id=='norma')return S.ph==4?scontro():dici([['norma',caso(['Sto archiviando in ordine alfabetico. Quello VERO.','Ho fatto domanda di ferie. In triplice copia.'])]]);
  if(S.ph==1&&id==r.capo){if(S.met.includes('avvio'))return dici([[id,'Telefono, computer, leggio: tutto qui sul bancone. Avvicinati e premi A.']]);
    const s=saluto();S.met.push('avvio');await dici([[id,'{P}, finalmente! È successo un disastro.'],[id,'Il computer è bloccato, il telefono urla e la Direzione chiede “un report entro ieri”.'],...s,[id,'E la cosa peggiore: è sparito il REGISTRO SUPREMO DEL REPARTO!'],['P',PG[S.p].q],[id,'Senza Registro, l’ordine crolla. Dai una mano qui: telefono, computer e leggio. Segui la freccia gialla!']]);hud();return}
  if(S.ph==2&&id==r.capo&&S.ind.length>=3){
    await dici([['P','Ricapitolando: ricci, occhiali, camicia bianca, giacca blu notte. E profumo di mentine.'],[id,'E l’ufficio del caposala è chiuso a chiave. Da dentro si sente… una spillatrice.'],[id,'Per aprirlo serve il Modulo 27-B con TRE timbri. Uno per ogni problema risolto.'],['','Hai ricevuto il Modulo 27-B!'],[id,'Primo: sono spariti i guanti taglia M. Secondo: la cucina è nel panico. Terzo: qualcuno sta scappando dall’uscita con la valigia.'],[id,'Scegli tu l’ordine. E occhio in corridoio: carrello e stampante si sono ribellati.']]);return fase(3,'Le missioni')}
  if(S.ph==2&&PG[id]&&id!=r.capo&&!S.ind.includes(id)){const k=S.ind.length;const s=saluto();await dici([...s,[id,PG[id].clue],['P',V().ciao[k%3]]]);S.ind.push(id);AU.fx('su');avviso(`Indizio ${Math.min(3,S.ind.length)} su 3`,'ok');
    if(S.ind.length==3)await dici([['P','Tre indizi! Meglio tornare da '+who(r.capo).n+'.']]);salva();hud();return}
  if(S.ph==3){
    if(id==r.mat&&S.m1==0){await dici([...saluto(),[id,'È sparita la scatola dei guanti taglia M. La M! Restano solo le XS e le “taglia ippopotamo”.'],[id,who(r.tes).n+' in Camera '+(r.tes=='carlos'?'3':'1')+' era di turno quando è successo. Chiedi lì.']]);S.m1=1;return dopo()}
    if(id==r.tes&&S.m1==1){await dici([...saluto(),[id,r.tes=='carlos'?'I guanti? Sono usciti a braccetto con un rotolo di nastro da pacchi. Muy sospechoso.':'I guanti? Qualcuno li ha portati via con del nastro da pacchi. Non ho chiesto. Non chiedo mai.'],[id,'Prova nello spogliatoio, tra i pacchi pronti da spedire.'],['P','Pacchi da spedire. Chissà di chi saranno…']]);S.m1=2;return dopo()}
    if(id==r.mat&&S.m1==3){await dici([['P','Ecco i guanti. Stavano per partire con spedizione tracciata.'],[id,id=='marta'?'Perfetto. Vanno sul terzo ripiano, a sinistra, etichetta verso chi legge. Ti spiego come.':'Taglia M, cento pezzi. Contati. In sala operatoria ti avrebbero applaudito.']]);S.m1=4;return timbro('Guanti ritrovati')}
    if(id==r.cuoco&&S.m2==0){await dici([...saluto(),...(id=='denisa'?[[id,'Tragedia! Il reparto ha fame e io non ho gli ingredienti!'],[id,'Mi servono il polo, una cipola e le pene!'],['P','…'],['P','Le PENNE, Denisa. Due enne.'],[id,'È quelo che ho deto! Le pene!']]:[[id,'Denisa! Non c’è niente di pronto. NIENTE. Sto parlando con il frigo e mi risponde.'],['P','Calma! Trovo il polo, una cipola e le pene.'],[id,'Le… cosa? No, guarda, ho troppa fame per chiedere.']]),['','Trova pollo (spogliatoio), penne (deposito) e cipolla (sala medici).']]);S.m2=1;popola2();return dopo()}
    if(id==r.cuoco&&S.m2==2)return cucina(id);
    if(id==r.fug&&S.m3<2)return convinci(id)}
  if(id=='antonello'){if(S.p=='chiara'&&!nuovoI){cura(15);return dici([[id,caso(ALTRI.antonello.idle)],['P',caso(['Ghhh… cioè: buongiorno. Di nuovo.','Bel… bel camice. Bella giornata. Bel tutto.'])]])}return dici([...saluto(),[id,caso(ALTRI.antonello.idle)]])}
  const u=PG[id].idle;await dici([...saluto(),[id,u[(n.k=(n.k??Math.random()*3|0)+1)%u.length]]])}
const popola2=()=>{const x=G.x,y=G.y;S.x=x;S.y=y;const keep=FOE.map(f=>({...f}));popola();FOE=keep.filter(f=>!S.vinti.includes(f.k))};
const dopo=()=>{salva();hud()};
async function timbro(t){AU.fx('timbro');const e=$('#timbro');e.querySelector('b').textContent=t;e.querySelector('small').textContent=`Timbro ${timbri()} di 3`;e.hidden=false;occupato=true;await attesa(1500);e.hidden=true;occupato=false;popola2();dopo();if(timbri()==3)await dici([['P','Modulo 27-B completo! Ora l’ufficio del caposala non ha più scuse.']])}
async function cucina(id){
  await dici([[id,id=='denisa'?'Hai trovato tuto! Aiutami con la cotura: ferma la freccia sul verde!':'Ci siamo! Tu cucini, io… controllo. Da molto vicino. Ferma la freccia sul verde!']]);
  const v=await miniCucina();await dici([['P',V().cook],[id,id=='denisa'?(v?'Perfeto! Coto a puntino!':'Un po’ bruciatino, ma l’amore copre tuto!'):(v?'Mmmh. Ho già finito. C’è il bis?':'Bruciato? È croccante. Ne prendo tre.')],['','Tutto il reparto mangia. Energia al massimo!']]);S.hp=S.max;S.corn++;S.m2=3;AU.fx('cura');return timbro('Cucina salvata')}
function miniCucina(){return new Promise(ok=>{occupato=true;modo='cucina';const e=$('#cucina'),ago=e.querySelector('i'),z=e.querySelector('em');e.hidden=false;let giri=0,err=0,pos=0,t0=performance.now(),vel=.75,za=30;
  const zona=()=>{za=10+Math.random()*55;z.style.left=za+'%';z.style.width='24%'};zona();$('#cucina p').textContent='Cottura 1 di 3';
  const f=t=>{if(e.hidden)return;pos=Math.abs(((t-t0)/1000*vel)%2-1)*100;ago.style.left=pos+'%';requestAnimationFrame(f)};requestAnimationFrame(f);
  VM.cuoci=$('#cucina button').onclick=()=>{const g=VM.veloce||pos>=za-2&&pos<=za+26;if(g){giri++;AU.fx('su')}else{err++;AU.fx('no')}
    if(giri>=3||err>=4){e.hidden=true;modo='gioco';occupato=false;ok(giri>=3);return}vel=.75+giri*.2;if(g)zona();$('#cucina p').textContent=(g?'Ottimo! ':'Quasi! ')+`Cottura ${giri+1} di 3`};
  if(VM.veloce)for(let i=0;i<3;i++)VM.cuoci();else $('#cucina button').focus()})}
async function convinci(id){const m=id=='michele',n=who(id).n;S.m3=1;if(!S.met.includes(id)){S.met.push(id);await dici([[id,PG[id].greet]])}
  await dici(m?[[id,PG.michele.q],[id,'Il treno per Lecce è tra venti minuti. È… una terapia. Aria di mare. Me l’ha detto un cugino.']]:[[id,'Fammi passare! Ho quattordici pacchi e la posta chiude!'],['P','Ma sei in turno! E di solito quello che scappa sono io.']]);
  const O=m?[['Ti offro il pranzo!','Mia nonna lo offre meglio. E ti chiede pure se vuoi il bis.'],['Resta: ti segno il weekend di pesca nei turni.',null],['Vediamo la febbre?','Il mio termometro segna sempre 41. È un modello salentino.']]
    :[['I soldi non fanno la felicità.','Questa frase la dice solo chi paga il prezzo pieno.'],['Oggi le poste sono in sciopero.',null],['Ti compro qualcosa io!','Bene! Il prezzo per i colleghi è doppio.']];
  while(true){const i=await chiedi(`Come convinci ${n}?`,[...O.map(o=>o[0]),`★ ${PG[S.p].ab}`]);
    if(i==3){AU.fx('speciale');flash=.4;await dici([['','Usi '+PG[S.p].ab+'!'],['P',V().conv],[id,m?'…Accidenti. Questa mi ha guarito.':'…Va bene. Ma il tempo perso lo fatturo.']]);break}
    if(!O[i][1]){await dici([['P',O[i][0]],[id,m?'Il weekend di… pesca? Segnato? Con la penna?! …Guarda, mi sento già meglio.':'SCIOPERO?! …Allora resto. Almeno qui mi pagano.']]);break}
    await dici([['P',O[i][0]],[id,O[i][1]]]);danno(8);avviso('Non funziona! Energia -8','no')}
  S.m3=2;AU.fx('fuga');return timbro('Collega recuperat'+(m?'o':'a'))}
// ---------- esame oggetti ----------
async function esamina(o,x,y){
  if(o===TEL){if(S.ph==1&&S.met.includes('avvio')&&!S.tel){AU.fx('drin');const v=await lotta('telefono');if(v){S.tel=1;await caosOk()}return}return dici([['','Il telefono tace. Goditi il momento.']])}
  if(o===PC){if(S.ph==1&&S.met.includes('avvio')&&!S.pc){await dici([['','“Aggiornamento 1 di 4.812. Non spegnere il computer.”']]);const i=await chiedi('Il sistema è bloccato. Che fai?',['Spegni e riaccendi','Dai un colpetto gentile','Chiami l’assistenza']);
      await dici([['',['Il grande classico. Funziona, e nessuno saprà mai perché.','Toc. Il computer capisce che fai sul serio e riparte.','«Ha provato a spegnere e riaccendere?» …Riparte per la vergogna.'][i]]]);S.pc=1;AU.fx('su');return caosOk()}return dici([['','Il sistema funziona. Non toccare NIENTE.']])}
  if(o===LEG){if(S.ph==5&&S.reg)return finale();if(S.ph==1&&S.met.includes('avvio')&&!S.leg){await dici([['','Il leggio del Registro Supremo è vuoto. Resta solo un bigliettino:'],['','“Prelevato per irregolarità formali. Firmato: N.”'],['P',V().arr.length>200?'N…?':'“N.”? N come… Nessuno? Natale? Bisogna chiedere in giro.']]);S.leg=1;AU.fx('ok');return caosOk()}return dici([['','Il leggio del Registro. Vuoto fa impressione.']])}
  if(o===PACCHI&&S.ph==3&&S.m1==2){AU.fx('su');S.m1=3;await dici([['','Tra i pacchi c’è una scatola: “Guanti M, seminuovi, 12 euro”.'],['P',V().box],...(S.p!='gaia'&&NPC.some(n=>n.id=='gaia'&&n.x==7)?[['gaia','Ehm. Era un annuncio di PROVA.']]:[]),['','Hai recuperato i guanti taglia M!']]);return dopo()}
  if(o===PACCHI)return dici([['','Quattordici pacchi. Tredici etichette. Un mistero.']]);
  if(o.t=='distributore'){if(S.mon<3)return dici([['','Caffè: 3 monete. Ne hai '+S.mon+'. Il distributore ti giudica.']]);const i=await chiedi(`Un caffè per 3 monete? (Ne hai ${S.mon})`,['Sì, subito','No, resisto']);if(i==0){S.mon-=3;S.caffe++;AU.fx('su');avviso('+1 caffè nello zaino','ok');dopo()}return}
  if(o.t=='caffettiera'){if(S.preso.includes('caffettiera'))return dici([['','Vuota. Qualcuno l’ha finita. (Tu.)']]);S.preso.push('caffettiera');S.caffe++;AU.fx('su');dopo();return dici([['','Caffè appena fatto! +1 caffè nello zaino.']])}
  const e=ESAMI[o.t.replace('bancov','banco').replace('credenza','lavello').replace('pc','banco')];if(e)return dici([['',caso(e)]])}
async function caosOk(){dopo();if(S.tel&&S.pc&&S.leg){const c=ruoli(S.p).capo;await dici([[c,'Ottimo, si respira! Ora serve capire chi ha preso il Registro.'],[c,'Parla con almeno tre colleghi. Qualcuno avrà visto qualcosa. Forse perfino lavorando.']]);await fase(2,'I colleghi')}}
async function interagisci(){
  if(occupato||modo!='gioco'||G.mv)return;const d=[[0,1],[0,-1],[-1,0],[1,0]][G.dir];let x=G.x+d[0],y=G.y+d[1];
  let n=npcA(x,y);if(!n&&oggA[y]?.[x]?.desk&&!oggA[y][x].on)n=npcA(x+d[0],y+d[1]);if(n)return parla(n);
  const og=oggA[y]?.[x],it=itemA(x,y)||og&&ITEM.find(i=>oggA[i.y][i.x]===og);if(it)return raccogli(it);const f=foeA(x,y);if(f)return incontro(f);
  if(chiusa(x,y)||(S.ph<4&&y==10&&(x==5||x==6)))return porta();
  const o=oggA[y]?.[x];if(o)return esamina(o,x,y)}
async function raccogli(i){ITEM=ITEM.filter(z=>z!==i);S.preso.push(i.id);AU.fx('su');
  if(i.k=='moneta'){S.mon++;avviso('+1 moneta','ok')}else if(i.k=='caffe'){S.caffe++;avviso('+1 caffè nello zaino','ok')}else if(i.k=='cornetto'){S.corn++;avviso('+1 cornetto nello zaino','ok')}
  else if(i.k=='registro'){S.reg=1;await dici([['','Hai recuperato il REGISTRO SUPREMO DEL REPARTO!'],['norma','E va bene. Ma a pagina 40 c’è una sbavatura. Io ve l’ho detto.'],['P','Riportiamolo sul suo leggio.']])}
  else{S.ing[i.k]=1;await dici([['',{pollo:'Un pollo, sulla panca dello spogliatoio. Meglio non fare domande.',penne:'Un pacco di penne. Sulla scatola è scritto “PENE”. È passata Denisa.',cipolla:'Una cipolla in sala medici. Ecco perché piangevano tutti alla riunione.'}[i.k]]]);if(S.ing.pollo&&S.ing.penne&&S.ing.cipolla){S.m2=2;avviso('Ingredienti completi: in cucinetta!','ok')}}
  dopo()}
async function porta(){if(S.ph<3||timbri()<3){AU.fx('no');return dici(S.ph==3?[['',`“Accesso solo con Modulo 27-B e tre timbri.” Ne hai ${timbri()}.`]]:[['P',S.ph==1?'Chiuso. Prima c’è da calmare la postazione.':V().office]])}
  await dici([['P',V().office],['','Infili il Modulo 27-B sotto la porta. Rumore di timbri. Una voce: «Conforme».'],['','Ma prima di entrare: hai capito chi ha preso il Registro?']]);
  const O=['Antonello, l’anestesista','Norma, la segretaria','Il distributore automatico'],R1=['Antonello? Ricci e giacca blu notte? No, non torna. Riprova!',0,'Movente ne avrebbe. Ma non ha i ricci. Riprova!'];
  while(true){const i=await chiedi('Ricci castani, occhiali, giacca blu notte, mentine: chi è stato?',O);if(R1[i])await dici([['',R1[i]]]);else break}
  AU.fx('porta');await dici([['P','Norma! La segretaria! Ecco la firma “N.”']]);await fase(4,'Il boss finale')}
async function scontro(){
  await dici([['norma','Alt. Ha un appuntamento? No? Allora compili questo, questo e quello.'],['P','Norma! Hai preso TU il Registro Supremo!'],['norma','Certo che l’ho preso. Era compilato a penna NERA. E tre firme uscivano dal riquadro!'],['norma','Lo stavo solo rifacendo. In triplice copia. Con una pratica per ogni riga. E una pratica per ogni pratica.'],['norma','Alla quattromillesima… l’armadio ha cominciato a respirare.']]);
  AU.fx('ruggito');flash=.8;AU.play(null);await dici([['','I fogli si alzano. I telefoni squillano. Un carrello rotola da solo…'],['norma','Questo NON era previsto dal regolamento!'],['','È apparso il MOSTRO DEL CAOS ORGANIZZATIVO!'],['P',V().boss]]);
  if(await lotta('mostro')){await dici([['P',V().win],['norma','Ha… ha messo in ordine tutto. Anche gli allegati. Non piango, è la polvere.'],['norma','Il Registro è lì, sul tappeto. Lo riprenda. E scusate il disturbo. Lo metto a verbale.']]);await fase(5,'Il ritorno del Registro')}}
async function incontro(f){if(await lotta(f.k)){S.vinti.push(f.k);FOE=FOE.filter(z=>z!==f);S.mon+=3;S.caffe++;avviso('Vittoria! +3 monete, +1 caffè','ok');dopo()}else f.t=6}
// ---------- abilità nel reparto ----------
async function abilita(){if(occupato||modo!='gioco'||!S)return;if(cool>0){avviso('Abilità pronta tra '+Math.ceil(cool)+' secondi','no');return}
  cool=25;AU.fx('speciale');flash=.3;const P=PG[S.p];for(let i=0;i<18;i++)part.push({x:G.px+8,y:G.py,vx:Math.cos(i*.35)*55,vy:Math.sin(i*.35)*55,t:.7,c:['#ffe060','#fff','#7cf0d0'][i%3]});
  await dici([['',P.ab+'! '+P.abt]]);await effetto(S.p);hud()}
async function effetto(p){const blocca=s=>FOE.forEach(f=>f.t=s),e=(id,t)=>emo.push({id,t:2.5,s:t});
  if(p=='benito'){blocca(20);cura(15);NPC.forEach(n=>{n.dir=0;e(n.id,'!')});avviso('Nemici fermi, energia +15','ok')}
  if(p=='gaia'){S.mon+=2;radar=20;AU.fx('su')}
  if(p=='julia'){blocca(15);cura(30);NPC.forEach(n=>e(n.id,'♥'));avviso('Energia +30','ok')}
  if(p=='elisa'){const f=FOE.slice().sort((a,b)=>Math.hypot(a.x-G.x,a.y-G.y)-Math.hypot(b.x-G.x,b.y-G.y))[0];if(f&&Math.hypot(f.x-G.x,f.y-G.y)<12){S.vinti.push(f.k);FOE=FOE.filter(z=>z!==f);avviso(NEMICI[f.k].n+' se n’è andato offeso','ok')}else{cura(15);avviso('Silenzio perfetto: energia +15','ok')}NPC.forEach(n=>e(n.id,'…'))}
  if(p=='alex'){cura(20);radar=20;avviso('Cibo localizzato, energia +20','ok')}
  if(p=='michele'){invis=20;cura(25);avviso('Invisibile ai nemici, energia +25','ok')}
  if(p=='marta'){traccia(20);avviso('Segui i puntini sul pavimento','ok')}
  if(p=='carlos'){blocca(35);NPC.forEach(n=>e(n.id,'…'));cura(10);avviso('Nemici bloccati a lungo','ok')}
  if(p=='anna'){radar=25;traccia(12);avviso('Oggetti e materiali in vista','ok')}
  if(p=='chiara'){const a=NPC.find(n=>n.id=='antonello');guida={p:strada(a.x,a.y)||[],t:15};cura(20);avviso('Antonello trovato! Energia +20','ok')}
  if(p=='denisa'){cura(45);avviso('Energia +45','ok')}
  if(p=='olesea'){const q=S.ult&&S.ult!='olesea'?S.ult:null;if(q){await dici([['P',`Allora: ${PG[q].n} faceva così…`]]);await effetto(q);avviso('Hai copiato: '+PG[q].ab,'ok')}else{cura(15);avviso('Parla con un collega per imparare. Energia +15','ok')}}}
const traccia=t=>{const m=metaVicina();if(m)guida={p:strada(m.x,m.y)||[],t}};
const metaVicina=()=>mete().filter(Boolean).sort((a,b)=>Math.abs(a.x-G.x)+Math.abs(a.y-G.y)-Math.abs(b.x-G.x)-Math.abs(b.y-G.y))[0];
// ---------- battaglia ----------
let B=null;
async function lotta(k){
  const N=NEMICI[k],P=PG[S.p],col=IDS.filter(i=>i!=S.p);occupato=true;S.lotte++;AU.play(N.boss?'boss':'lotta');
  $('#sipario').hidden=false;await attesa(520);modo='lotta';document.body.classList.add('lotta');
  B={k,hp:N.hp,max:N.hp,gr:1,deb:0,deboleP:0,scudo:0,nx:0,px:0,nf:0,pf:0,cure:3,t:0,fx:null,rab:0};$('#bat').hidden=false;$('#nn').textContent=N.n;$('#pn').textContent=P.n;aggB();$('#sipario').hidden=true;
  const log=async(t,w=900)=>{const e=$('#log');e.textContent=t;VM.veloce&&VM.log&&VM.log.push('  '+t);if(!VM.veloce)AU.voce(null);await new Promise(r=>{let fatto=0;const f=()=>{if(!fatto){fatto=1;$('#bat').onclick=null;r()}};setTimeout(f,VM.veloce?1:w+t.length*24);setTimeout(()=>{if(!fatto)$('#bat').onclick=f},250)});$('#bat').onclick=null};
  const colpisci=async n=>{B.nf=.45;AU.fx('colpo');B.hp=Math.max(0,B.hp-n);B.num={v:'-'+n,t:1,s:0};aggB();await attesa(450)},curaB=n=>{cura(n);AU.fx('cura');B.num={v:'+'+n,t:1,s:1};aggB()};
  const atk=n=>Math.round(n*(.82+P.st[1]*.07)*(.9+Math.random()*.2)*(B.deboleP?.6:1));
  if(k=='telefono')await log(N.int,1000),await log('Scegli una mossa. ★ è la speciale: serve grinta piena!',1200);else await log(N.boss?'Il Mostro del Caos Organizzativo occupa tutta la stanza!':N.int,1000);
  let esito=null;
  while(esito===null){
    const m=await mossa(P);B.gr=Math.min(3,B.gr+1);
    if(m.z){if(m.z=='caffe'){S.caffe--;curaB(30);await log('Caffè! Energia +30. Le mani tremano, ma va bene.')}else{S.corn--;curaB(45);await log('Cornetto! Energia +45. Briciole ovunque.')}}
    else if(m.sp){B.gr=0;B.fx={t:1};AU.fx('speciale');flash=.5;await log(`★ ${P.sp[0]}! ${P.sp[1]}`,1100);const base={anna:40,elisa:36,carlos:34}[S.p]||31;await colpisci(atk(base+(S.p=='olesea'?Math.min(12,S.met.length):0)));
      if(['julia','chiara','denisa','alex'].includes(S.p)){const c=S.p=='denisa'?35:22;curaB(c);await log(`E recuperi ${c} di energia!`,500)}
      else if(['benito','elisa','carlos','anna'].includes(S.p)){B.stordito=1;await log('Il nemico resta senza parole: salta un turno!',500)}
      else if(S.p=='gaia'){S.mon+=2;B.deb=2;await log('Incassi 2 monete. Il nemico è svalutato!',500)}
      else if(S.p=='michele'){B.scudo=2;await log('Sei in malattia: i prossimi due attacchi ti mancano!',500)}
      else if(S.p=='marta'){B.deb=4;await log('Bocciato! Il nemico resta debole a lungo.',500)}
      else{B.gr=1;B.deb=2;const q=caso(S.met.filter(x=>PG[x]))||'marta';await log(`Usa il consiglio di ${PG[q].n}. Nemico indebolito!`,500)}}
    else{await log(`${m.m[0]}! ${m.m[2]}`,700);if(m.m[1]=='a')await colpisci(atk(16));if(m.m[1]=='f'){B.deb=2;await colpisci(atk(9));await log('Il nemico è indebolito!',300)}if(m.m[1]=='h'){B.cure--;curaB(26);await log('Energia +26!',300)}}
    if(B.deboleP)B.deboleP--;
    if(B.hp<=0){esito=true;break}
    if(N.boss&&!B.rab&&B.hp<B.max*.5){B.rab=1;AU.fx('ruggito');await log('Il Mostro si infuria: «SERVE UNA RIUNIONE SULLE RIUNIONI!»',900);const a=caso(col),aiuto={alex:'un cornetto quasi intero',denisa:'una porzione di polo',gaia:'un caffè, ma lo rivuole',michele:'una frisella'}[a]||'un caffè al volo';await log(`${PG[a].n} si affaccia alla porta e ti lancia ${aiuto}!`,700);curaB(30);B.gr=3;aggB();await log('Energia +30 e grinta piena! Il reparto è con te.',500)}
    if(B.stordito){B.stordito=0;continue}
    const A=caso(N.atk.filter(z=>z!==B.ua));B.ua=A;await log(`${A[0]}! ${A[2]}`,800);B.px=.4;
    if(B.scudo){B.scudo--;AU.fx('boing');await log('Mancato! Risulti in Salento.',400)}
    else{const d=Math.max(2,Math.round(A[1]*(1.18-P.st[2]*.06)*(B.deb?.6:1)*(B.rab?1.12:1)*(.88+Math.random()*.24)));S.hp=Math.max(0,S.hp-d);B.pf=.4;AU.fx('ahi');B.num={v:'-'+d,t:1,s:1};if(A[3]=='g')B.gr=Math.max(0,B.gr-1);if(A[3]=='w')B.deboleP=1;aggB();await attesa(450)}
    if(B.deb)B.deb--;
    if(S.hp<=0){await log('Energia finita! Crolli su una sedia… per cinque minuti.',1000);S.hp=S.max;S.caffe++;curaB(0);await log('Un collega ti porta un caffè. Energia piena! Si riprova.',900);B.hp=Math.min(B.max,B.hp+Math.round(B.max*.15));aggB()}
  }
  AU.play('festa');AU.fx('su');B.ko=1;await log(N.win,1300);$('#sipario').hidden=false;await attesa(450);$('#bat').hidden=true;document.body.classList.remove('lotta');modo='gioco';B=null;S.hp=Math.max(S.hp,Math.round(S.max*.6));hud();await attesa(150);$('#sipario').hidden=true;AU.play('reparto');salva();occupato=false;return esito}
function aggB(){if(!B)return;barra($('#nh'),B.hp,B.max);barra($('#ph'),S.hp,S.max);$('#pv').textContent=S.hp+'/'+S.max;$('#gr').textContent='★'.repeat(B.gr)+'·'.repeat(3-B.gr);$('#gr').setAttribute('aria-label','Grinta '+B.gr+' su 3');hud()}
function mossa(P){return new Promise(ok=>{const d=$('#mosse');aggB();
  const fine=v=>{d.hidden=true;$('#log').hidden=false;AU.fx('ok');ok(v)};
  const vedi=z=>{d.replaceChildren();const add=(t,s,f,c,off)=>{const b=document.createElement('button');b.className=c||'';b.disabled=!!off;const x=document.createElement('b'),y=document.createElement('small');x.textContent=t;y.textContent=s;b.append(x,y);b.onclick=e=>{e.stopPropagation();f()};d.append(b)};
    if(z){add('Caffè ×'+S.caffe,'Energia +30',()=>fine({z:'caffe'}),'cu',!S.caffe);add('Cornetto ×'+S.corn,'Energia +45',()=>fine({z:'corn'}),'cu',!S.corn);add('Indietro','Torna alle mosse',()=>vedi(0))}
    else{P.mv.forEach(m=>add(m[0],m[1]=='a'?'Attacco':m[1]=='f'?'Indebolisce':`Energia +26 (${B.cure})`,()=>fine({m}),{a:'at',f:'de',h:'cu'}[m[1]],m[1]=='h'&&!B.cure));add('★ '+P.sp[0],B.gr>=3?'Speciale pronta!':`Grinta ${B.gr}/3`,()=>fine({sp:1}),'sp'+(B.gr>=3?' ok':''),B.gr<3);add('Zaino','Caffè e cornetti',()=>vedi(1),'za')}
    d.querySelector('button:not(:disabled)').focus({preventScroll:true})};
  $('#log').hidden=true;d.hidden=false;vedi(0);
  if(VM.veloce)setTimeout(()=>{if(B.gr>=3)fine({sp:1});else if(S.hp<S.max*.35&&S.caffe)fine({z:'caffe'});else fine({m:P.mv[Math.random()<.7?0:1]})},1)})}
// ---------- finale ----------
const chi=id=>id=='P'||id==S.p?G:NPC.find(n=>n.id==id);
let CUT=[],squat=0,mini=null;
function muovi(id,x,y){const o=chi(id);if(!o)return Promise.resolve();const dx=x*T-o.px,dy=y*T-o.py;o.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);
  const arriva=()=>{o.px=x*T;o.py=y*T;o.x=x;o.y=y;o.vai=0};if(VM.veloce){arriva();return Promise.resolve()}
  return new Promise(ok=>{o.vai=1;CUT.push({o,tx:x*T,ty:y*T,ok:()=>{arriva();ok()}})})}
async function recita(passi){occupato=true;document.body.classList.add('scena');
  for(const p of passi){const [c,x,y,z]=p;
    if(c[0]!='@'){await dici([p]);occupato=true;continue}
    if(c=='@scena'){$('#sipario').hidden=false;await attesa(480);popola();occupato=true;mini=null;emo=[];G.tieni=null;G.nascosto=0;for(const k in x){const o=chi(k);if(o){[o.x,o.y,o.dir]=x[k];o.px=o.x*T;o.py=o.y*T}}await attesa(120);$('#sipario').hidden=true;await attesa(300)}
    if(c=='@riga'){const n=NPC.length,x0=G.x-(n>>1);NPC.forEach((q,i)=>{q.x=x0+i+(i>=n>>1?1:0);q.y=x;q.px=q.x*T;q.py=q.y*T;q.dir=y})}
    if(c=='@va')await muovi(x,y,z);if(c=='@parte')muovi(x,y,z);
    if(c=='@emo'){for(const k of x=='*'?NPC.map(n=>n.id):[x])emo.push({id:k=='P'?S.p:k,t:2.2,s:y});AU.fx(y=='♥'?'cura':y=='!'?'boing':'mov');await attesa(900)}
    if(c=='@tieni'){const o=chi(x);if(o)o.tieni=y;if(y)AU.fx('su')}
    if(c=='@via'){if(x=='P')G.nascosto=1;else NPC=NPC.filter(n=>n.id!=x)}
    if(c=='@fx'){AU.fx(x);await attesa(450)}if(c=='@squat'){squat=x;await attesa(x*1000)}if(c=='@flash'){flash=.6;AU.fx('mov');await attesa(450)}
    if(c=='@mostrino'){if(!mini)mini={px:x*T,py:y*T};else if(VM.veloce)mini.px=x*T;else await new Promise(ok=>CUT.push({o:mini,tx:x*T,ty:y*T,ok}))}}}
async function finale(){const c=ruoli(S.p).capo;AU.play('festa');G.dir=0;S.reg=2;
  await dici([['','Posi il Registro Supremo sul leggio. I telefoni tacciono. Le stampanti stampano. Una lacrima scende al monitor 2.'],[c,'Il reparto è salvo! Ottimo lavoro, {P}.'],['norma','Approvato. Timbrato. Archiviato. E… grazie.']]);
  const F=FINALI[S.p];await recita([...F.s,['P',V().fin]]);
  const f=mem.get('vm_finiti','localStorage')||[];if(!f.includes(S.p))f.push(S.p);mem.set('vm_finiti',f,'localStorage');mem.del('vm_save');const tutti=f.length>=IDS.length;
  if(tutti)await recita(SEGRETO.s);
  modo='fine';document.body.classList.remove('scena');$('#hud').hidden=$('#toast').hidden=$('#luogo').hidden=true;const s=S.t|0;$('#fine img').src=RITRATTI[S.p];$('#fine h2').textContent=F.t;$('#nfin').textContent=`Il finale di ${PG[S.p].n}`;$('#fine q').textContent=V().fin;$('#voto').textContent=VOTI.find(v=>s<v[0])[1];
  $('#stat').textContent=`${PG[S.p].n} in ${Math.floor(s/60)} min ${s%60} s. Colleghi incontrati: ${S.met.filter(x=>PG[x]).length} su 11. Battaglie: ${S.lotte}. `+(tutti?'Tutti i 12 finali scoperti, più quello segreto!':`Finali scoperti: ${f.length} su 12. Trovali tutti: c’è un finale segreto.`);
  $('#fine').hidden=false;document.body.dataset.m='fine';$('#ancora').focus();for(let i=0;i<90;i++)part.push({x:Math.random()*VW,y:-Math.random()*VH,vx:0,vy:35+Math.random()*40,t:9,c:caso(['#f8d048','#e86474','#58b8e8','#68d088','#fff']),s:1})}
// ---------- schermate ----------
let scelto=mem.get('vm_pers','localStorage')||'benito';
function titolo(){modo='titolo';S=null;document.body.dataset.m='titolo';for(const k of['#sel','#fine','#hud','#bat','#dlg','#scelte','#zaino'])$(k).hidden=true;$('#tit').hidden=false;$('#cont').hidden=!mem.get('vm_save','localStorage');AU.play('titolo')}
function selezione(){modo='sel';S=null;document.body.dataset.m='sel';$('#tit').hidden=true;$('#fine').hidden=true;$('#hud').hidden=true;$('#sel').hidden=false;AU.play('titolo');const f=mem.get('vm_finiti','localStorage')||[];
  const g=$('#griglia');g.replaceChildren(...IDS.map(id=>{const b=document.createElement('button');b.dataset.id=id;b.setAttribute('aria-label',PG[id].n+', '+PG[id].r);const i=new Image();i.src=RITRATTI[id];i.alt='';const s=document.createElement('span');s.textContent=PG[id].n+(f.includes(id)?' ✓':'');b.append(i,s);b.onclick=()=>{AU.fx('mov');mostra(id)};b.ondblclick=()=>via(id);return b}));mostra(scelto)}
function mostra(id){scelto=id;const p=PG[id];document.querySelectorAll('#griglia button').forEach(b=>{const s=b.dataset.id==id;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s);if(s&&modo=='sel')b.focus({preventScroll:true})});
  $('#sch img').src=RITRATTI[id];$('#sch h2').textContent=p.n;$('#sch h3').textContent=p.r+' · '+p.t;$('#sch q').textContent=p.q;const fatto=(mem.get('vm_finiti','localStorage')||[]).includes(id);$('#fs').textContent=fatto?'✓ Finale: '+FINALI[id].t:'Finale ancora da scoprire';$('#sch .ab b').textContent=p.ab;$('#sch .ab span').textContent=p.abd;
  $('#sch ul').replaceChildren(...['Energia','Grinta','Pazienza'].map((n,i)=>{const l=document.createElement('li');l.textContent=n;const s=document.createElement('i');s.textContent='●'.repeat(p.st[i]);const o=document.createElement('u');o.textContent='●'.repeat(5-p.st[i]);l.append(s,o);return l}));$('#via').textContent='Gioca con '+p.n}
async function via(id){AU.init();AU.fx('su');nuovo(id);CL.scelto(id);avvia();const v=PG[id].v;await dici([['','Casa di Cura Villa Mafalda, Roma. Terapia Intensiva. Ore 7:00.'],['P',v.arr],['','Un telefono squilla. Poi due. Poi tutti. Qualcuno grida dalla postazione infermieri…']]);
  await fase(1,'Il caos');avviso(TELEFONO?'Usa la croce o tocca dove andare. A per parlare.':'Frecce per muoverti, Invio per parlare. O clicca dove andare.')}
function avvia(){modo='gioco';occupato=false;document.body.classList.remove('scena');CUT=[];squat=0;mini=null;G.tieni=null;G.nascosto=0;G.vai=0;cool=radar=invis=0;part=[];emo=[];guida=null;giu.length=0;document.body.dataset.m='gioco';$('#sel').hidden=$('#tit').hidden=$('#fine').hidden=true;$('#hud').hidden=false;G.dir=0;stanza=-1;popola();AU.play('reparto')}
function continua(){S=mem.get('vm_save','localStorage');if(!S)return selezione();AU.init();avvia()}
function zaino(){if(modo!='gioco'||!S)return;const z=$('#zaino');if(!z.hidden){z.hidden=true;occupato=false;return}if(occupato)return;occupato=true;z.hidden=false;const agg=()=>{
  $('#zaino ul').replaceChildren(...missioni().map(([k,t])=>{const l=document.createElement('li');l.textContent=(k?'✓ ':'▶ ')+t;l.className=k?'si':'';return l}));
  $('#zc').textContent=`Bevi caffè (${S.caffe})`;$('#zc').disabled=!S.caffe||S.hp>=S.max;$('#zk').textContent=`Mangia cornetto (${S.corn})`;$('#zk').disabled=!S.corn||S.hp>=S.max;
  $('#ze').textContent=`Energia ${S.hp}/${S.max}. Monete ${S.mon}. Abilità: ${PG[S.p].ab}. ${PG[S.p].abd}`};
  $('#zc').onclick=()=>{S.caffe--;cura(30);AU.fx('cura');agg()};$('#zk').onclick=()=>{S.corn--;cura(45);AU.fx('cura');agg()};agg();$('#zx').focus()}
// ---------- comandi ----------
let colpo=null;const giu=[],TASTI={ArrowDown:0,s:0,S:0,ArrowUp:1,w:1,W:1,ArrowLeft:2,a:2,A:2,ArrowRight:3,d:3,D:3};
const premi=d=>{const i=giu.indexOf(d);if(i>=0)giu.splice(i,1);giu.unshift(d);path=[];pathAct=null;colpo={d,t:.12}},molla=d=>{const i=giu.indexOf(d);if(i>=0)giu.splice(i,1)};
function azione(){if(!$('#dlg').hidden){dlgOk&&dlgOk();return}if(modo=='cucina')return VM.cuoci();interagisci()}
addEventListener('keydown',e=>{AU.init();const k=e.key;
  if(k in TASTI){e.preventDefault();if(modo=='gioco'&&!occupato||modo=='gioco'&&$('#scelte').hidden&&$('#zaino').hidden){if(!e.repeat)premi(TASTI[k]);return}
    const box=modo=='sel'?$('#griglia'):!$('#scelte').hidden?$('#scelte div'):modo=='lotta'?$('#mosse'):!$('#zaino').hidden?$('#zaino'):modo=='titolo'?$('#tit'):modo=='fine'?$('#fine'):null;if(!box||box.hidden)return;
    const b=[...box.querySelectorAll('button')].filter(x=>!x.disabled&&!x.hidden);if(!b.length)return;const cur=b.indexOf(document.activeElement),cols=box.id=='griglia'||box.id=='mosse'?getComputedStyle(box).gridTemplateColumns.split(' ').length:1;const d=TASTI[k];
    let j=cur<0?0:cur+(d==0?cols:d==1?-cols:d==3?1:-1);j=(j+b.length)%b.length;b[j].focus();AU.fx('mov');if(modo=='sel')mostra(b[j].dataset.id);return}
  if(k=='Enter'||k==' '||k=='z'||k=='Z'){if(e.repeat){e.preventDefault();return}const inB=document.activeElement?.tagName=='BUTTON'&&document.activeElement.offsetParent;
    if(!$('#dlg').hidden){e.preventDefault();return azione()}
    if(modo=='sel'){e.preventDefault();return via(scelto)}
    if(modo=='gioco'&&!occupato||modo=='cucina'){e.preventDefault();return azione()}
    if(modo=='lotta'&&$('#mosse').hidden){e.preventDefault();$('#bat').onclick&&$('#bat').onclick();return}
    if(inB&&k!='Enter'&&k!=' '){document.activeElement.click()}}
  if(k=='x'||k=='X')abilita();if(k=='Escape'||k=='m'||k=='M'){if(modo=='sel')titolo();else zaino()}});
addEventListener('keyup',e=>{if(e.key in TASTI)molla(TASTI[e.key])});addEventListener('blur',()=>ferma());
for(const n of['pointerdown','pointerup','touchend','click'])addEventListener(n,()=>AU.init(),true); // Android sblocca l'audio al rilascio, iPhone dopo una chiamata richiede un nuovo tocco

// croce: segue un solo dito, con margine in diagonale e rilascio garantito anche se la croce sparisce sotto il dito
const croce={dito:null,dir:null,fine:-1e9,
 lascia(){if(croce.dir!==null)molla(croce.dir);if(croce.dito!==null)croce.fine=performance.now();croce.dito=croce.dir=null;delete $('#croce').dataset.d},
 segui(e){const r=$('#croce').getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,ax=Math.abs(x),ay=Math.abs(y);let d=null;
  if(Math.max(ax,ay)>=10){const m=croce.dir===null?1:croce.dir>1?1/1.5:1.5;d=ax>ay*m?(x<0?2:3):(y<0?1:0)}
  if(d===croce.dir)return;if(croce.dir!==null)molla(croce.dir);croce.dir=d;if(d===null)delete $('#croce').dataset.d;else{premi(d);$('#croce').dataset.d=d}}};
// ferma tutto: dialoghi, zaino, battaglie, cambio app
function ferma(){giu.length=0;path=[];pathAct=null;colpo=null;if(croce.dito!==null)croce.lascia()}
{const p=$('#croce');p.addEventListener('pointerdown',e=>{e.preventDefault();if(croce.dito!==null&&croce.dito!==e.pointerId)return;try{p.setPointerCapture(e.pointerId)}catch(_){}croce.dito=e.pointerId;croce.segui(e)});
 addEventListener('pointermove',e=>{if(e.pointerId===croce.dito)croce.segui(e)});
 for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===croce.dito)croce.lascia()},true);
 p.addEventListener('lostpointercapture',e=>{if(e.pointerId===croce.dito)croce.lascia()});
 for(const n of['touchend','touchcancel'])addEventListener(n,e=>{if(croce.dito!==null&&e.touches&&![...e.touches].some(t=>p.contains(t.target)))croce.lascia()},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(modo=='gioco'&&!occupato)salva();ferma()}})}
$('#bA').addEventListener('pointerdown',e=>{e.preventDefault();azione()});$('#bX').addEventListener('pointerdown',e=>{e.preventDefault();abilita()});
$('#dlg').onclick=()=>dlgOk&&dlgOk();$('#inizia').onclick=()=>{AU.init();AU.fx('su');selezione()};$('#cont').onclick=continua;$('#via').onclick=()=>via(scelto);$('#ind').onclick=titolo;$('#ancora').onclick=()=>{part=[];selezione()};$('#bz').onclick=zaino;$('#zx').onclick=zaino;$('#zq').onclick=()=>{salva();occupato=false;titolo()};$('#ob').onclick=()=>{if(!occupato){traccia(10);avviso('Segui i puntini sul pavimento')}};
$('#muto').onclick=()=>{AU.init();AU.muta()};$('#muto').textContent=AU.on?'♪ Sì':'♪ No';
function toccaMappa(e){if(modo!='gioco'||occupato)return;const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*VW+cam.x),y=Math.floor((e.clientY-r.top)/r.height*VH+cam.y);let tx=x/T|0,ty=y/T|0;
  if(!npcA(tx,ty)&&npcA(tx,ty+1)&&y%T>6)ty++;vaiA(tx,ty)}
// col dito vale solo un tocco breve e fermo, lontano dai comandi: un pollice fuori mira non deve far partire il personaggio
const vicinoComandi=(x,y)=>[['#croce',56],['#bA',30],['#bX',30]].some(([q,m])=>{const r=$(q).getBoundingClientRect();return r.width&&x>r.left-m&&x<r.right+m&&y>r.top-m&&y<r.bottom+m});
let toc=null;cv.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse')return toccaMappa(e);toc=croce.dito!==null||performance.now()-croce.fine<400||vicinoComandi(e.clientX,e.clientY)?null:{id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()}});
cv.addEventListener('pointerup',e=>{const q=toc;if(!q||q.id!==e.pointerId)return;toc=null;if(croce.dito===null&&performance.now()-q.t<350&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<12)toccaMappa(e)});cv.addEventListener('pointercancel',()=>toc=null);
function vaiA(tx,ty){if(tx<0||ty<0||tx>=W||ty>=H)return false;const act=!!(npcA(tx,ty)||oggA[ty]?.[tx]||itemA(tx,ty)&&solid[ty][tx]||foeA(tx,ty)||chiusa(tx,ty)||chiusa(tx,ty+1));if(!act&&solid[ty][tx])return false;
  if(chiusa(tx,ty+1))ty++;const p=strada(tx,ty);if(!p)return false;path=p;pathAct=act?[tx,ty]:null;if(!p.length)arrivo();tocco={x:tx,y:ty,t:.5};return true}
let tocco=null;function arrivo(){if(!pathAct)return;const [x,y]=pathAct;pathAct=null;const dx=x-G.x,dy=y-G.y,o=oggA[y]?.[x];
  let d;if(o&&!o.desk&&!npcA(x,y)){d=G.y>=o.y+o.h?1:G.y<o.y?0:G.x<o.x?3:2}else d=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);G.dir=d;interagisci()}
// ---------- aggiornamento ----------
const DD=[[0,1],[0,-1],[-1,0],[1,0]];let cam={x:0,y:0};
function passo(o,dt,v){const [x0,y0,x1,y1]=o.mv;o.q=Math.min(1,o.q+dt*v);o.px=(x0+(x1-x0)*o.q)*T;o.py=(y0+(y1-y0)*o.q)*T;if(o.q>=1)o.mv=null}
function agg(dt){tempo+=dt;if(flash>0)flash-=dt;part=part.filter(p=>(p.t-=dt)>0);part.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt});
  if(B){B.t+=dt;for(const k of['nf','pf','px'])if(B[k]>0)B[k]-=dt;if(B.num&&(B.num.t-=dt)<0)B.num=null;if(B.fx&&(B.fx.t-=dt)<0)B.fx=null;if(B.ko)B.ko+=dt}
  if(squat>0)squat-=dt;for(const k of CUT.slice()){const o=k.o,dx=k.tx-o.px,dy=k.ty-o.py,d=Math.hypot(dx,dy),v=95*dt;o.anim=(o.anim||0)+dt*8;if(d<=v){o.px=k.tx;o.py=k.ty;CUT=CUT.filter(q=>q!==k);k.ok()}else{o.px+=dx/d*v;o.py+=dy/d*v}}
  if(occupato||modo!='gioco')ferma();else if(colpo&&!G.mv&&(colpo.t-=dt)<0)colpo=null;
  if(!S||modo!='gioco')return;S.t+=dt;if(cool>0){cool-=dt;$('#bX').style.setProperty('--c',Math.max(0,cool/25*100)+'%')}radar=Math.max(0,radar-dt);invis=Math.max(0,invis-dt);if(guida&&(guida.t-=dt)<0)guida=null;if(tocco&&!path.length&&(tocco.t-=dt)<0)tocco=null;emo=emo.filter(e=>(e.t-=dt)>0);
  if(G.mv){passo(G,dt,6);G.anim+=dt*9;if(!G.mv)arrivata()}
  if(!G.mv&&!occupato){let d=giu[0];if(d===undefined&&colpo)d=colpo.d;colpo=null;if(d===undefined&&path.length){const [x,y]=path[0];d=DD.findIndex(q=>q[0]==x-G.x&&q[1]==y-G.y);if(d<0)path=[];else path.shift()}
    if(d!==undefined&&d>=0){G.dir=d;const x=G.x+DD[d][0],y=G.y+DD[d][1];const f=foeA(x,y);if(f&&!invis){path=[];incontro(f)}else if(libero(x,y)&&!f){G.mv=[G.x,G.y,x,y];G.q=0;G.x=x;G.y=y}else{path=[];pathAct=null;G.anim=0;if(chiusa(x,y)&&giu.length){ferma();porta()}}}else G.anim=0}
  for(const n of NPC){n.t-=dt;if(n.mv){passo(n,dt,2.5);n.anim=(n.anim||0)+dt*6}else if(n.t<0&&!occupato){n.t=1.5+Math.random()*3;if(n.vaga&&Math.random()<.6){const d=Math.random()*4|0,x=n.x+DD[d][0],y=n.y+DD[d][1];n.dir=d;if(Math.abs(x-n.hx)<2&&Math.abs(y-n.hy)<2&&libero(x,y)&&!(x==G.x&&y==G.y)&&!foeA(x,y)){n.mv=[n.x,n.y,x,y];n.q=0;n.x=x;n.y=y}}else n.dir=Math.random()<.55?0:Math.random()*4|0}}
  if(!occupato)for(const f of FOE){f.t-=dt;if(f.mv){passo(f,dt,3)}else if(f.t<0){f.t=.5+Math.random()*.7;const d=Math.random()*4|0,x=f.x+DD[d][0],y=f.y+DD[d][1];if(x==G.x&&y==G.y&&!invis){incontro(f);break}if(Math.abs(x-f.hx)<4&&y>10&&y<19&&libero(x,y)&&!foeA(x,y)&&!(x==G.x&&y==G.y)){f.mv=[f.x,f.y,x,y];f.q=0;f.x=x;f.y=y}}}
}
function arrivata(){const i=itemA(G.x,G.y);if(i){if(!/moneta|caffe|cornetto/.test(i.k))path=[];raccogli(i)}const r=grid[G.y][G.x];if(r!=stanza){stanza=r;const e=$('#luogo');e.textContent=STANZE[r].n;e.hidden=false;e.style.animation='none';e.offsetWidth;e.style.animation='';salva()}
  if(!path.length&&!occupato&&pathAct&&!giu.length)arrivo()}
// ---------- disegno ----------
function ombra(x,y,w=12){cx.fillStyle='#28184044';cx.beginPath();cx.ellipse(x,y,w/2,2.5,0,0,7);cx.fill()}
function omino(id,px,py,dir,an,o={}){const f=an?[1,0,2,0][(an|0)%4]:0;ombra(px+8,py+14);cx.globalAlpha=o.a||1;cx.drawImage(SPR[id][dir][f],Math.round(px)-1,Math.round(py)-10+(o.b||0));cx.globalAlpha=1}
function nuvola(x,y,s){x|=0;y|=0;R(cx,INK,x-1,y-1,14,13);R(cx,'#fff',x,y,12,11);R(cx,INK,x+4,y+11,4,3);R(cx,'#fff',x+5,y+11,2,2);cx.fillStyle=s=='♥'?'#e84060':INK;cx.font='10px Mafalda';cx.textAlign='center';cx.fillText(s,x+6.5,y+9)}
function disegna(){
  cx.setTransform(1,0,0,1,0,0);cx.imageSmoothingEnabled=false;
  if(modo=='lotta'&&B)return disLotta();if(modo=='titolo'||modo=='sel')return disTitolo();
  if(!S)return;const touch=document.body.classList.contains('touch')&&VH>VW?VH*.07:0;
  const cl=(v,m)=>m<=0?m/2:Math.max(-20,Math.min(m+20,v));cam.x=Math.round(cl(G.px+8-VW/2,W*T-VW));cam.y=Math.round(cl(G.py+8-VH/2+touch,H*T-VH+touch*2.4));
  R(cx,'#2c2440',0,0,VW,VH);cx.translate(-cam.x,-cam.y);cx.drawImage(BASE,0,0);
  const cx0=cam.x-48,cx1=cam.x+VW+16,cy0=cam.y-64,cy1=cam.y+VH+32;
  if(S.ph<5)for(let i=0;i<46;i++){const x=((i*37)%46+1),y=11+((i*13)%8);if(solid[y][x])continue;const X=x*T+(i*7)%9,Y=y*T+(i*5)%8+2;R(cx,'#28184033',X+1,Y+1,7,6);R(cx,'#fffdf6',X,Y,7,6);R(cx,'#a8b4cc',X+1,Y+2,5,1);R(cx,'#a8b4cc',X+1,Y+4,3,1)}
  if(S.ph<4){R(cx,INK,5*T,9*T,32,32);R(cx,'#a46a3c',5*T+1,9*T+1,15,31);R(cx,'#a46a3c',6*T,9*T+1,15,31);R(cx,'#c88850',5*T+3,9*T+4,11,11);R(cx,'#c88850',6*T+2,9*T+4,11,11);R(cx,'#c88850',5*T+3,9*T+18,11,11);R(cx,'#c88850',6*T+2,9*T+18,11,11);R(cx,'#f8d048',5*T+13,9*T+16,2,3);R(cx,'#f8d048',6*T+1,9*T+16,2,3);R(cx,'#fff',5*T+5,9*T+6,7,8);R(cx,'#e84c5c',5*T+6,9*T+8,5,1)}
  if(guida)guida.p.forEach(([x,y],i)=>{const k=(tempo*8-i)%6;R(cx,INK,x*T+5,y*T+5,6,6);R(cx,k>-1&&k<1?'#fff':S.p=='chiara'?'#fa5a82':'#ffd840',x*T+6,y*T+6,4,4)});
  if(tocco){cx.strokeStyle='#fff';cx.lineWidth=1;cx.strokeRect(tocco.x*T+1.5,tocco.y*T+1.5,T-3,T-3)}
  const L=[];
  for(const o of OGG)if(!o.wall){const x=o.x*T,y=o.y*T;if(x+o.w*T<cx0||x>cx1||y+o.h*T<cy0||y>cy1)continue;L.push([y+o.h*T-(o.t=='letto'?0:1),()=>{cx.drawImage(o.img,x,y-12);
    if(o.t=='monitor'){for(let i=0;i<10;i++){const p=(i+tempo*12|0)%10;R(cx,'#58f0a0',x+3+i,y-12+[7,7,7,4,9,6,7,7,7,7][p],1,1)}}
    if(o.t=='letto'&&(tempo*1.2+o.x)%4<2){cx.fillStyle='#fff';cx.font='10px Mafalda';cx.textAlign='left';cx.fillText('z',x+24+(tempo*2%2|0),y+2-((tempo*1.2+o.x)%4)*3)}
    if(o===TEL&&S.ph==1&&!S.tel&&tempo%1<.6){const s=Math.sin(tempo*60)>0?1:0;cx.fillStyle='#e84050';cx.font='10px Mafalda';cx.textAlign='center';cx.fillText('DRIN!',x+8+s,y-14)}
    if(o===PC&&!S.pc){R(cx,'#2038a0',x+3,y-11,10,7);R(cx,tempo%1<.5?'#fff':'#e84c5c',x+7,y-10,2,3);R(cx,'#fff',x+7,y-6,2,1)}
    if(o===LEG&&S.ph==5&&S.reg>1)cx.drawImage(ICO.registro,x+1,y-15)}])}
  for(const i of ITEM){const b=i.a?0:Math.sin(tempo*4+i.x)*1.5|0,hot=radar>0&&(S.p!='alex'||!/moneta|registro/.test(i.k));L.push([i.y*T+(i.a?17:10),()=>{if(!i.a)ombra(i.x*T+8,i.y*T+13,8);cx.drawImage(ICO[i.k],i.x*T+1,i.y*T-i.a+b);if((tempo*2+i.x)%3<.3)R(cx,'#fff',i.x*T+11,i.y*T-i.a+1,2,2);if(hot||i.k=='registro'){cx.strokeStyle=tempo%.4<.2?'#ffe040':'#fff';cx.lineWidth=1;cx.strokeRect(i.x*T-.5,i.y*T-i.a-1.5,17,17)}}])}
  for(const n of NPC){const fug=n.id==ruoli(S.p).fug&&S.m3<2;L.push([n.py+T-2,()=>{omino(n.id,n.px,n.py,n.dir,n.mv||n.vai?n.anim:0,{b:squat>0?Math.abs(Math.sin(tempo*5))*5|0:0});if(n.tieni)cx.drawImage(ICO[n.tieni],n.px+1|0,n.py-25|0);if(n.parla&&tempo%.3<.15)R(cx,'#fff',n.px+13,n.py-8,2,2);
    if(fug){R(cx,INK,n.px-5,n.py+5,9,9);R(cx,'#c87838',n.px-4,n.py+6,7,7);R(cx,'#f0b868',n.px-4,n.py+8,7,1);R(cx,INK,n.px-2,n.py+3,3,2)}
    const e=emo.find(q=>q.id==n.id);if(e)nuvola(n.px+2,n.py-24,e.s)}])}
  for(const f of FOE)L.push([f.py+T-2,()=>{const b=f.mv?Math.sin(tempo*20)|0:0;ombra(f.px+8,f.py+14,15);const X=f.px|0,Y=(f.py-7|0)+b;if(f.k=='carrello'){R(cx,INK,X,Y,16,20);R(cx,'#c8d4ec',X+1,Y+1,14,16);R(cx,'#e86474',X+3,Y+8,10,3);R(cx,'#58b8e8',X+3,Y+12,10,3);R(cx,'#fff',X+3,Y+2,4,4);R(cx,'#fff',X+9,Y+2,4,4);R(cx,INK,X+4,Y+3,2,3);R(cx,INK,X+10,Y+3,2,3)}else{R(cx,INK,X,Y+3,17,17);R(cx,'#f4f0e4',X+1,Y+4,15,14);R(cx,'#fff',X+4,Y-2,9,6);R(cx,'#e84c5c',X+3,Y+7,3,3);R(cx,'#e84c5c',X+10,Y+7,3,3);R(cx,INK,X+3,Y+13,11,3);R(cx,'#fff',X+5,Y+14,7,3+(tempo*3%3|0))}if(f.t>2)nuvola(X+2,Y-15,'…')}]);
  L.push([G.py+T-1.5,()=>{if(G.nascosto)return;omino(S.p,G.px,G.py,G.dir,G.vai||G.mv||giu.length&&!occupato?G.anim+1:0,{a:invis?.5:1,b:squat>0?Math.abs(Math.sin(tempo*5))*5|0:0});if(G.tieni)cx.drawImage(ICO[G.tieni],G.px+1|0,G.py-25|0);const e=emo.find(q=>q.id==S.p);if(e)nuvola(G.px+2,G.py-24,e.s)}]);
  if(mini)L.push([mini.py+T,()=>{ombra(mini.px+8,mini.py+15,30);cx.save();cx.translate(mini.px-10|0,mini.py-20+(Math.sin(tempo*8)*1.5|0));cx.scale(.36,.36);disMostro(cx,0,0,tempo,0);cx.restore();R(cx,'#e84050',mini.px+7,mini.py+5,3,2);R(cx,'#e84050',mini.px+7,mini.py+7,3,6)}]);
  L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
  // targhe
  cx.font='10px Mafalda';cx.textAlign='center';for(const s of STANZE)if(s.d){const y=s.y0<10?11*T+3:19*T-10,n=s.n.replace(' farmaci e materiali','').replace(' del caposala',''),w=cx.measureText(n).width+8|0,x=(s.d+1)*T-w/2|0,yy=s.y0<10?9*T-6:19*T-7;if(Math.abs(G.px-s.d*T)<130){R(cx,INK,x-1,yy-1,w+2,13);R(cx,'#fff8dc',x,yy,w,11);cx.fillStyle=INK;cx.fillText(n,x+w/2,yy+9)}}
  // frecce obiettivo
  if(!occupato||!$('#fase').hidden){const m=mete().filter(Boolean),k=Math.sin(tempo*6)*2.5|0,near=metaVicina();for(const q of m){const x=q.x*T+8,y=q.y*T-(q.y==10&&q.x==5?10:15)+k;freccia(x+(q.y==10&&q.x==5?8:0),y,0)}
    if(near){const x=near.x*T+8-cam.x,y=near.y*T+8-cam.y,mg=26,top=66*(VH/innerHeight);if(x<6||x>VW-6||y<top||y>VH-6){const X=Math.max(mg,Math.min(VW-mg,x)),Y=Math.max(top+14,Math.min(VH-mg-(document.body.classList.contains('touch')?VH*.2:0),y)),a=Math.atan2(y-Y,x-X);freccia(X+cam.x+Math.cos(a)*k,Y+cam.y+Math.sin(a)*k,a-Math.PI/2)}}}
  for(const p of part)if(!p.s)R(cx,p.c,p.x|0,p.y|0,2,2);cx.setTransform(1,0,0,1,0,0);
  for(const p of part)if(p.s)R(cx,p.c,p.x+Math.sin(p.t*4)*5|0,p.y|0,3,4);
  if(flash>0){cx.fillStyle=`rgba(255,255,255,${Math.min(.75,flash*1.6)})`;cx.fillRect(0,0,VW,VH)}
}
function freccia(x,y,a){cx.save();cx.translate(Math.round(x),Math.round(y));cx.rotate(a);for(const [c,o] of[[INK,1],['#ffd830',0]]){cx.fillStyle=c;for(let i=0;i<6+o;i++)cx.fillRect(-6-o+i,-7+i-o,12+2*o-2*i,1+o);cx.fillRect(-2-o,-12-o,4+2*o,6+o)}cx.restore()}
function disLotta(){const N=NEMICI[B.k],t=B.t,area=Math.max(110,VH-($('#sotto').offsetHeight+6)*VH/innerHeight);const c=N.boss?['#5c2c5c','#8c3c64','#c85c64','#f09c68']:['#58b8d8','#88d4dc','#b8ecd8','#f8f4d0'];
  R(cx,c[0],0,0,VW,VH);for(let i=0;i<4;i++)R(cx,c[i],0,area*i*.16|0,VW,VH);for(let i=0;i<14;i++){const y=(i*29+t*18)%(area*.62);R(cx,'#ffffff22',((i*61)%VW),y,24,2)}
  const fy=area*.64|0;R(cx,N.boss?'#7c4458':'#8cc8a8',0,fy,VW,VH);for(let i=0;i<6;i++)R(cx,N.boss?'#8c5064':'#9cd8b4',0,fy+4+i*i*4,VW,2+i);
  const big=!!N.boss,ex=VW*(VW>VH*1.2?.68:.64)|0,gy=big?Math.max(118,area*.74)|0:Math.max(100,area*.66)|0,k=big?1:1,el=(x,y,w,h)=>{for(const [d,q] of[[0,INK],[-1,N.boss?'#b06878':'#d4f0c0'],[-3,N.boss?'#c88088':'#ecfcd8']]){cx.fillStyle=q;cx.beginPath();cx.ellipse(x,y,w+d,h+d*.6,0,0,7);cx.fill()}};
  el(ex,gy-4,big?66:44,big?14:10);const sx=B.nf>0?Math.sin(t*70)*4|0:0,ko=B.ko?Math.min(1,(B.ko-1)/1):0;
  if(!(B.nf>0&&t%.12<.05)&&ko<1){cx.save();cx.globalAlpha=1-ko;if(big)disMostro(cx,ex-52+sx+(B.px>0?-8:0),gy-100+ko*40,t,B.rab);else({telefono:disTelefono,carrello:disCarrello,stampante:disStampante})[B.k](cx,ex-28+sx+(B.px>0?-8:0),gy-56+ko*30-(Math.sin(t*3)*2|0),t);cx.restore()}
  if(B.ko)for(let i=0;i<20;i++){const a=i*.7,d=(B.ko-1)*60;R(cx,i%2?'#fff':'#ffe060',ex+Math.cos(a)*d*(1+i%3*.4)|0,gy-40+Math.sin(a)*d|0,5,6)}
  const px=VW*(VW>VH*1.2?.24:.2)|0,pw=RIT[S.p],shx=B.pf>0?Math.sin(t*60)*3|0:0;el(px+4,area-3,44,9);if(!(B.pf>0&&t%.12<.05)){if(B.scudo)cx.globalAlpha=.5;cx.save();cx.beginPath();cx.rect(0,0,VW,area);cx.clip();cx.drawImage(pw,Math.max(-6,px-32)+shx,area-62+(Math.sin(t*2.4)>0?1:0));cx.restore();cx.globalAlpha=1}
  if(B.fx)for(let i=0;i<24;i++){const p=((1-B.fx.t)*1.6+i*.04)%1;R(cx,['#ffe060','#fff','#7cf0d0'][i%3],px+(ex-px)*p+Math.sin(i*3)*14|0,area-40+(gy-40-area+40)*p+Math.cos(i*5)*14|0,4,4)}
  if(B.num){cx.font='20px Mafalda';cx.textAlign='center';const x=B.num.s?px+16:ex,y=(B.num.s?area-60:gy-(big?96:64))-(1-B.num.t)*12|0;cx.fillStyle=INK;for(const [a,b] of[[-1,0],[1,0],[0,-1],[0,1],[1,1]])cx.fillText(B.num.v,x+a,y+b);cx.fillStyle=B.num.v[0]=='+'?'#70f090':'#ffe060';cx.fillText(B.num.v,x,y)}
  if(flash>0){cx.fillStyle=`rgba(255,255,255,${Math.min(.75,flash*1.6)})`;cx.fillRect(0,0,VW,VH)}}
function disTitolo(){const t=tempo,g=cx;const C=['#3858b0','#5884d0','#80b4e8','#b4dcf0','#fce4c0'];C.forEach((c,i)=>R(g,c,0,VH*i*.15|0,VW,VH));
  const nu=(x,y,w)=>{R(g,'#fff',x,y,w,6);R(g,'#fff',x+5,y-4,w*.5|0,5);R(g,'#dcecf8',x,y+5,w,2)};for(let i=0;i<4;i++)nu(((i*97+t*(5+i*2))%(VW+70)-60)|0,VH*(.1+i*.1)|0,34+i*7);
  const by=VH-46,bw=Math.min(VW-12,252),bx=(VW-bw)/2|0,bh=Math.min(104,VH*.42)|0,y0=by-bh;
  // pini romani
  for(const x of[bx-14,bx+bw-14,bx-60,bx+bw+36]){R(g,'#6c4430',x+13,by-58,4,58);R(g,'#24604c',x-6,by-74,42,12);R(g,'#348464',x-2,by-80,34,10);R(g,'#58a878',x+3,by-81,18,3)}
  R(g,INK,bx-1,y0-1,bw+2,bh+1);R(g,'#f8d8a8',bx,y0,bw,bh);R(g,'#e8b880',bx+bw-10,y0,10,bh);R(g,'#c86848',bx-5,y0-6,bw+10,8);R(g,'#e88c64',bx-5,y0-6,bw+10,3);
  const nf=Math.floor((bw-24)/26),wx=bx+((bw-nf*26+8)/2|0);for(let r=0;r<2;r++)for(let i=0;i<nf;i++){const x=wx+i*26,y=y0+12+r*30;if(y+18>by-24&&Math.abs(x+8-VW/2)<34)continue;R(g,'#fff4dc',x-1,y-1,18,21);R(g,(i*7+r*3+(t|0))%5?'#588cc8':'#ffe890',x+1,y+1,14,16);R(g,'#a8d0f0',x+1,y+1,14,4);R(g,'#fff4dc',x+7,y+1,2,16);R(g,'#48986c',x-3,y+1,3,16);R(g,'#48986c',x+16,y+1,3,16)}
  const ex=VW/2|0;R(g,INK,ex-27,by-36,54,36);R(g,'#48b0a8',ex-26,by-35,52,8);R(g,'#7cd4c8',ex-26,by-35,52,2);R(g,'#a8d8f0',ex-22,by-26,20,26);R(g,'#a8d8f0',ex+2,by-26,20,26);R(g,'#e0f4ff',ex-20,by-26,4,26);R(g,'#e0f4ff',ex+4,by-26,4,26);R(g,'#fff',ex-6,by-35,12,8);R(g,'#e84050',ex-2,by-34,4,6);R(g,'#e84050',ex-3,by-32,6,2);
  R(g,'#68b878',0,by,VW,46);R(g,'#8cd48c',0,by,VW,3);R(g,'#d8ccb0',0,by+14,VW,24);R(g,'#f0e8d0',0,by+14,VW,2);R(g,'#b8a888',0,by+37,VW,2);
  const sp=30,tot=Math.max(VW+40,IDS.length*sp+20);IDS.forEach((id,i)=>{const x=((t*22+i*sp)%tot)-20;omino(id,x,by+17,3,t*7+i,{})})}
let prec=0;function giro(ts){const dt=Math.min(.05,(ts-prec)/1000||0);prec=ts;try{agg(dt);disegna()}catch(e){console.error(e)}requestAnimationFrame(giro)}
if(TELEFONO)document.body.classList.add('touch');addEventListener('touchstart',()=>document.body.classList.add('touch'),{once:true,passive:true});
Object.defineProperties(VM,Object.getOwnPropertyDescriptors({AU,croce,giu,recita,avvia,nuovo,muove:()=>path.length>0,get S(){return S},get G(){return G},get modo(){return modo},get occ(){return occupato},get NPC(){return NPC},get FOE(){return FOE},get B(){return B},mete,vaiA,strada,via,selezione,titolo,lotta,parla,effetto,agg,popola,fase,finale,set S(v){S=v}}));
(document.fonts?document.fonts.load('20px Mafalda'):Promise.resolve()).finally(()=>{titolo();requestAnimationFrame(giro)});
