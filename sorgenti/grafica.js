// ---------- GRAFICA: tutto disegnato in codice, nessuna immagine esterna ----------
const T=16, INK='#281c38';
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return [c,g]};
const R=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function outline(c){ // contorno scuro automatico attorno alla sagoma
  const [o,g]=mk(c.width,c.height);const d=c.getContext('2d').getImageData(0,0,c.width,c.height),w=c.width,h=c.height;
  R(g,INK,0,0,0,0);const a=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d.data[(y*w+x)*4+3]>0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))R(g,INK,x,y);
  g.drawImage(c,0,0);return o;
}
const SKIN=[['#fad4b0','#e4ac88'],['#f0be92','#d4966c'],['#ffe4d0','#f0c0aa']];
// sprite 18x26, direzioni: 0 giù, 1 su, 2 sinistra, 3 destra; 3 fotogrammi
function sprite(L){
  const [s1,s2]=SKIN[L.sk],[h0,h1,h2]=L.h,[t1,t2,t3]=L.top,st=L.st;
  const long=st=='lunghi',big=st=='ricciolona',bob=st=='caschetto',coda=st=='coda',short=!long&&!big&&!bob&&!coda;
  const draw=(dir,f)=>{
    const [c,g]=mk(18,26),p=(col,x,y,w,h)=>R(g,col,x+1,y+1+(y<18&&f?1:0),w,h);
    const side=dir==2,up=dir==1;
    // capelli dietro
    if(!up){ if(long)side?p(h0,8,5,5,12):p(h0,2,5,12,12); if(big){side?p(h0,6,3,8,13):p(h0,1,4,14,13)} if(bob)side?p(h0,7,5,6,8):p(h0,2,5,12,8); }
    // gambe
    const lg=(x,k)=>{const u=f&&k==(f-1);p(L.leg,x,18,3,u?3:4);p(L.leg2,x+2,18,1,u?3:4);p('#f4f4fa',x,u?21:22,3,1);if(!u)p('#b4bcd0',x,22,3,1)};
    if(side){lg(f==1?5:6,0);lg(f==2?9:7,1)}else{lg(5,0);lg(8,1)}
    // busto
    if(side){p(t1,5,13,6,5);p(t2,9,13,2,5);const ax=f==1?5:f==2?9:7;p(t2,ax,14,2,4);p(s1,ax,17,2,1)}
    else{p(t1,4,13,8,5);p(t2,10,13,2,5);p(t1,3,13,1,f==1?3:4);p(t2,12,13,1,f==2?3:4);p(s1,3,f==1?16:17,1,1);p(s2,12,f==2?16:17,1,1);
      if(!up){p(s2,7,13,2,1);p(t3,6,13,1,1);p(t3,9,13,1,1);p(t3,7,14,2,1);if(L.suit){p('#fff',6,13,4,5);p(s2,7,13,2,1);p(t3,6,14,1,2);p(t3,9,14,1,2)}else if(L.heart)p('#fa5a82',9,15,2,2)}
      p(t2,4,17,8,1)}
    // testa
    if(up){
      if(st=='rasati'){p(s1,4,4,8,9);p(h1,3,2,10,8);p(h0,3,8,10,2);p(s1,2,7,1,3);p(s2,13,7,1,3)}
      else{p(s2,5,11,6,2);p(h1,3,2,10,short?9:11);p(h0,3,short?9:11,10,2);p(h2,5,3,4,1);
        if(long){p(h1,2,5,12,12);p(h0,2,15,12,2);p(h0,6,6,1,9);p(h0,10,6,1,9)}
        if(big){p(h1,1,3,14,14);for(let i=0;i<16;i++)p(i%2?h0:h2,2+(i*5)%12,3+(i*3)%13,2,1)}
        if(bob){p(h1,2,5,12,8);p(h0,2,12,12,1)} if(coda){p(h1,2,9,3,8);p(h2,2,13,3,4)}
        if(st=='ricci')for(let i=0;i<10;i++)p(i%2?h0:h2,3+(i*7)%9,2+(i*3)%7,2,1)}
    }else if(side){
      p(s1,3,4,8,9);p(s1,2,9,1,1);p(s2,8,5,3,8);p(s2,4,12,6,1);
      p('#fff',4,7,2,3);p(INK,4,7,1,3);if(L.beard){p(h0,3,10+(L.beard<2),6,L.beard<2?2:3);p('#c07060',4,11,2,1)}else p('#c05858',4,11,1,1);
      if(L.glass){const k=L.glass==2?'#8a2c44':'#181420';p(k,3,6,4,1);p(k,3,10,4,1);p(k,6,6,1,5);p(k,7,7,3,1)}
      if(st=='rasati'){p(h1,3,2,9,3);p(h1,8,4,4,5);p(s1,8,7,2,3);p(h0,11,4,1,5)}
      else{p(h1,3,2,9,4);p(h2,5,2,3,1);p(h1,8,5,4,short?5:8);p(h0,11,4,1,short?6:9);if(short)p(s1,8,7,2,3);
        if(long){p(h1,8,5,5,12);p(h0,12,5,1,12);p(h2,9,12,1,4)} if(bob){p(h1,8,5,5,8);p(h0,8,12,5,1)}
        if(big){p(h1,7,2,7,14);p(h1,2,1,9,4);for(let i=0;i<14;i++)p(i%2?h0:h2,7+(i*5)%6,2+(i*3)%13,2,1);p(h2,3,2,2,1)}
        if(coda){p('#fa5a82',10,9,2,1);p(h1,10,10,3,3);p(h2,10,12,3,5)}
        if(st=='ricci'){p(h1,2,1,11,3);for(let i=0;i<8;i++)p(i%2?h0:h2,3+(i*7)%8,1+(i*3)%5,2,1)}}
    }else{
      const w=L.wide?1:0;p(s1,4-w,4,8+2*w,9);p(s2,11+w,5,1,7);p(s2,5,12,6,1);
      if(short){p(s1,2,8,1,2);p(s2,13,8,1,2)}
      for(const x of[5,9]){p('#fff',x,7,2,3);p(INK,x+(x==5?1:0),7,1,3)}
      if(L.beard){p(h0,4,10,8,3);p(s1,6,10,4,1);if(L.beard<2){p(s2,4,10,1,2);p(s2,11,10,1,2)}p('#c07060',7,11,2,1)}else{p('#c05858',7,11,2,1);if(!short){p('#f6a898',4,10,1,1);p('#f6a898',11,10,1,1)}}
      if(L.glass){const k=L.glass==2?'#8a2c44':'#181420';for(const x of[4,8]){p(k,x,6,4,1);p(k,x,10,4,1);p(k,x,6,1,5);p(k,x+3,6,1,5)}}
      if(st=='rasati'){p(h1,4-w,2,8+2*w,2);p(h1,3-w,3,1+w,5);p(h1,12,3,1+w,5);p(h2,5,2,4,1)}
      else if(st=='corti'){p(h1,3,2,10,3);p(h1,3,4,1,4);p(h0,12,4,1,4);p(h2,5,2,5,1);p(h1,4,5,4,1)}
      else if(st=='ricci'){p(h1,3,1,10,4);p(h1,2,3,2,4);p(h0,12,3,2,4);for(let i=0;i<9;i++)p(i%2?h0:h2,3+(i*7)%9,1+(i*3)%4,2,1)}
      else if(big){p(h1,2,1,12,4);p(h1,1,4,3,12);p(h1,12,4,3,12);p(h1,4,5,3,1);for(let i=0;i<20;i++){const x=(i%2?1:12)+(i*5)%2;p(i%3?h0:h2,x,3+(i*7)%13,2,1)}p(h2,4,2,3,1);p(h0,8,3,3,1)}
      else{p(h1,3,2,10,3);p(h2,5,3,3,1);p(h1,3,4,2,3);p(h1,11,4,2,3);p(h1,5,5,1,1);p(h1,10,5,1,1);
        if(long){p(h1,2,5,2,12);p(h1,12,5,2,12);p(h0,13,7,1,10);p(h2,2,12,1,4)}
        if(bob){p(h1,2,5,2,8);p(h1,12,5,2,8);p(h0,2,12,2,1);p(h0,12,12,2,1)}
        if(coda){p(h1,2,6,2,4);p('#fa5a82',2,10,2,1);p(h2,2,11,2,6);p(h1,2,11,1,3)}}
    }
    return outline(c);
  };
  const out=[0,1,2].map(d=>[0,1,2].map(f=>draw(d,f)));
  out[3]=out[2].map(s=>{const [c,g]=mk(18,26);g.translate(18,0);g.scale(-1,1);g.drawImage(s,0,0);return c});
  return out;
}
// ---------- mappa ----------
const W=48,H=30;
const STANZE=[
 {n:'Ufficio del caposala',x0:1,x1:10,y0:2,y1:8,d:5,f:['#d8a468','#cc9458','#b88048'],k:'wood'},
 {n:'Sala medici',x0:12,x1:22,y0:2,y1:8,d:17,f:['#a8c8e8','#9cbce0','#88a8d0']},
 {n:'Camera 1',x0:24,x1:34,y0:2,y1:8,d:29,f:['#c4ecdc','#b4e2d0','#9cd0bc']},
 {n:'Camera 2',x0:36,x1:46,y0:2,y1:8,d:41,f:['#c4ecdc','#b4e2d0','#9cd0bc']},
 {n:'Spogliatoio',x0:1,x1:9,y0:21,y1:28,d:5,f:['#f0c0b0','#e8b0a0','#d89888']},
 {n:'Cucinetta',x0:11,x1:21,y0:21,y1:28,d:15,f:['#fff0c8','#f4c86c','#e0b050'],k:'chess'},
 {n:'Deposito farmaci e materiali',x0:23,x1:32,y0:21,y1:28,d:27,f:['#ccd0e4','#c0c4dc','#a8acc8']},
 {n:'Camera 3',x0:34,x1:46,y0:21,y1:28,d:40,f:['#c4ecdc','#b4e2d0','#9cd0bc']},
 {n:'Corridoio principale',x0:1,x1:46,y0:11,y1:18,f:['#f4f0e4','#ece6d6','#d8d0bc']}];
