#!/bin/bash
# crea ../_prova.html (gioco + robot di prova)
cd "$(dirname "$0")"; python3 costruisci.py; python3 -c "h=open('../villa-mafalda.html').read();open('../_prova.html','w').write(h.replace('</script></body>',open('prova.js').read()+'</script></body>'))"
