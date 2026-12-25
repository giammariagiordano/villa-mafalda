"""Unisce tutto in un solo file: ../villa-mafalda.html. Uso: python3 costruisci.py"""
import base64,glob,json,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
b=lambda p:base64.b64encode(open(p,'rb').read()).decode(); r=lambda p:open(p,encoding='utf8').read()
rit={os.path.basename(p)[:-4]:'data:image/png;base64,'+b(p) for p in sorted(glob.glob('ritratti/*.png'))}
js='"use strict";\nconst RITRATTI='+json.dumps(rit)+';\n'+r('dati.js')+r('finali.js')+r('grafica.js')+r('gioco.js')+r('classifica.js')
h=r('pagina.html').replace('/*CSS*/',r('stile.css').replace('FONT)',b('font.ttf')+')')).replace('/*JS*/',js)
for f in ('villa-mafalda','index'): open(f'../{f}.html','w',encoding='utf8').write(h)
print(len(h)//1024,'KB')
