"""Ritratti 64x64 disegnati in stile allenatore Pokemon GBA, ispirati alle foto. Uso: python3 ritratti.py"""
import math, random
from PIL import Image, ImageDraw
import numpy as np
S=64; K=8; OUT=(40,28,56)
def curve(pts,n=10):
    r=[];m=len(pts)
    for i in range(m):
        a,b,c,d=(pts[(i+k-1)%m] for k in range(4))
        for j in range(n):
            t=j/n
            r.append(tuple(.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t**3) for q in(0,1)))
    return r
class L:                       # un livello = una zona con contorno proprio
    def __init__(s): s.big=Image.new('RGBA',(S*K,S*K)); s.d=ImageDraw.Draw(s.big)
    def c(s,col,*p): s.d.polygon([(x*K,y*K) for x,y in curve(p)],fill=col); return s
    def p(s,col,*p): s.d.polygon([(x*K,y*K) for x,y in p],fill=col); return s
    def e(s,col,x,y,a,b=None): b=b or a; s.d.ellipse([(x-a)*K,(y-b)*K,(x+a)*K,(y+b)*K],fill=col); return s
    def l(s,col,w,*p): s.d.line([(x*K,y*K) for x,y in p],fill=col,width=int(w*K),joint='curve'); return s
    def clip(s,o):              # tiene solo cio' che cade dentro o
        a=np.array(s.big); a[np.array(o.big)[...,3]==0]=0; s.big=Image.fromarray(a); s.d=ImageDraw.Draw(s.big); return s
    def out(s,line=OUT):
        a=np.array(s.big)[K//2::K,K//2::K].copy(); m=a[...,3]>0
        if line:
            o=np.zeros_like(m); o[1:]|=m[:-1]; o[:-1]|=m[1:]; o[:,1:]|=m[:,:-1]; o[:,:-1]|=m[:,1:]
            a[o&~m]=(*line,255)
        return Image.fromarray(a)
SK=dict(chiara=((255,228,208),(240,192,170),(214,150,132)),media=((250,212,176),(228,172,136),(196,130,100)),calda=((240,190,146),(212,150,108),(172,108,78)))
P=dict(
 benito=dict(sk='media',h=((28,26,38),(56,52,72),(96,92,120)),eye=(112,68,40),brow=2,male=1,beard='corta',mouth='serio',top=((36,52,112),(24,34,80),(66,88,160)),style='riccicorti',ear=1),
 gaia=dict(sk='media',h=((62,36,30),(104,64,46),(172,116,72)),eye=(110,72,44),brow=1.4,mouth='sorriso',lip=(188,60,88),top=((38,170,160),(22,120,124),(110,220,206)),style='lunghimossi',collar=1),
 julia=dict(sk='calda',h=((136,88,42),(208,152,72),(248,212,128)),eye=(92,120,72),brow=1.2,mouth='denti',lip=(206,80,92),top=((244,92,160),(196,52,124),(255,160,204)),style='riccivolume'),
 elisa=dict(sk='media',h=((66,40,32),(112,72,50),(156,108,72)),eye=(104,82,52),brow=1.5,mouth='ghigno',lip=(196,70,72),top=((200,44,52),(140,26,44),(240,104,96)),style='lisciindietro',collar=1,tie=1,sly=1),
 alex=dict(sk='media',h=((124,124,136),(176,176,188),(224,224,232)),eye=(86,110,130),brow=1.2,male=1,mouth='sorriso',top=((238,242,248),(188,198,216),(255,255,255)),style='cortigrigi',wide=2.4,age=1),
 michele=dict(sk='calda',h=((36,30,38),(66,56,62),(92,80,84)),eye=(82,52,36),brow=2.2,male=1,beard='piena',mouth='serio',top=((70,142,220),(42,96,176),(134,192,248)),style='rasati',ears=1,polo=1),
 marta=dict(sk='media',h=((26,24,36),(52,48,70),(98,94,130)),eye=(96,62,40),brow=1.4,mouth='sorriso',lip=(204,74,80),top=((122,84,190),(84,54,146),(170,136,228)),style='lunghilisci',glass=1,scarf=1),
 olesea=dict(sk='chiara',h=((46,30,40),(84,54,66),(130,90,98)),eye=(112,140,128),brow=1.4,mouth='sorriso',lip=(214,104,116),top=((220,44,62),(160,24,52),(248,120,120)),style='lunghilato',dots=1),
 carlos=dict(sk='media',h=((70,56,52),(108,90,80),(140,120,106)),eye=(84,58,42),brow=1.7,male=1,mouth='ghigno',top=((226,200,158),(180,148,112),(248,232,200)),style='stempiato',wide=2.6,ears=1,polo=1,shade=1),
 anna=dict(sk='calda',h=((24,22,32),(48,44,62),(90,84,114)),eye=(128,132,78),brow=1.3,mouth='sorriso',lip=(200,84,80),top=((70,168,104),(42,120,82),(136,214,150)),style='lunghiciuffo',age=1),
 chiara=dict(sk='chiara',h=((72,34,32),(118,58,46),(232,148,64)),eye=(98,66,48),brow=1.4,mouth='sorriso',lip=(208,104,104),top=((56,84,150),(36,54,108),(104,140,206)),style='coda',heart=1),
 denisa=dict(sk='calda',h=((38,28,32),(74,52,50),(118,84,72)),eye=(100,72,44),brow=1.3,mouth='sorriso',lip=(204,84,84),top=((24,150,118),(14,104,90),(96,206,168)),style='caschetto',tri=1),
 norma=dict(sk='media',h=((68,38,26),(116,70,42),(168,112,68)),eye=(96,60,38),brow=1.3,mouth='serio',lip=(190,56,72),top=((34,44,96),(22,28,66),(70,86,152)),style='riccilunghi',glass=2,suit=1),
 antonello=dict(sk='calda',h=((52,36,32),(92,62,48),(136,96,68)),eye=(60,120,160),brow=1.7,male=1,mouth='denti',lip=(190,100,90),top=((40,156,168),(24,108,128),(116,212,214)),style='divo',steto=1),
)
# divise: infermieri tutto bianco, OSS casacca bianca con bordo blu (pantaloni blu negli sprite)
WHITE=((240,244,250),(190,202,224),(255,255,255))
for n,trim,badge in (('gaia',(160,178,204),(38,170,160)),('julia',(244,92,160),(244,92,160)),('elisa',(160,178,204),(200,44,52)),('alex',(160,178,204),(240,160,40)),('michele',(160,178,204),(70,142,220)),
  *((n,(48,88,176),c) for n,c in (('marta',(122,84,190)),('olesea',(220,44,62)),('carlos',(230,170,40)),('anna',(70,168,104)),('chiara',(250,90,130)),('denisa',(24,150,118))))):
    q=P[n]; q['top']=WHITE; q['trim']=trim; q['badge']=badge
    for k in ('collar','tie','polo','scarf','dots','tri'): q.pop(k,None)
def curls(l,h,area,n,seed,r=3.2):
    """massa piena con bordo ondulato, poi ciocche ad arco scure e chiare"""
    R=random.Random(seed); g=[(x/2,y/2) for x in range(128) for y in range(128) if area(x/2,y/2)]
    for x,y in g: l.e(h[1],x,y,1.2)
    edge=[(x,y) for x,y in g if not(area(x-1,y) and area(x+1,y) and area(x,y-1) and area(x,y+1))]
    R.shuffle(edge); used=[]
    for x,y in edge:
        if all((x-a)**2+(y-b)**2>(r*1.5)**2 for a,b in used): used.append((x,y)); l.e(h[1],x,y,r)
    R.shuffle(g); used=[]
    for x,y in g:
        if len(used)<n and all((x-a)**2+(y-b)**2>(r*1.25)**2 for a,b in used):
            used.append((x,y)); a0=R.choice((20,60,200,240)); B=lambda k:[(x-k)*K,(y-k)*K,(x+k)*K,(y+k)*K]
            l.d.arc(B(r),a0,a0+170,fill=h[0],width=int(1.15*K))
            if x<36 or len(used)%3==0: l.d.arc(B(r*.62),a0+170,a0+330,fill=h[2],width=int(1.05*K))
def make(n):
    q=P[n]; s1,s2,s3=SK[q['sk']]; h0,h1,h2=q['h']; t1,t2,t3=q['top']; m=q.get('male'); w=q.get('wide',0); st=q['style']
    im=Image.new('RGBA',(S,S)); put=lambda l,line=OUT: im.alpha_composite(l.out(line))
    R=random.Random(3); hw=13+w; J=48+(1 if m else 0)
    # --- capelli dietro
    b=L()
    if st in('lunghimossi',):
        b.c(h0,(32,5),(46,10),(50,26),(53,42),(57,56),(54,70),(10,70),(7,56),(11,42),(14,26),(18,10))
        for x,s in((13,1),(17,1),(48,-1),(52,-1)): b.c(h1,(x,34),(x+2.2*s,44),(x-1*s,52),(x+2*s,66),(x-2*s,66),(x-3*s,52),(x-1*s,44))
        for x,s in((11,1),(52,-1)): b.c(h2,(x,48),(x+2.4*s,55),(x+.5*s,66),(x-2*s,66),(x-1.5*s,55))
    elif st in('lunghilisci','lunghilato','lisciindietro','lunghiciuffo'):
        b.c(h0,(32,5),(46,9),(51,24),(52,44),(54,70),(10,70),(12,44),(13,24),(18,9))
        for x in(14,17.5,48,51): b.l(h1,1.3,(x,30),(x-(1 if x<32 else -1),66))
        b.l(h2,1,(15.8,34),(15,52))
    elif st=='riccivolume': curls(b,q['h'],lambda x,y:((x-32)/27)**2+((y-29)/26)**2<1 or(y>30 and y<58 and abs(x-32)<27),230,4,3.3)
    elif st=='riccilunghi': curls(b,q['h'],lambda x,y:((x-32)/21)**2+((y-24)/21)**2<1 or(y>=24 and abs(x-32)<21+(y-24)*.16),230,9,3)
    elif st=='caschetto':
        b.c(h0,(32,5),(46,9),(51,22),(53,38),(52,49),(44,52),(20,52),(12,49),(11,38),(13,22),(18,9)); b.l(h1,1.5,(14.5,30),(14,46)); b.l(h1,1.5,(49.5,30),(50,46)); b.l(h2,1,(16.5,32),(16,44))
    elif st=='coda': b.c(h0,(32,6),(45,10),(49,24),(48,38),(16,38),(15,24),(19,10))
    put(b)
    # --- busto
    bw=26 if m else 21; by=51 if m else 53
    t=L().c(t1,(32,by-1),(32+bw*.6,by),(32+bw,by+5),(34+bw,72),(30-bw,72),(32-bw,by+5),(32-bw*.6,by))
    T=L().c(t2,(46,by),(60,by+4),(62,72),(47,72),(50,60)).l(t3,1.6,(32-bw*.8,by+4),(32-bw*.95,64)).clip(t); t.big.alpha_composite(T.big)
    if q.get('dots'):
        for x,y in((14,58),(19,62),(46,57),(52,62),(41,62),(23,56)): t.e((255,240,240),x,y,.9)
    if q.get('tri'):
        for x,y in((13,56),(20,59),(43,58),(51,56),(16,63),(47,63)): t.p((240,250,240),(x-2.5,y+2),(x+2.5,y+2),(x,y-2))
    put(t)
    nk=L().p(s2,(26,42),(38,42),(39,54),(32,62 if not q.get('suit') else 55),(25,54)); nk.p(s3,(26,44),(38,44),(38,49),(32,52),(26,49)); put(nk)
    v=L()
    if q.get('collar') or q.get('polo') or q.get('suit'):
        c=(250,250,255) if not q.get('polo') else t3; c2=(206,212,232) if not q.get('polo') else t2
        if q.get('suit'): v.p(c,(24,52),(40,52),(39,72),(25,72)); v.p(c2,(33,54),(40,52),(39,72),(33,72))
        v.p(c,(24,49),(32,59),(27,63),(20,53)); v.p(c2,(40,49),(32,59),(37,63),(44,53))
    elif not q.get('scarf'): v.l(q.get('trim',t3),2,(23,52),(32,63),(41,52))
    if q.get('tie'): v.p((36,30,46),(29,56),(35,56),(36,72),(28,72)); v.p((70,60,84),(29,57),(32,59),(29,61))
    if q.get('scarf'): v.c((44,34,52),(22,51),(32,54),(42,51),(43,57),(32,61),(21,57)); [v.e((226,52,62),x,y,1.1) for x,y in((25,54.5),(30,57.5),(36,57),(40,54))]
    if q.get('steto'): v.l((60,62,84),1.8,(22,50),(23,58),(30,63)); v.l((60,62,84),1.8,(42,50),(41,58),(38,64))
    if q.get('heart'): v.e((250,90,130),46.5,58.5,1.7); v.e((250,90,130),49.5,58.5,1.7); v.p((250,90,130),(45,59.3),(51,59.3),(48,63))
    if q.get('suit'): v.p(t3,(23,51),(27,66),(23,72),(17,58)); v.p(t1,(41,51),(37,66),(41,72),(47,58))
    if q.get('badge') and not q.get('heart'): v.p(q['badge'],(44,58),(50,58),(50,62),(44,62))
    put(v)
    # --- orecchie e viso
    if m or q.get('ears'):
        o=2.6+(1 if n=='michele' else 0); e=L()
        for s in(-1,1): e.e(s1 if s<0 else s2,32+s*(hw+.9),32.5,o,4.3); e.e(s3,32+s*(hw+1.2),32.7,o*.45,2)
        put(e)
    cw=8 if m else 5.6
    f=L().c(s1,(32,11),(32+hw*.8,14),(32+hw,25),(32+hw-.4,35),(32+hw*.78,42.5),(32+cw*.62,J-.6),(32-cw*.62,J-.6),(32-hw*.78,42.5),(32-hw+.4,35),(32-hw,25),(32-hw*.8,14))
    sh=L().c(s2,(32+hw*.55,14),(32+hw+3,20),(32+hw+3,44),(34,J+3),(32,J-1.5),(32+hw*.52,42),(32+hw*.74,32)).clip(f); f.big.alpha_composite(sh.big)
    if q.get('beard'):
        g=tuple(int(a*.62+c*.38) for a,c in zip(h1,s3)) if q['beard']=='corta' else h0; g2=h1
        be=L().p(g,(17,31),(20.6,33),(23,39),(27,39.4),(32,38.3),(37,39.4),(41,39),(43.4,33),(47,31),(47,52),(17,52)).clip(f)
        be.c(s2,(28.4,41.4),(32,40.8),(35.6,41.4),(35,43.6),(32,44),(29,43.6)); f.big.alpha_composite(be.big)
        f.l(g2,.9,(22,40),(26,45.5),(31,47))
    if q.get('shade'): g=tuple(int(a*.25+c*.75) for a,c in zip(h1,s2)); f.big.alpha_composite(L().p(g,(17,39),(25,42),(32,39.5),(39,42),(47,39),(47,52),(17,52)).c(s1,(27,42),(32,41),(37,42),(35,44.4),(29,44.4)).clip(f).big)
    if not m: f.e((248,160,144),22.6,38.4,2.2,1.2); f.e((236,140,124),41.4,38.4,2.2,1.2)
    put(f)
    d=ImageDraw.Draw(im); px=lambda x,y,c,a=1,b=1:d.rectangle((x,y,x+a-1,y+b-1),fill=c)
    # --- occhi
    ey=q['eye']; dk=tuple(int(a*.45) for a in ey); lash=(34,24,40); wh=(255,255,255)
    for s,x in((-1,23),(1,36)):
        if m:
            px(x,30,lash,5); px(x,31,wh,5,3); px(x+(2 if s<0 else 1),31,ey,2,3); px(x+(2 if s<0 else 1),31,dk,2); px(x+(2 if s<0 else 1),31,wh if False else dk); px(x+1,34,s3,3)
        else:
            px(x,29,lash,5); px(x-1 if s<0 else x+5,30,lash); px(x,30,wh,5,5); i=x+(1 if s<0 else 1); px(i,30,ey,3,5); px(i,30,dk,3,2); px(i+1,32,dk,1,2); px(i,30,wh,1,2); px(i+2,34,tuple(min(255,int(a*1.5)) for a in ey)); px(x+1,35,lash if q.get('sly') else s3,3)
        if q.get('sly'): px(x,30,s2,5); px(x,31,lash,5)
        by_=27 if m else 26; bc=h0 if n!='alex' else h0
        inn=x+4 if s<0 else x; 
        if q.get('sly') and s>0: px(x,24,bc,3); px(x+3,25,bc,3)
        else:
            px(x+(0 if s<0 else 1)-(1 if s<0 else 0),by_,bc,5); 
            if q['brow']>1.6: px(x-(0 if s<0 else -1),by_-1,bc,4 if s<0 else 4); 
            px(x-1 if s<0 else x+5,by_+1,bc); 
    # --- naso, bocca
    px(32,36 if not m else 35,s2,1,2); px(31,38,s3,3); 
    if m: px(33,34,s2,1,4)
    lp=q.get('lip',(168,92,80)); mo=q['mouth']; my=43 if m or q.get('beard') else 42
    dl=tuple(int(a*.62) for a in lp)
    if q.get('beard'): my=42
    if mo=='serio': px(29,my,dl,6); (px(30,my+1,lp,4) if not m else px(30,my+1,s3 if not q.get('beard') else lp,4))
    elif mo=='sorriso': px(28,my-1,dl); px(35,my-1,dl); px(29,my,dl,6); px(30,my+1,lp,4)
    elif mo=='ghigno': px(29,my,dl,6); px(35,my-1,dl,1); px(36,my-2,dl); px(30,my+1,lp if not m else s3,4)
    elif mo=='denti': px(27,my-2,dl); px(36,my-2,dl); px(28,my-1,dl,8); px(28,my,wh,8,2); px(27,my-1,dl); px(36,my-1,dl); px(29,my+2,lp,6)
    if q.get('age'): px(26,40,s2,1,2); px(37,40,s3,1,2)
    # --- occhiali
    if q.get('glass'):
        g=(28,22,36) if q['glass']==1 else (120,40,56)
        for x in(20,35):
            d.rounded_rectangle((x,27,x+8,36),2,outline=g); px(x+1,28,g,7)
            im.putpixel((x+6,30),(220,240,255,255)); im.putpixel((x+7,29),(220,240,255,255))
        px(29,30,g,6)
    # --- capelli davanti
    a=L(); arc=lambda c,wd,*p:a.l(c,wd,*[z for z in curve(list(p)+[p[-1]],6)[:-12]])
    if st=='riccicorti': curls(a,q['h'],lambda x,y:((x-32)/16.5)**2+((y-14)/10)**2<1 and y<17+abs(x-32)*.2 or(abs(abs(x-32)-14)<1.2 and 16<y<27),95,2,2)
    elif st=='riccivolume': curls(a,q['h'],lambda x,y:((x-32)/19)**2+((y-14)/12)**2<1 and y<14+abs(x-36)*.6 or(14.5<abs(x-32)<24 and 20<y<52),150,8,3)
    elif st=='riccilunghi': curls(a,q['h'],lambda x,y:((x-32)/18)**2+((y-13)/10)**2<1 and y<17+abs(x-37)*.5 or(13.6<abs(x-32)<20 and 18<y<56),150,6,2.6)
    elif st in('lunghimossi','lunghilisci','caschetto','lunghilato','lunghiciuffo','coda'):
        c=dict(lunghimossi=32,lunghilisci=36,caschetto=28,lunghilato=31,lunghiciuffo=38,coda=37)[st]; lo=dict(caschetto=44,coda=30).get(st,56)
        a.c(h1,(c,13),(c-5,18),(21,25),(18.5,33),(18,lo-8),(16,lo),(13,lo-3),(12.5,32),(14,18),(21,8),(32,5),(c+1,7))
        a.c(h1,(c,13),(c+4,18),(43,25),(45.5,33),(46,lo-8),(48,lo),(51,lo-3),(51.5,32),(50,18),(43,8),(32,5),(c-1,7))
        a.l(h0,1.1,(c,6),(c,13)); 
        for dx in(0,3,6): arc(h0,.9,(c-2-dx*.5,9),(22-dx,18),(18-dx*.7,28),(16.5-dx*.4,lo-6))
        for dx in(0,4): arc(h0,.9,(c+2+dx*.5,9),(43+dx*.8,18),(46.5+dx*.6,28),(48+dx*.4,lo-6))
        h2=tuple(min(255,int(v*1.3)) for v in h1) if st=='coda' else h2
        a.c(h2,(18,17),(24,11.5),(28,10.5),(23.5,15),(19,21)); a.c(h2,(45,16),(41,11),(38,10.5) if c<36 else (43,10.5),(43,15),(46.5,20))
        if st=='lunghimossi':
            for x,s in((14.5,1),(49.5,-1)): a.c(h2,(x,40),(x+2*s,47),(x,54),(x-2*s,48))
        if st=='coda':
            a.c(h1,(16,30),(19,38),(20,46),(23,56),(20,66),(12,66),(10,54),(12,42),(13,33)); a.c(q['h'][2],(17,42),(19,50),(21,58),(18,66),(13,66),(12,54),(14,46)); a.l(h1,1,(16,46),(17,64)); a.e((250,90,130),15.6,37,2.6,1.6)
    elif st=='lisciindietro':
        a.c(h1,(26,12.5),(20.5,18),(18.5,28),(17,44),(15,56),(12,52),(12.5,30),(14,17),(21,8),(32,5),(43,8),(50,17),(51.5,30),(53,54),(48,60),(46.5,44),(45.4,28),(43,18),(37,12.5),(32,11))
        for x in(22,27,32,37,42): arc(h0,.9,(x,7+abs(x-32)*.12),(x+(x-32)*.12,11.5+abs(x-32)*.25))
        for s in(-1,1): arc(h0,1,(32+s*15,20),(32+s*17,32),(32+s*18,52)); arc(h2,1,(32+s*13.7,17),(32+s*15.4,30),(32+s*16,42))
        a.c(h2,(24,8),(32,6.5),(40,8),(32,9))
    elif st in('rasati','stempiato'):
        top=14.5 if st=='rasati' else 12
        hh=hw+.4
        a.c(h1,(32,7.5),(32+hh*.72,9.5),(32+hh,18),(32+hh,27),(32+hh-1.6,27),(32+hh-2.6,20),(32+hh*.62,top+1.5),(32,top-(0 if st=='rasati' else 1.5)),(32-hh*.62,top+1.5),(32-hh+2.6,20),(32-hh+1.6,27),(32-hh,27),(32-hh,18),(32-hh*.72,9.5))
        a.c(h2,(24,10.5),(32,8.7),(36,9.5),(30,10.8)); 
        for x,y in((22,13),(27,11.5),(38,11.5),(42,14),(35,12),(19,18),(45,19)): a.e(h0,x,y,.6)
    elif st=='cortigrigi':
        a.c(h1,(24,16),(19,19),(17.6,26),(16,28),(15.4,20),(18,11),(26,6),(36,5),(45,9),(48.6,18),(48.4,28),(46.4,26),(45,19),(40,15.5),(32,17))
        a.p(h2,(20,13),(27,8),(37,7),(31,11),(28,14),(25,12.5),(22,16)); a.l(h0,1,(30,15),(37,10),(43,11)); a.l(h0,1,(46.5,14),(47,24)); a.l(h0,1,(36,15),(42,13))
    elif st=='divo':
        a.c(h1,(20,20),(18.5,27),(16.6,27),(16,17),(20,8),(30,3),(42,4.5),(48,11),(47.6,27),(45.6,27),(44,18),(38,14),(30,17),(24,15.5))
        a.c(h2,(22,11),(30,6),(39,7),(32,9.5),(25,14)); a.l(h0,1,(28,15),(36,10),(44,12)); a.l(h0,1,(22,15),(27,10))
    put(a)
    if q.get('ear'): d.rectangle((17,38,17,39),fill=(230,230,240))
    if st in('lunghilato','lunghimossi') : d.rectangle((46,40,46,41),fill=(255,240,200))
    return im
if __name__=='__main__':
    for n in P: make(n).save(f'ritratti/{n}.png',optimize=True)
