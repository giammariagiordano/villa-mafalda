// I 12 FINALI + quello segreto. t = titolo, s = scena.
// Battuta: [chi, testo] ('' = narratore, 'P' = protagonista). Comandi:
// @scena {chi:[x,y,direzione]}  @riga y,direzione (tutti in fila)  @va chi,x,y (aspetta)  @parte chi,x,y (non aspetta)
// @emo chi,simbolo ('*' = tutti)  @tieni chi,icona  @via chi  @fx suono  @squat secondi  @flash  @mostrino x,y
// direzioni: 0 giù, 1 su, 2 sinistra, 3 destra
const FINALI={
benito:{t:'Giorno gambe',s:[
 ['@scena',{P:[23,11,0]}],['@riga',12,1],
 ['P','Registro al suo posto. Reparto in ordine. Manca una cosa sola.'],['','Dal carrello, dove dovrebbero esserci le lenzuola, spuntano tredici manubri.'],
 ['@emo','*','!'],['P','TUTTI IN RIGA! Giorno gambe!'],['@squat',4],
 ['michele','Capo… la tosse mi è scesa ai polpacci.'],['alex','Ma i carboidrati li danno prima o dopo?'],
 ['norma','Ho qui il modulo di esonero dalle ginocchia. Firmato da me.'],['P','Respinto. Altre dieci.'],['@squat',4],['@emo','*','…'],
 ['','Da quel giorno il reparto è il più ordinato di Roma. E nessuno riesce più a fare le scale.']]},
gaia:{t:'Asta al miglior offerente',s:[
 ['@scena',{P:[23,11,0],norma:[31,12,2],carlos:[21,12,1],alex:[23,12,1],julia:[25,12,1],elisa:[27,12,1]}],['@tieni','P','registro'],
 ['P','Lotto numero uno: Registro Supremo, usato pochissimo, un solo proprietario. Si parte da 40 euro!'],
 ['carlos','¡Cinco euro! E mi dai anche la penna.'],['alex','Due cornetti. Uno intero.'],['elisa','Pago se smettete di urlare.'],
 ['@emo','norma','!'],['@va','norma',28,12],['norma','CENTO EURO! Con ricevuta, marca da bollo e raccomandata!'],['P','Venduto alla signora coi ricci!'],['@fx','timbro'],
 ['@tieni','P',null],['@tieni','norma','registro'],['norma','Un momento. Ma il Registro era GIÀ nostro.'],
 ['@emo','P','…'],['P','Infatti ti ho venduto la fotocopia. L’originale è sul leggio. Spedizione: 6 euro e 90.'],
 ['','Gaia compra una stampante di etichette nuova. Usata, ovviamente.']]},
julia:{t:'Dodici mesi di stile',s:[
 ['@scena',{P:[17,12,3],benito:[21,11,0],elisa:[23,11,0],michele:[25,11,0],denisa:[27,11,0]}],
 ['P','Ora che l’ordine è tornato, serve qualcosa che lo ricordi. Un calendario del reparto. Tutti in posa!'],
 ['@fx','speciale'],['@flash'],['@va','P',20,12],['@flash'],['@va','P',24,12],['@flash'],['@va','P',28,12],['@flash'],['@emo','*','♥'],
 ['benito','Agosto è mio. Ho già la canottiera.'],['elisa','Io faccio novembre. Di spalle. Nella nebbia.'],['michele','Per me luglio. Ma le foto le facciamo giù, a Gallipoli.'],['denisa','Io dicembre! Con la tora di Natale!'],
 ['norma','Il calendario è… allineato. Simmetrico. Ne voglio uno per ogni ufficio.'],
 ['','Il calendario va esaurito in due giorni. Dodici mesi, dodici foto. Undici sono di Julia.']]},
elisa:{t:'Il silenzio',s:[
 ['@scena',{P:[23,12,0],julia:[21,12,3],carlos:[25,12,2],olesea:[22,11,0],alex:[24,11,0],norma:[30,12,2]}],
 ['julia','Elisa, hai salvato il reparto! Abbraccio di gruppo!'],['@emo','P','!'],['P','Chi si avvicina fa i festivi fino al 2040.'],['@emo','*','…'],
 ['@parte','julia',13,12],['@parte','carlos',33,12],['@parte','olesea',14,11],['@va','alex',31,11],['@via','julia'],['@via','carlos'],['@via','olesea'],['@via','alex'],
 ['','Silenzio. Un silenzio vero. Si sente perfino la pianta di plastica.'],['@va','norma',25,12],['norma','Nemmeno Lei sopporta le persone?'],['P','Nessuna.'],['norma','Nemmeno io.'],
 ['','Restano lì, senza dire niente, per undici minuti. È l’inizio di una grande amicizia.'],['@emo','P','♥'],['P','Bene. Adesso vattene.']]},
alex:{t:'La pizza delle diciannove',s:[
 ['@scena',{P:[23,12,0]}],['@riga',11,0],['P','Pronto? Quattordici pizze. Sì, una a testa. Cioè… quattordici per me. Gli altri cosa prendono?'],['@emo','*','!'],
 ['','Quaranta minuti dopo.'],['@tieni','P','pizza'],['@emo','*','♥'],['denisa','Buona! Ma la mia è più alta. Domani la facio io, la piza!'],
 ['gaia','Le scatole vuote le tengo io. Sono perfette per i pacchi.'],['norma','Sul Registro Supremo c’è una macchia. È… mozzarella.'],['@emo','norma','!'],
 ['P','Non è una macchia. È una firma.'],['','Il Registro viene archiviato così. Nella sezione “Prodotti freschi”.'],['P','Bene. E per cena?']]},
michele:{t:'Il treno per Lecce',s:[
 ['@scena',{P:[36,12,3],benito:[34,12,3],carlos:[33,13,3],marta:[34,14,3]}],['@tieni','P','valigia'],
 ['P','Ragazzi, il reparto è salvo e io… *coff*… sento che mi sta venendo una cosa. Una cosa di mare.'],['benito','Michele. Dove vai.'],['@fx','fuga'],['@va','P',45,12],['@va','P',45,11],['@via','P'],
 ['carlos','¡Se escapó! Il mostro no, ma lui sì!'],['','Sei ore dopo. Salento. Mare calmo, canna da pesca, un pasticciotto ancora caldo.'],
 ['P','Ecco. Qui guarisco.'],['','La lenza tira. È grosso. È GROSSO!'],['@fx','boing'],['P','…È una cartella incompleta. Manca la firma. A pagina 312.'],
 ['@fx','drin'],['benito','Michele? Domani sei di mattina.'],['P','Pronto? Non sento… c’è vento… sono in galleria… in barca…']]},
marta:{t:'Lezione magistrale',s:[
 ['@scena',{P:[23,11,0]}],['@riga',12,1],['P','Allora. Corso obbligatorio: “Come si usa un Registro”. Modulo uno di quaranta: aprirlo.'],['@tieni','P','registro'],
 ['olesea','Scusa, da che lato si apre?'],['P','Ottima domanda. Ne parliamo nel modulo sette.'],['@emo','carlos','…'],['carlos','Zzz… sì, sì, muy interesante… zzz…'],
 ['norma','Io ho preso appunti. In triplice copia. Con indice analitico.'],['@emo','P','♥'],['P','Finalmente un’allieva.'],
 ['','L’esame finale lo supera solo Norma: trenta e lode. Gli altri sono rimandati a settembre.'],['denisa','Io ho preso otto! Con due ti!'],['P','…Dal modulo uno. Si ricomincia.']]},
olesea:{t:'Giorno cinque',s:[
 ['@scena',{P:[23,12,3],benito:[25,12,2],norma:[31,12,2]}],['benito','Olesea. In quattro giorni hai imparato i turni, i colleghi e un mostro. Da oggi non sei più “la nuova”.'],['@emo','P','♥'],
 ['P','Davvero? E chi è la nuova?'],['@va','norma',27,12],['norma','Buongiorno. La Direzione mi ha assegnata qui, in corsia. Per… riflettere.'],
 ['norma','Scusate, ma esattamente cosa dovrei fare adesso?'],['@emo','P','!'],['P','Tranquilla. Ti spiego tutto io. Prendi il taccuino.'],['@tieni','norma','registro'],
 ['P','Uno: “domani è tranquillo” è una bugia. Due: la chiave del corridoio non esiste. Tre: se Denisa ti offre il polo, è pollo.'],['norma','Lo metto a verbale.'],
 ['','Il taccuino di Olesea è oggi il manuale ufficiale dei nuovi arrivati. Con i disegnini.']]},
carlos:{t:'Una noche en el circo',s:[
 ['@scena',{P:[23,11,0]}],['@riga',12,1],['P','¡Buenas noches, Villa Mafalda! Bello vedervi tutti qui. Qualcuno anche in orario.'],
 ['P','Michele ha così tante malattie che lo studiano all’università. Per corrispondenza, perché non si presenta.'],['@emo','michele','…'],
 ['P','Gaia è talmente tirchia che respira solo quando paga il reparto.'],['gaia','Questa te la rivendo.'],
 ['P','E Norma! Norma ha creato un mostro. Come tutti gli uffici, ma il suo almeno si presentava alle riunioni.'],
 ['','Silenzio. Poi, dal fondo, un suono mai sentito prima in reparto.'],['@emo','elisa','♪'],['elisa','Ah. Ah. …Ah.'],['@emo','*','!'],['benito','Elisa ha RISO. Chiamate qualcuno. Anzi no, non rovinate tutto.'],
 ['@squat',2],['','Lo spettacolo replica ogni martedì. Ingresso libero, uscita difficile.']]},
anna:{t:'Conta finale',s:[
 ['@scena',{P:[23,12,0],antonello:[31,12,2],benito:[21,12,3]}],['@va','antonello',25,12],['antonello','Anna, hanno chiamato dalla sala operatoria. Ti rivogliono. Silenzio, porte pesanti, diciotto gradi.'],
 ['@emo','P','…'],['P','Silenzio. Diciotto gradi. Tutto al suo posto…'],['benito','La scelta è tua. Il tuo armadietto è il 12. Era. È.'],
 ['P','Un momento. Prima di uscire si fa sempre la conta.'],['@riga',11,0],['P','Undici colleghi. Una segretaria pentita. Un anestesista. Un Registro.'],
 ['P','Conta corretta. Non manca nessuno. …Se vado via, manca uno.'],['@emo','*','♥'],['P','Dite alla sala operatoria che resto qui. Ma abbassate quel termosifone.'],
 ['','Il giorno dopo, in Terapia Intensiva, ci sono diciotto gradi. Tutti in maglione. Nessuno protesta.']]},
chiara:{t:'Buongiorno, Antonello',s:[
 ['@scena',{P:[19,12,0],antonello:[29,12,2],elisa:[15,12,3],carlos:[14,12,3]}],['','Il reparto è in ordine. Il radar di Chiara, però, fa bip.'],['@va','antonello',21,12],['@emo','P','!'],
 ['antonello','Chiara, giusto? Ho saputo del mostro. Sei stata bravissima.'],['P','Ghhh.'],['carlos','Madre mía, si è bloccata. Qualcuno la riavvii.'],
 ['antonello','Stavo andando al distributore. Ti va un caffè?'],['@emo','P','♥'],['P','Sì. Cioè, forse. Cioè SÌ. Quale distributore? Questo? Il nostro? Bello.'],
 ['@parte','antonello',11,12],['@va','P',12,12],['@fx','boing'],['','Il distributore si mangia le tre monete e non dà niente. È il caffè più bello della sua vita.'],
 ['elisa','Hanno parlato quattro minuti. Di cialde. Una tortura.'],['@emo','antonello','♪'],['antonello','Domani stessa ora?'],['@emo','P','♥']]},
denisa:{t:'Pranzo per tutti',s:[
 ['@scena',{P:[23,11,0]}],['@riga',12,1],['@tieni','P','pollo'],['P','A tavola! Polo al forno, pene al sugo, polpete e una tora di mele!'],['@emo','*','♥'],
 ['alex','Sto piangendo. Non per la cipolla.'],['norma','Ho battuto a macchina il menù ufficiale, ricopiando con esattezza. Protocollato e inviato a tutta la clinica.'],
 ['marta','Norma… hai corretto le doppie, vero?'],['@emo','norma','…'],['norma','Si ricopia. Non si corregge. È il regolamento.'],['@emo','*','!'],
 ['@fx','drin'],['benito','È la Direzione. Hanno letto il menù. Vogliono… “chiarimenti sul primo piatto”.'],['P','Che chiarimenti? Sono pene! Al sugo! Le fano tuti!'],
 ['','Arrivano in quaranta, dalla portineria al terzo piano. Per curiosità. Restano tutti per il bis.']]}
};
const SEGRETO={t:'L’ispezione',s:[
 ['@scena',{P:[23,12,0]}],['@riga',11,0],['','Dodici turni. Dodici eroi. Un solo Registro. E una mattina, di nuovo, tranquilla…'],['@fx','drin'],['@emo','*','!'],
 ['benito','È la Direzione. L’ispettore è già nell’ascensore.'],['@fx','ruggito'],['@mostrino',14,12],
 ['','Le porte si aprono. È piccolo. Ha la cravatta. È… il MOSTRO DEL CAOS ORGANIZZATIVO!'],['norma','L’hanno assunto. Contratto a tempo indeterminato. Ha più ferie di me.'],['@mostrino',20,12],
 ['','Il Mostro guarda il leggio. Il Registro è dritto. Guarda il corridoio. Neanche un foglio a terra. Tira fuori un timbro.'],['@fx','timbro'],['@emo','*','♥'],
 ['','“APPROVATO.” Poi arrossisce e chiede se può restare per la foto.'],['julia','Tutti vicini! Ricci in luce, pance in dentro!'],['elisa','Una. Sola. Foto.'],['@flash'],['@fx','su'],
 ['michele','È venuta mossa. È colpa della tosse.'],['norma','Signori… il Registro è pieno. Non c’è più nemmeno una riga libera.'],['@emo','*','…'],['norma','Bisogna aprirne un SECONDO.'],['@fx','ruggito'],
 ['','Grazie per aver giocato con tutti e dodici. Villa Mafalda è in buone mani. Più o meno.']]};