const grid=[...Array(H)].map(()=>Array(W).fill(-1)); // -1 muro, altrimenti indice stanza
STANZE.forEach((s,i)=>{for(let y=s.y0;y<=s.y1;y++)for(let x=s.x0;x<=s.x1;x++)grid[y][x]=i;
  if(s.d){for(const y of s.y0<10?[9,10]:[19,20])for(const x of[s.d,s.d+1])grid[y][x]=8}});
// oggetti: tipo, x, y, larghezza, altezza (in caselle), extra in alto (px)
const OGG=[];const ob=(t,x,y,w=1,h=1,o={})=>{const q={t,x,y,w,h,...o};OGG.push(q);return q};
ob('libreria',1,2,2);ob('libreria',9,2,2);ob('scrivania',4,4,3);ob('manubri',9,7,2);ob('pianta',1,8);ob('sedie',2,6,1);
ob('divano',12,2,3);ob('tavolo',14,6,3);ob('lavagna',19,1,3,1,{wall:1});ob('libreria',21,2,2);ob('pianta',12,8);ob('comodino',20,6);ob('caffettiera',19,2);
for(const [a,m,b,n] of[[24,26,33,32],[36,38,45,44]]){ob('letto',a,2,2,3);ob('monitor',m,2);ob('letto',b,2,2,3);ob('monitor',n,2);ob('finestra',a+4,1,3,1,{wall:1})}
ob('pianta',24,8);ob('pianta',46,8);ob('sedie',34,7);
ob('finestra',5,1,2,1,{wall:1});ob('finestra',15,1,3,1,{wall:1});
ob('ascensore',1,10,2,1,{wall:1});ob('uscita',45,10,2,1,{wall:1});ob('distributore',9,11);ob('pianta',12,11);ob('pianta',36,11);ob('sedie',32,11,3);ob('sedie',11,18,3);ob('pianta',22,18);ob('sedie',35,18,3);ob('pianta',44,18);
for(let x=19;x<=28;x++){ob('banco',x,13,1,1,{desk:1,e:x==19?'l':x==28?'r':''});if(x!=23&&x!=24)ob('banco',x,16,1,1,{desk:1,e:x==19?'l':x==28?'r':x==22?'r':x==25?'l':''})}
for(const y of[14,15]){ob('bancov',19,y,1,1,{desk:1});ob('bancov',28,y,1,1,{desk:1})}
const TEL=ob('telefono',21,13,1,1,{on:1,desk:1}),PC=ob('pc',24,13,1,1,{on:1,desk:1}),LEG=ob('leggio',27,13,1,1,{on:1,desk:1});ob('pc',21,16,1,1,{on:1,deco:1,desk:1});
ob('armadietti',1,21,3);ob('armadietti',8,21,2);ob('panca',2,25,3);const PACCHI=ob('pacchi',8,25,2);ob('pianta',9,28);
ob('frigo',11,21);ob('lavello',12,21,2);ob('fornelli',18,21);ob('credenza',19,21,3);ob('tavolo',13,25,3);ob('pianta',21,28);
ob('scaffale',23,21,3);ob('scaffale',30,21,3);ob('scaffale',24,24,3);ob('scaffale',29,24,3);ob('scatole',23,28,2);ob('scatole',31,28,2);
ob('letto',34,21,2,3);ob('monitor',36,21);ob('letto',45,21,2,3);ob('monitor',44,21);ob('comodino',46,26);ob('sedie',34,27,2);ob('pianta',38,28);
const solid=[...Array(H)].map((_,y)=>[...Array(W)].map((_,x)=>grid[y][x]<0));
const oggA=[...Array(H)].map(()=>Array(W).fill(null));
for(const o of OGG)for(let y=o.y;y<o.y+o.h;y++)for(let x=o.x;x<o.x+o.w;x++){if(!o.deco)oggA[y][x]=o;solid[y][x]=true}
const isWall=(x,y)=>x<0||y<0||x>=W||y>=H||grid[y][x]<0;
function mappaBase(){
  const [c,g]=mk(W*T,H*T),r=rnd(77);R(g,'#2c2440',0,0,W*T,H*T);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const X=x*T,Y=y*T,k=grid[y][x];
    if(k>=0){const s=STANZE[k],[a,b,l]=s.f;
      if(s.k=='wood'){R(g,(y&1)?a:b,X,Y,T,T);R(g,l,X,Y+7,T,1);R(g,l,X,Y+15,T,1);R(g,l,X+(y&1?4:11),Y,1,7);R(g,l,X+(y&1?12:3),Y+8,1,7)}
      else if(s.k=='chess'){R(g,a,X,Y,T,T);R(g,b,X,Y,8,8);R(g,b,X+8,Y+8,8,8);R(g,l,X,Y+7,8,1);R(g,l,X+8,Y+15,8,1)}
      else{R(g,(x+y)&1?a:b,X,Y,T,T);R(g,l,X,Y+15,T,1);R(g,l,X+15,Y,1,T);R(g,'#ffffff66',X+1,Y+1,5,1);if(r()<.18)R(g,l,X+3+(r()*8|0),Y+4+(r()*8|0),2,1)}
      if(k==8&&(y==12||y==17)){R(g,'#3aa89c',X,Y+6,T,3);R(g,'#7ad4c4',X,Y+6,T,1)}
      if(isWall(x,y-1)){R(g,'#28184038',X,Y,T,5)} if(isWall(x-1,y))R(g,'#28184024',X,Y,3,T);
    }else{
      const below=y+1<H&&grid[y+1][x]>=0;
      if(below){ // faccia del muro
        const top=y<5||y==10?['#fdf6e6','#e8dcc4']:['#fdf6e6','#e8dcc4'];
        R(g,top[0],X,Y,T,T);R(g,top[1],X,Y,T,2);R(g,'#48b0a8',X,Y+9,T,7);R(g,'#7cd4c8',X,Y+9,T,1);R(g,'#2c8484',X,Y+15,T,1);R(g,'#3c9c98',X+15,Y+10,1,5);
      }else{R(g,'#4c4068',X,Y,T,T);R(g,'#5c5080',X,Y,T,1);
        const n=(a,b)=>grid[y+b]?.[x+a]>=0;if(n(-1,0))R(g,'#8478ac',X,Y,2,T);if(n(1,0))R(g,'#8478ac',X+14,Y,2,T);if(n(0,-1))R(g,'#8478ac',X,Y,T,2)}
      if(below)R(g,'#8478ac',X,Y-3,T,3);
    }}
  // tappeti
  const rug=(x,y,w,h,a,b)=>{x*=T;y*=T;w*=T;h*=T;R(g,INK,x+2,y+2,w-4,h-4);R(g,a,x+3,y+3,w-6,h-6);R(g,b,x+6,y+6,w-12,1);R(g,b,x+6,y+h-7,w-12,1);R(g,b,x+6,y+6,1,h-12);R(g,b,x+w-7,y+6,1,h-12)};
  rug(3,5,5,3,'#a83848','#f0b858');rug(13,5,5,3,'#3c68b0','#a8d0f4');rug(12,24,5,3,'#48a070','#d4f0b0');
  // zerbini e targhe
  STANZE.forEach(s=>{if(!s.d)return;const y=s.y0<10?10:19;R(g,'#b8a888',s.d*T,y*T+4,2*T,9);R(g,'#d4c4a0',s.d*T+1,y*T+5,2*T-2,7)});
  return c;
}
const DIS={ // ogni funzione disegna l'oggetto; e = pixel sporgenti in alto
 libreria(g,w){R(g,'#7c4a2c',0,0,w,30);R(g,'#a46a3c',1,0,w-2,3);const r=rnd(w+5);for(const y of[5,14,23]){R(g,'#4c2c20',2,y,w-4,7);let x=3;while(x<w-5){const k=2+(r()*2|0);R(g,['#d84848','#48a0d8','#f0c048','#58b068','#a868c8','#f0ece0'][r()*6|0],x,y+1+(r()*2|0),k,6);x+=k+(r()<.2?2:0)}}},
 scrivania(g,w){R(g,'#a8683c',0,8,w,10);R(g,'#c88850',1,8,w-2,7);R(g,'#7c4a2c',0,18,w,10);R(g,'#94582f',2,19,12,8);R(g,'#94582f',w-14,19,12,8);R(g,'#e0b050',7,22,3,1);R(g,'#e0b050',w-9,22,3,1);R(g,'#fff',5,9,8,5);R(g,'#c8d0e0',6,11,6,1);R(g,'#fff',w-15,10,8,4);R(g,'#e84c5c',w-5,7,3,5);R(g,'#f8e070',20,9,5,4)},
 manubri(g,w){R(g,'#585070',0,18,w,9);R(g,'#7c7498',0,18,w,2);for(const x of[2,17]){R(g,'#302840',x,10,4,8);R(g,'#302840',x+8,10,4,8);R(g,'#c0c0d0',x+4,13,4,2);R(g,'#584c70',x,10,1,8);R(g,'#584c70',x+8,10,1,8)}},
 pianta(g){for(const [x,y,c] of[[2,6,'#2c8454'],[8,4,'#3ca468'],[5,1,'#58c480'],[1,11,'#3ca468'],[10,10,'#2c8454'],[5,8,'#7cdc98']])R(g,c,x,y,5,6);R(g,'#c86444',4,18,8,9);R(g,'#e88860',3,17,10,3);R(g,'#9c4834',10,20,2,7)},
 sedie(g,w){for(let x=0;x<w;x+=16){R(g,'#2c70b4',x+2,8,12,9);R(g,'#5ca4e4',x+3,9,10,6);R(g,'#3c84cc',x+2,18,12,4);R(g,'#8890a8',x+3,22,2,5);R(g,'#8890a8',x+11,22,2,5)}},
 divano(g,w){R(g,'#b44454',0,8,w,18);R(g,'#dc6470',2,8,w-4,8);R(g,'#ec8890',4,17,w-8,5);R(g,'#8c3044',(w/2)|0,9,1,13);R(g,'#c85060',0,13,4,12);R(g,'#c85060',w-4,13,4,12);R(g,'#f8d468',8,11,7,6)},
 tavolo(g,w){R(g,'#d8a060',0,11,w,11);R(g,'#f0c484',1,11,w-2,8);R(g,'#8c5834',2,22,3,5);R(g,'#8c5834',w-5,22,3,5);R(g,'#fff',9,13,7,4);R(g,'#d08838',11,13,3,3);R(g,'#e84c5c',w-14,11,4,5);R(g,'#fff',w-13,12,2,1)},
 comodino(g){R(g,'#d8a060',1,12,14,8);R(g,'#f0c484',2,12,12,6);R(g,'#8c5834',3,20,2,7);R(g,'#8c5834',11,20,2,7)},
 lavagna(g,w){R(g,'#8c98b0',2,2,w-4,12);R(g,'#fff',3,3,w-6,10);R(g,'#e84c5c',6,5,14,1);R(g,'#3c84cc',6,8,20,1);R(g,'#3ca468',6,10,11,1);R(g,'#e84c5c',w-14,5,6,5);R(g,'#fff',w-13,6,4,3)},
 finestra(g,w){R(g,'#8c6c4c',1,1,w-2,13);R(g,'#8cd8f8',3,2,w-6,10);R(g,'#c8f0ff',3,2,w-6,3);for(let x=5;x<w-12;x+=13)R(g,'#fff',x,5,6,2);R(g,'#58b068',3,10,w-6,2);R(g,'#8c6c4c',(w/2)|0,2,1,11);R(g,'#c49c70',0,13,w,2)},
 caffettiera(g){R(g,'#584c70',1,14,14,13);R(g,'#d84848',3,3,10,12);R(g,'#f07870',4,4,8,3);R(g,'#302840',4,9,8,5);R(g,'#fff',6,11,4,3)},
 letto(g,w,h){R(g,'#a8b4cc',1,2,30,8);R(g,'#dce4f4',2,2,28,4);R(g,'#c8d0e4',2,10,28,46);R(g,'#fff',5,9,22,11);R(g,'#dce4f4',5,18,22,2);
   R(g,'#fad4b0',11,8,10,9);R(g,'#e4ac88',19,9,2,7);R(g,'#8c6848',11,6,10,4);R(g,INK,13,12,3,1);R(g,INK,17,12,3,1);R(g,'#c05858',15,14,2,1);
   R(g,'#58a8d8',3,20,26,33);R(g,'#88c8ec',3,20,26,5);R(g,'#4890c0',25,25,4,28);R(g,'#78bce4',7,29,8,1);R(g,'#78bce4',7,38,8,1);R(g,'#a8b4cc',1,53,30,5);R(g,'#7884a0',1,57,30,2)},
 monitor(g){R(g,'#7884a0',7,14,2,12);R(g,'#5c6884',3,25,10,2);R(g,'#e4e8f4',1,1,14,13);R(g,'#142838',2,2,12,9);R(g,'#f8d048',3,12,2,1);R(g,'#3ca468',6,12,2,1)},
 ascensore(g,w){R(g,'#606c88',1,0,w-2,16);R(g,'#b8c4dc',3,2,12,14);R(g,'#b8c4dc',17,2,12,14);R(g,'#dce4f4',4,2,3,14);R(g,'#dce4f4',18,2,3,14)},
 uscita(g,w){R(g,'#606c88',1,0,w-2,16);R(g,'#58b888',3,5,12,11);R(g,'#58b888',17,5,12,11);R(g,'#a8f0d0',4,7,9,4);R(g,'#a8f0d0',18,7,9,4);R(g,'#18a058',6,0,20,4);R(g,'#fff',9,1,3,2);R(g,'#fff',14,1,8,1)},
 distributore(g){R(g,'#c83c50',0,0,16,28);R(g,'#e86474',1,0,14,3);R(g,'#243048',2,4,9,14);for(let y=5;y<17;y+=4)for(let x=3;x<10;x+=3)R(g,['#f8d048','#58b8e8','#68d088','#f08848'][(x*y)%4],x,y,2,3);R(g,'#f8e8a0',12,6,3,3);R(g,'#601c30',3,21,9,3)},
 banco(g,w,h,o){R(g,'#f8f4ea',0,8,16,8);R(g,'#fff',0,8,16,2);R(g,'#c8bca4',0,15,16,1);R(g,'#3c9cac',0,16,16,12);R(g,'#68c4cc',0,16,16,1);R(g,'#2c7c90',0,26,16,2);R(g,'#2c7c90',15,17,1,9);if(o.e=='l')R(g,INK,0,8,1,20);if(o.e=='r')R(g,INK,15,8,1,20)},
 bancov(g){R(g,'#f8f4ea',0,8,16,20);R(g,'#fff',1,8,2,20);R(g,INK,0,8,1,20);R(g,INK,15,8,1,20);R(g,'#c8bca4',13,8,2,20)},
 armadietti(g,w){for(let x=0;x<w;x+=8){R(g,'#5478b8',x,0,8,28);R(g,'#84a8e0',x+1,1,6,24);R(g,'#5478b8',x+2,4,4,1);R(g,'#5478b8',x+2,6,4,1);R(g,'#f8d048',x+5,13,1,3)}},
 panca(g,w){R(g,'#c88850',0,14,w,6);R(g,'#e8b070',0,14,w,3);R(g,'#606c88',3,20,3,6);R(g,'#606c88',w-6,20,3,6)},
 pacchi(g){const b=(x,y,w,h)=>{R(g,'#b87c48',x,y,w,h);R(g,'#dca468',x,y,w,4);R(g,'#f4e0b0',x+(w/2|0)-1,y,3,h);R(g,'#fff',x+2,y+6,4,3)};b(1,13,14,14);b(16,15,15,12);b(8,2,14,12)},
 frigo(g){R(g,'#dce4f4',0,-0,16,28);R(g,'#fff',1,0,11,27);R(g,'#a8b4cc',0,10,16,1);R(g,'#7884a0',11,4,2,4);R(g,'#7884a0',11,13,2,6);R(g,'#e84c5c',3,14,3,3);R(g,'#f8d048',6,18,3,3)},
 lavello(g,w){DIS.credenza(g,w);R(g,'#8c98b0',7,10,16,5);R(g,'#5c6884',8,11,14,3);R(g,'#c8d0e4',14,5,2,6);R(g,'#c8d0e4',14,5,5,2)},
 credenza(g,w){R(g,'#f8f4ea',0,8,w,8);R(g,'#e87c50',0,16,w,12);for(let x=0;x<w;x+=16){R(g,'#f8a478',x+2,18,12,8);R(g,'#fff',x+7,20,2,3)}if(w>40){R(g,'#d84848',6,4,6,8);R(g,'#58b068',18,6,5,6);R(g,'#f8d048',28,3,5,9);R(g,'#fff',38,8,7,4)}},
 fornelli(g){R(g,'#584c70',0,8,16,20);R(g,'#302840',1,9,14,6);R(g,'#302840',2,18,12,7);R(g,'#f89848',4,20,8,3);R(g,'#c0c8dc',3,3,10,8);R(g,'#e4e8f4',3,3,10,2);R(g,'#7884a0',1,5,2,2);R(g,'#7884a0',13,5,2,2)},
 scaffale(g,w){R(g,'#7884a0',0,0,w,28);R(g,'#a8b4cc',0,0,w,2);const r=rnd(w*3+1);for(const y of[3,12,21]){R(g,'#4c5470',1,y,w-2,6);R(g,'#a8b4cc',0,y+6,w,2);let x=2;while(x<w-7){const k=5+(r()*4|0);R(g,['#f4f0e4','#dca468','#68c4cc','#f08890','#a4d880'][r()*5|0],x,y+1,k,5);R(g,'#ffffffaa',x+1,y+2,2,1);x+=k+1}}},
 scatole(g){R(g,'#b87c48',1,12,14,15);R(g,'#dca468',1,12,14,4);R(g,'#f4e0b0',7,12,2,15);R(g,'#a86c3c',17,16,13,11);R(g,'#cc945c',17,16,13,3)},
 telefono(g){DIS.banco(g,16,16,{});R(g,'#d83c4c',3,5,11,8);R(g,'#f06874',2,2,13,4);R(g,'#fff',6,7,5,4);R(g,'#d83c4c',7,8,3,2)},
 pc(g){DIS.banco(g,16,16,{});R(g,'#e4e8f4',2,-0,12,10);R(g,'#2850c8',3,1,10,7);R(g,'#fff',4,2,5,1);R(g,'#fff',4,4,7,1);R(g,'#a8b4cc',6,10,4,2);R(g,'#c8d0e4',3,12,10,2)},
 leggio(g){DIS.banco(g,16,16,{});R(g,'#8c5834',1,5,14,8);R(g,'#c88850',2,5,12,6);R(g,'#f0c484',2,5,12,1)}
};
const immOgg=o=>{const [c,g]=mk(o.w*T,o.h*T+12);DIS[o.t](g,o.w*T,o.h*T,o);return o.wall||/banco|pc|telefono|leggio/.test(o.t)?c:outline(c)};
// ---------- icone oggetti 12x12 ----------
const ICO={};
{const I=(n,f)=>{const [c,g]=mk(14,14);f((k,x,y,w,h)=>R(g,k,x,y,w,h));ICO[n]=outline(c)};
 I('moneta',r=>{r('#f8c830',4,2,6,10);r('#f8c830',3,3,8,8);r('#fff0a0',5,3,2,6);r('#c88818',8,5,1,5)});
 I('caffe',r=>{r('#fff',3,5,7,7);r('#8c5030',4,5,5,2);r('#fff',10,7,2,3);r('#c8d0e4',8,7,2,5);r('#c8d0e4',5,2,1,2);r('#c8d0e4',8,1,1,3)});
 I('cornetto',r=>{r('#e09840',2,6,10,4);r('#f8c068',3,4,8,4);r('#b86c28',5,4,1,5);r('#b86c28',8,4,1,5);r('#e09840',2,9,3,2);r('#e09840',9,9,3,2)});
 I('pollo',r=>{r('#c87434',4,3,8,7);r('#e8a058',5,3,5,4);r('#fff',2,10,3,2);r('#fff',3,9,2,2)});
 I('penne',r=>{r('#f8d878',2,3,3,8);r('#e0b048',4,4,1,7);r('#f8d878',6,2,3,8);r('#e0b048',8,3,1,7);r('#f8d878',10,4,2,7)});
 I('cipolla',r=>{r('#d89cc8',3,5,8,6);r('#f0c4e4',4,5,3,5);r('#58b068',6,1,2,4);r('#a86498',9,6,1,4)});
 I('guanti',r=>{r('#5cb4e8',2,4,10,8);r('#a8dcf8',2,4,10,2);r('#fff',4,7,6,4);r('#e84c5c',6,8,2,2)});
 I('valigia',r=>{r('#6c3c1c',5,1,4,3);r('#c87838',1,4,12,8);r('#f0b868',1,4,12,2);r('#6c3c1c',3,4,1,8);r('#6c3c1c',10,4,1,8)});
 I('pizza',r=>{r('#e0a050',1,2,12,3);r('#f8d048',2,4,10,3);r('#f8d048',4,7,6,3);r('#f8d048',6,10,2,2);r('#e84040',4,5,2,2);r('#e84040',8,5,2,2);r('#e84040',6,8,2,2);r('#48a050',7,4,1,1)});
 I('registro',r=>{r('#a82840',2,1,10,12);r('#d84860',3,1,8,11);r('#f8d048',4,3,6,3);r('#fff0a0',4,8,6,1);r('#fff',2,12,10,1)});}
