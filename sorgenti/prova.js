// Robot di prova: gioca una partita intera. Da incollare nella console.
async function prova(id,opz={}){
  VM.veloce=true;VM.log=[];let n=0;VM.scegli=(t,o)=>{const i=o.findIndex(x=>x.startsWith('Norma'));if(i>=0)return i;if(t.startsWith('Come'))return opz.star?3:(n++)%3;return 0};
  const w=ms=>new Promise(r=>setTimeout(r,ms));VM.via(id);let g=0,err=null,ult='';const h=e=>err=e.message||String(e.reason);addEventListener('error',h);addEventListener('unhandledrejection',h);
  const t0=performance.now();let passi=0,fermo=0;
  while(VM.modo!='fine'&&!err&&performance.now()-t0<20000){
    if(VM.occ||VM.modo!='gioco'){await w(1);continue}
    const m=VM.mete().filter(Boolean);if(!m.length){await w(1);if(++fermo>300){err='nessuna meta';break}continue}
    const q=m[0],k=VM.S.ph+':'+q.x+','+q.y;if(!VM.vaiA(q.x,q.y)){if(++fermo>300){err='irraggiungibile '+k;break}VM.agg(.05);continue}fermo=0;ult=k;
    let i=0;while(!VM.occ&&VM.modo=='gioco'&&i++<600&&(VM.G.mv||i<3||VM.muove()))VM.agg(.05),passi++;await w(1);if(++g>400){err='ciclo su '+k;break}
  }
  removeEventListener('error',h);removeEventListener('unhandledrejection',h);
  const r={id,ok:VM.modo=='fine',err,ult,giri:g,cammino:Math.round(passi*.05),car:VM.log.join(' ').length,righe:VM.log.length};VM.veloce=false;return r}
