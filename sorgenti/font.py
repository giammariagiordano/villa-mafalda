"""Font pixel originale 5x7 -> font.ttf"""
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
T=r"""! 5F
" 07 00 07
# 14 7F 14 7F 14
$ 24 2A 7F 2A 12
% 23 13 08 64 62
& 36 49 56 20 50
' 07
( 1C 22 41
) 41 22 1C
* 2A 1C 7F 1C 2A
+ 08 08 3E 08 08
, 80 60
- 08 08 08 08
. 60 60
/ 20 10 08 04 02
0 3E 51 49 45 3E
1 42 7F 40
2 72 49 49 49 46
3 21 41 49 4D 33
4 18 14 12 7F 10
5 27 45 45 45 39
6 3C 4A 49 49 31
7 41 21 11 09 07
8 36 49 49 49 36
9 46 49 49 29 1E
: 36 36
; 80 76 36
< 08 14 22 41
= 14 14 14 14
> 41 22 14 08
? 02 01 59 09 06
@ 3E 41 5D 59 4E
A 7C 12 11 12 7C
B 7F 49 49 49 36
C 3E 41 41 41 22
D 7F 41 41 41 3E
E 7F 49 49 49 41
F 7F 09 09 09 01
G 3E 41 41 51 72
H 7F 08 08 08 7F
I 41 7F 41
J 20 40 41 3F 01
K 7F 08 14 22 41
L 7F 40 40 40 40
M 7F 02 1C 02 7F
N 7F 04 08 10 7F
O 3E 41 41 41 3E
P 7F 09 09 09 06
Q 3E 41 51 21 5E
R 7F 09 19 29 46
S 26 49 49 49 32
T 01 01 7F 01 01
U 3F 40 40 40 3F
V 1F 20 40 20 1F
W 3F 40 38 40 3F
X 63 14 08 14 63
Y 03 04 78 04 03
Z 61 51 49 45 43
[ 7F 41 41
\ 02 04 08 10 20
] 41 41 7F
_ 40 40 40 40 40
a 20 54 54 54 78
b 7F 48 44 44 38
c 38 44 44 44 28
d 38 44 44 48 7F
e 38 54 54 54 18
f 08 7E 09 02
g 18 A4 A4 A4 7C
h 7F 08 04 04 78
i 44 7D 40
j 80 80 7D
k 7F 10 28 44
l 41 7F 40
m 7C 04 78 04 78
n 7C 08 04 04 78
o 38 44 44 44 38
p FC 24 24 24 18
q 18 24 24 24 FC
r 7C 08 04 04
s 48 54 54 54 24
t 04 3F 44 40
u 3C 40 40 20 7C
v 1C 20 40 20 1C
w 3C 40 30 40 3C
x 44 28 10 28 44
y 1C A0 A0 A0 7C
z 44 64 54 4C 44
| 7F
~ 08 04 08 10 08
« 08 14 2A 14 22
» 22 14 2A 14 08
· 08
× 22 14 08 14 22
★ 04 6C 3C 1F 3C 6C 04
♥ 0E 1F 3E 1F 0E
▶ 7F 3E 1C 08
▼ 04 0C 1C 0C 04
✓ 10 20 10 08 04
● 1C 3E 3E 3E 1C
♪ 60 60 3F 02 04
– 08 08 08 08 08
— 08 08 08 08 08 08 08
… 40 00 40 00 40
’ 04 03
‘ 03 04
“ 06 01 06 01
” 04 03 04 03""".split('\n')
G={}
for l in T:
    p=l.split(' '); G[p[0]]=[[(c,r) for r in range(8) if int(h,16)>>r&1] for c,h in enumerate(p[1:])]
flat={k:([q for c in v for q in c],len(v)) for k,v in G.items()}
def acc(ch,base,grave,up=0,dotless=False):
    px,w=flat[base]; px=[q for q in px if not(dotless and q[1]==0)]
    m=(w-1)//2; a=[(m-(0 if grave else -1),0-up),(m+(1 if grave else 0),1-up)]
    if base=='i': a=[(0,0),(1,1)] if grave else [(2,0),(1,1)]
    flat[ch]=(px+a,w)
for ch,b,g in [('à','a',1),('è','e',1),('é','e',0),('ì','i',1),('ò','o',1),('ù','u',1),('í','i',0),('á','a',0),('ó','o',0),('ú','u',0)]: acc(ch,b,g,dotless=b=='i')
for ch,b,g in [('À','A',1),('È','E',1),('É','E',0),('Ì','I',1),('Ò','O',1),('Ù','U',1)]: acc(ch,b,g,up=2)
flat['ñ']=(flat['n'][0]+[(1,0),(2,0),(3,0)],5)
flat['¡']=([(0,1)]+[(0,r) for r in range(3,8)],1); flat['¿']=([(2,1),(2,3),(1,4),(0,5),(0,6),(1,7),(2,7),(3,6)],4)
flat[' ']=([],3); flat['\u00a0']=([],3)
U=100
order=['.notdef']+[f'u{ord(c):04X}' for c in flat]; cmap={ord(c):f'u{ord(c):04X}' for c in flat}
gl={'.notdef':TTGlyphPen(None).glyph()}; mt={'.notdef':(600,0)}
for c,(px,w) in flat.items():
    p=TTGlyphPen(None)
    for x,r in set(px):
        X=x*U; Y=(6-r)*U
        p.moveTo((X,Y));p.lineTo((X,Y+U));p.lineTo((X+U,Y+U));p.lineTo((X+U,Y));p.closePath()
    n=f'u{ord(c):04X}'; gl[n]=p.glyph(); mt[n]=((w+1)*U,min([x for x,_ in px],default=0)*U)
f=FontBuilder(1000,isTTF=True); f.setupGlyphOrder(order); f.setupCharacterMap(cmap); f.setupGlyf(gl); f.setupHorizontalMetrics(mt)
f.setupHorizontalHeader(ascent=900,descent=-200); f.setupNameTable(dict(familyName='Mafalda',styleName='Regular'))
f.setupOS2(sTypoAscender=900,sTypoDescender=-200,sTypoLineGap=0,usWinAscent=900,usWinDescent=200); f.setupPost(); f.save('font.ttf')