// ---------- nemici ----------
function disTelefono(g,x,y,t){const s=Math.sin(t*30)*(t%1.4<.7?1:0)|0;x+=s;R(g,INK,x+3,y+19,50,35);R(g,'#d83c4c',x+5,y+21,46,31);R(g,'#f06874',x+5,y+21,46,6);R(g,'#a02438',x+43,y+27,8,25);
  R(g,INK,x-1,y+4-Math.abs(s)*2,58,16);R(g,'#f06874',x+1,y+6-Math.abs(s)*2,54,8);R(g,'#c83048',x+1,y+14-Math.abs(s)*2,12,5);R(g,'#c83048',x+43,y+14-Math.abs(s)*2,12,5);
  for(const k of[13,31]){R(g,'#fff',x+k,y+27,12,12);R(g,INK,x+k+(k<20?6:2),y+31,4,6);R(g,INK,x+k,y+(k<20?25:25),12,2)}R(g,INK,x+16,y+43,25,5);for(let i=0;i<5;i++)R(g,'#fff',x+17+i*5,y+43,3,2)}
function disCarrello(g,x,y,t){const s=Math.sin(t*9)*2|0;R(g,INK,x+2,y+8+s,54,40);R(g,'#c8d4ec',x+4,y+10+s,50,36);R(g,'#f0f4ff',x+4,y+10+s,50,5);R(g,'#94a4c4',x+46,y+15+s,8,31);
  for(const [k,c] of[[18,'#e86474'],[28,'#58b8e8'],[38,'#68d088']]){R(g,c,x+8,y+k+s,34,7);R(g,INK,x+23,y+k+2+s,5,2)}
  R(g,'#fff',x+12,y-2+s,12,12);R(g,'#fff',x+31,y-2+s,12,12);R(g,INK,x+15,y+2+s,5,6);R(g,INK,x+34,y+2+s,5,6);R(g,INK,x+10,y-5+s,14,3);R(g,INK,x+31,y-5+s,14,3);
  for(const k of[8,42]){R(g,INK,x+k,y+48,10,10);R(g,'#7884a0',x+k+3,y+51,4,4)}}
function disStampante(g,x,y,t){const s=(t*2%2)|0;R(g,INK,x+1,y+14,56,36);R(g,'#e8e4da',x+3,y+16,52,32);R(g,'#fffaf0',x+3,y+16,52,5);R(g,'#b8b0a0',x+47,y+21,8,27);R(g,'#fff',x+13,y-4+s,30,20);R(g,'#a8b4cc',x+17,y+s,20,1);R(g,'#a8b4cc',x+17,y+4+s,14,1);
  R(g,'#fff',x+12,y+22,11,10);R(g,'#fff',x+32,y+22,11,10);R(g,'#e84c5c',x+16,y+26,5,5);R(g,'#e84c5c',x+34,y+26,5,5);R(g,INK,x+10,y+36,36,8);const k=10+(Math.sin(t*3)*5|0);R(g,'#fff',x+14,y+40,28,k);R(g,'#c8d0e4',x+18,y+44,18,1);R(g,t%.6<.3?'#e84c5c':'#601c30',x+49,y+24,3,3)}
function disMostro(g,x,y,t,rab){ // 104x100
  const b=Math.sin(t*2.2)*2|0,r=rnd(9);x|=0;y|=0;
  const box=(X,Y,w,h,c,d)=>{R(g,INK,x+X-1,y+Y-1,w+2,h+2);R(g,c,x+X,y+Y,w,h);R(g,'#ffffff55',x+X,y+Y,w,2);R(g,d,x+X+w-3,y+Y+2,3,h-2)};
  // braccia: cornette col filo
  for(const s of[0,1]){const w=Math.sin(t*3+s*2)*5|0;for(let i=0;i<7;i++){const X=s?82+i*4:18-i*4,Y=52+b-i*3+(i*w/7|0);R(g,INK,x+X-1,y+Y-1,6,6);R(g,i&1?'#584c70':'#8478ac',x+X,y+Y,4,4)}
    const X=s?102:-14,Y=22+w+b;R(g,INK,x+X-2,y+Y-2,16,24);R(g,s?'#d83c4c':'#3c84cc',x+X,y+Y,12,7);R(g,s?'#d83c4c':'#3c84cc',x+X+(s?5:2),y+Y+6,5,9);R(g,s?'#d83c4c':'#3c84cc',x+X,y+Y+14,12,6);R(g,'#ffffff77',x+X,y+Y,12,2)}
  // carrello alla base
  R(g,INK,x+12,y+82,78,12);R(g,'#94a4c4',x+14,y+83,74,8);R(g,'#e4e8f4',x+14,y+83,74,2);for(const k of[18,48,76]){R(g,INK,x+k,y+91,9,9);R(g,'#7884a0',x+k+3,y+94,3,3)}
  // corpo di cartelle e faldoni
  const C=[['#e86474','#b03c54'],['#58a8e0','#3474ac'],['#f0c048','#bc8820'],['#68c088','#3c8c5c'],['#a878d0','#744ca0'],['#f08c50','#bc5c2c']];
  let k=0;for(let row=0;row<7;row++){const Y=72-row*10+b*(row/6),w=[72,78,80,76,68,56,38][row],X0=51-w/2;let X=X0;while(X<X0+w-6){const q=Math.min(12+(r()*14|0),X0+w-X),c=C[(k+=1+(r()*2|0))%6];box(X|0,Y|0,q|0,10,c[0],c[1]);if(q>13)R(g,'#fff',x+X+4|0,y+Y+4|0,6,3);X+=q}}
  // fogli che sbucano
  for(let i=0;i<9;i++){const X=[4,88,16,78,30,66,46,0,92][i],Y=[60,64,26,30,8,6,-4,40,46][i]+b,w=Math.sin(t*4+i)*2|0;R(g,INK,x+X-1,y+Y-1+w,12,15);R(g,'#fffdf4',x+X,y+Y+w,10,13);R(g,'#a8b4cc',x+X+2,y+Y+3+w,6,1);R(g,'#a8b4cc',x+X+2,y+Y+6+w,6,1);R(g,i%3?'#a8b4cc':'#e84c5c',x+X+2,y+Y+9+w,4,1)}
  // occhi e bocca
  for(const X of[26,58]){R(g,INK,x+X-2,y+24+b,22,22);R(g,rab?'#ffe060':'#fff',x+X,y+26+b,18,18);const l=Math.sin(t*1.3)*3|0;R(g,rab?'#e02840':INK,x+X+6+l,y+31+b,7,9);R(g,'#fff',x+X+7+l,y+32+b,2,3)}
  g.fillStyle=INK;for(let i=0;i<20;i++){R(g,INK,x+25+i,y+18+b+(i*.4|0),2,5);R(g,INK,x+77-i,y+18+b+(i*.4|0),2,5)}
  const m=6+(Math.sin(t*5)*3|0);R(g,INK,x+27,y+52+b,49,12+m);R(g,'#7c1c3c',x+29,y+54+b,45,8+m);for(let i=0;i<6;i++){R(g,'#fffdf4',x+30+i*7.5|0,y+54+b,6,5);R(g,'#fffdf4',x+33+i*7|0,y+59+m+b,5,3)}
  // telefono in testa
  const j=t%1.2<.5?(Math.sin(t*50)*2|0):0;R(g,INK,x+37+j,y-12+b,30,14);R(g,'#f0c048',x+39+j,y-6+b,26,7);R(g,'#f8e08c',x+36+j,y-13+b,32,6);
}
