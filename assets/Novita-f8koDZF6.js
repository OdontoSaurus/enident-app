import{ap as e,bp as t,ip as n,op as r,rp as i}from"./index-ByhErg3O.js";import{p as a}from"./hooks-BUI8lkuW.js";import{l as o,p as s}from"./ui-CLc0Boul.js";import{t as c}from"./jsx-runtime-BVQXJMCF.js";var l=`# Novità di Enident

Le novità di ogni versione del client desktop, dalla più recente. Sono mostrate nell'app
(pagina "Novità") e diventano le note di rilascio e dell'aggiornamento automatico.

Le voci nuove vanno sotto "Non rilasciato": \`npm run release -- X.Y.Z\` le assegna alla
versione X.Y.Z con la data del giorno. Si scrive per chi usa l'app, non per chi la sviluppa.

## [Non rilasciato]

## [2.6.0] - 2026-12-30

### Novità

- Sistema Tessera Sanitaria: nella Contabilità la scheda «Sistema TS» per inviare le fatture in blocco, con le scadenze, i conteggi per stato, la conferma prima di partire, l'avanzamento, i motivi degli scarti e delle esclusioni con cosa fare; nella fattura l'esito e gli invii con l'ora. Da una copia di prova di Enident non parte nessuna fattura verso il Sistema TS vero.
- Sistema Tessera Sanitaria: le fatture vere si inviano solo con l'ambiente «produzione» (con «prova» Enident si ferma e lo spiega). Le fatture importate dal vecchio gestionale pagate dal 2026 si possono inviare. Dopo l'invio Enident legge da solo l'esito (accolta, con segnalazioni, scartata); una fattura scartata, corretta, si può rimandare.
- Studi accreditati o convenzionati con il SSN: in Impostazioni → Dati fiscali, sezione Sistema Tessera Sanitaria, l'interruttore «Studio accreditato o convenzionato con il SSN» con i codici di Regione, ASL e struttura. Le spese partono al Sistema TS come struttura (il modo di pagamento non si comunica), la scheda «Sistema TS» dice come partono e sulle fatture compare la dicitura dell'accreditamento, che si cambia o si spegne dal modello «Fattura», sotto i dati dello studio o in fondo.
- Incassi: con il bollo addebitato al paziente la casella «L'importo comprende 2,00 € di bollo» (proposta da sola, per esempio per 502 €): 500 € vanno sulle prestazioni e 2 € sul bollo, e la fattura esce da 500 € + 2 € = 502 € senza domande. Anche nella correzione dell'incasso e nell'assistente.
- Fatture: la scelta del bollo non coperto dall'incasso («già compreso», «si aggiunge», «senza incassare») è in alto nella finestra, con il totale, prima dell'anteprima e dell'emissione; «già compreso» funziona anche con più righe, con gli importi per prestazione e con più incassi. Il bollo compreso in più incassi non si conta due volte: quello in più torna sulle prestazioni o resta credito.
- Fatture: con «Il bollo è già compreso» la riga e la prestazione mostrano subito l'importo che verrà emesso (500,00 invece di 502,00); se l'incasso ha saldato esattamente il residuo o delle rate intere, la scelta proposta è «Il bollo si aggiunge».
- Anamnesi firmata: con «Modifica avvisi» si cambiano gli avvisi per lo studio (rischio, gravità, testo, rischio parodontale, anche dei singoli farmaci) senza toccare le risposte; l'anamnesi resta firmata e valida, il PDF firmato non cambia e compare «Avvisi modificati il … da …».
- Anamnesi: nella domanda dei farmaci il tasto N spunta «Nessun farmaco» e S porta alla ricerca del farmaco.
- PDF dell'anamnesi: niente più il testo degli avvisi sotto le risposte (resta la riga colorata); i farmaci stanno sulla riga della domanda, separati da una virgola, con il nome di quelli a rischio evidenziato con il colore della gravità.
- Anamnesi: nel PDF gli avvisi «Informazione» non sono più evidenziati (né in legenda); «Attenzione» e «Grave» come prima.
- Modelli dei documenti: la dimensione del testo «Molto piccolo» (8 punti), per anamnesi, preventivi, fatture e prescrizioni.
- Promemoria del giorno: se qualcuno ha il numero non funzionante su WhatsApp, Enident li elenca con ora e numero e propone «Invia solo agli altri», «Prova con tutti» o «Annulla»; nell'invio a un solo paziente la domanda dice nome e numero.
- Prova gratuita: chi si registra prova per 14 giorni il programma completo (piano Enident, uno studio), con un uso limitato dell'assistente (150 richieste) e della dettatura online e dell'ascolto della visita (60 minuti), che durante la prova richiedono l'email confermata. Le prove già in corso non cambiano.
- Fine della prova: al posto delle sezioni non comprese un messaggio spiega che i dati sono conservati, che il titolare può scaricare l'esportazione completa e a chi scrivere per continuare; lo dicono anche le email. L'esportazione dello studio comprende cartella clinica, contabilità, fatture con i PDF e gli altri moduli.
- Piani di cura: nella finestra «Contabilità» del piano, accanto alle cifre, il pulsante «Cambia totale» (lo stesso di «Modifica il piano»). Dopo «Applica» un avviso ricorda che il piano va salvato, con il suo «Salva».

### Correzioni

- Stampa dei PDF (fatture con più copie, e gli altri documenti stampati dall'app, dal browser e dal tablet): niente più fogli bianchi tra una copia e l'altra; ogni pagina esce intera su un foglio, del formato del documento.
- Per l'assistenza: un controllo dei documenti dell'anno da comunicare al Sistema Tessera Sanitaria.
- Sistema Tessera Sanitaria: il file inviato segue lo schema ufficiale anche per cancellazioni e note di credito, con il tipo di spesa degli odontoiatri, il bollo in una voce a parte e la natura IVA del regime. Prima dell'invio Enident controlla pagamento, tracciabilità, codice fiscale, partita IVA, intestatario e numero, e spiega cosa manca.
- Sistema Tessera Sanitaria, per l'assistenza: lettura degli esiti degli invii (documenti accolti, scartati e con segnalazioni) e uno script per provare l'invio nell'ambiente di test ufficiale, provato con tutti i casi (inserimento, variazione, cancellazione, nota di credito, bollo, forfettario, scarti).

## [2.5.0] - 2026-12-26

### Correzioni

- Per l'assistenza: strumenti interni per provare le novità su dati di prova.

## [2.4.0] - 2026-12-20

### Novità

- Assistente: lavora sui richiami come dalla scheda «Da richiamare». «Chi devo chiamare oggi?», «i miei richiami», «i richiami di questa settimana di chi non si è presentato» rispondono con l'elenco e aprono la scheda con gli stessi filtri. Su un richiamo puoi dire «aprilo», «scrivi: non risponde», «richiamalo tra una settimana», «priorità alta», «assegnalo a me», «segna fatto» o «non serve più», «riaprilo», «mettilo in lista d'attesa». Ogni modifica va confermata, con le stesse regole dell'app, e quasi tutto si annulla con «annulla».
- Agenda: eliminando un blocco, una chiusura o un'assenza (anche riaprendo giorni nel calendario annuale), o accorciandolo, Enident mostra gli appuntamenti che quel blocco aveva segnato «da spostare» e ancora da spostare, con le caselle spuntate: «Elimina il blocco e non spostare più gli appuntamenti» toglie loro il segno, «Elimina il blocco» lo lascia (per la modifica «Salva il blocco …»). Gli appuntamenti segnati a mano o da altri blocchi non compaiono.
- La voce «Non serve più» degli appuntamenti da spostare ora si chiama «Non spostare più».
- Da richiamare: la finestra del richiamo è più chiara. In alto «Creato automaticamente il …» o «Creato il …»; il motivo dei richiami nati da soli («Ha risposto NO», …) è un'etichetta sopra il campo «Motivo»; le note del richiamo vengono prima dell'appuntamento desiderato, il cui campo ora si chiama «Note dell'appuntamento desiderato».
- «Da richiamare il» è sempre pieno: un richiamo nuovo parte da oggi, quelli nati da soli hanno il giorno in cui sono nati, quelli di prima senza data hanno preso il giorno della loro creazione; il pulsante «Subito» non c'è più.

### Correzioni

- Anamnesi: il modulo vuoto da compilare a penna torna a stare in una pagina anche con la domanda dei farmaci (la tabella Farmaco/Motivo) e la carta intestata con il logo: spazi tra le domande e righe per scrivere un po' più strette, il testo resta della stessa grandezza.
- Schede parodontali: nel grafico la linea del sondaggio e del margine non si interrompe più dove una casella è vuota, ma unisce i valori vicini (anche tra un dente e l'altro); si interrompe solo ai denti mancanti. Così si vede la linea anche sul lato palatale delle schede importate dal vecchio gestionale, che hanno un solo valore per dente. Vale anche per la scheda precedente, il confronto e la stampa.

## [2.3.0] - 2026-12-19

### Novità

- Anamnesi: nelle domande del questionario la casella «Solo per pazienti donne». Con i pazienti di sesso maschile la domanda non compare nella compilazione, nel foglio da firmare e nel modulo vuoto, e non conta tra le domande senza risposta; nel questionario predefinito è già accesa su «È in stato di gravidanza?».
- Elenco dei pazienti: il simbolo del filtro è sulla riga della barra di ricerca, a destra.
- Chiusure dello studio e assenze degli operatori (Impostazioni, anche dal calendario annuale): se nei giorni scelti ci sono già appuntamenti, Enident li elenca giorno per giorno e propone di segnarli «da spostare», con il motivo «Chiusura dello studio» o «Assenza dell'operatore».
- Amministrazione: esportazione anonima dei dati economici dei due studi (prestazioni, appuntamenti, preventivi, incassi e listino in CSV, con un LEGGIMI), senza nomi né dati personali dei pazienti, per l'analisi economica.

### Correzioni

- La scheda di alcuni pazienti (per esempio con l'indirizzo sistemato o dal vecchio gestionale) diceva «Modifiche non salvate» appena aperta e chiedeva di salvare cambiando scheda, senza nessuna modifica.

## [2.2.2] - 2026-12-19

### Correzioni

- Sondaggi parodontali del vecchio gestionale (comando dell'assistenza): si leggono anche le note con «B» al posto di «V», la recessione scritta «RECESSIONE V3», «REC,VEST 2mm» o «R 2 mm», la recessione palatale/linguale (nel margine del sito palatale) e le forcazioni «FORC V=3°/D=2°» e «F.M»/«F.D».

## [2.2.1] - 2026-12-19

### Correzioni

- Sondaggi parodontali del vecchio gestionale (comando dell'assistenza): le note dello stesso dente con la stessa data non creano più due schede quasi uguali nello stesso giorno. Le copie identiche valgono come una nota sola (e si eliminano tutte); tra note diverse entra la più recente e l'altra resta nel diario da guardare.

## [2.2.0] - 2026-12-18

### Novità

- Agenda: un blocco creato, modificato o incollato sopra appuntamenti già presi propone di segnarli «da spostare» (ognuno con la sua casella, spuntata di serie; motivo «Blocco in agenda: …»), oppure di salvare il blocco senza segnarli, oppure di annullare. Blocco e segni si salvano insieme.
- «Collega prestazioni» (nella scheda dell'appuntamento e mentre lo si crea) propone solo le prestazioni dei piani accettati, con la riga «Si possono collegare solo le prestazioni dei piani accettati.» in cima e «Nessuna prestazione da collegare: il paziente non ha piani accettati.» se non ce ne sono; anche «Prenota» dalle righe si usa solo nei piani accettati. Le prestazioni già collegate restano.
- Anamnesi, «Stampa modulo vuoto»: più compatto, un questionario di una ventina di domande sta in una pagina (caselle Sì/No sulla stessa riga della domanda, una riga per le note, due per le domande aperte, tre per i farmaci); data e firma non finiscono mai da sole su una pagina nuova.
- Sondaggi parodontali del vecchio gestionale (comando dell'assistenza): si leggono anche la recessione vestibolare, la mobilità scritta con «°» o da sola, le forcazioni con grado e lato, e il lato palatale o linguale scritto con l'altra lettera; le note dei restauri («P4 A2») si ignorano. Meno note restano da guardare a mano.
- Serie delle fatture: in Impostazioni → Dati fiscali si creano serie con un prefisso o un suffisso («A220», «331P») e un contatore proprio che riparte ogni anno, partendo dal numero che si vuole; la predefinita è proposta nelle fatture nuove e con più serie si sceglie dal menu. Il numero di una fattura in una serie si scrive senza l'anno, con la data, su PDF, elenchi, esportazioni, Sistema TS e nel riferimento delle note di credito. Ricevute occasionali, note di credito e fatture già emesse non cambiano.
- Nel dettaglio dell'appuntamento ogni promemoria dice anche data e ora dell'invio («Inviato a mano · WhatsApp · 17/12/2026 alle 18:32»); per un invio non riuscito l'ora dell'ultimo tentativo.
- «Promemoria del giorno»: chi l'ha già ricevuto si può spuntare per mandarglielo di nuovo, con «Seleziona tutti» in cima e una conferma prima dell'invio.
- Piani di cura: nel piano in bozza una o più prestazioni si possono già segnare «Non eseguire»; in un piano accettato più rinunce salvate insieme chiedono una sola conferma del preventivo.

### Correzioni

- Documenti e modelli (consensi, documenti liberi, documenti dell'assistente): le righe lasciate vuote nell'editor restano anche nel PDF, ognuna alta come una riga di testo, anche in cima alla pagina e dopo un'interruzione di pagina. I PDF già salvati non cambiano.

## [2.1.0] - 2026-12-18

### Novità

- **Sondaggi parodontali del vecchio gestionale nelle schede** (prompt 407–408). I sondaggi arrivati dal vecchio gestionale come note del diario sul dente («M=2 V=8 D=10 P=6 MOB. GRADO 1») diventano schede parodontali completate, una per sondaggio; le note lette con sicurezza si tolgono, le altre restano da guardare. Lo fa l'assistenza con un comando, dopo una prova a secco.
- **Filtro dell'elenco dei pazienti** (prompt 408). Al posto della fila «Liste» c'è il simbolo del filtro accanto a «Tutti / Da completare»: liste a mano e con filtri da spuntare, le condizioni delle liste con filtri («tutte» o «almeno una»), il numero dei filtri sul simbolo, quanti pazienti trova, «Togli i filtri» e «Salva come lista».
- **Farmaci accesi** (prompt 399). Dal 16 dicembre 2026 l'elenco dei farmaci dello studio e la domanda «Farmaci» delle anamnesi sono disponibili per tutti gli studi; il capitolo «Farmaci» è nella guida pubblicata su enident.it/guida e l'assistente vi rimanda.

- **Agenda col dito: blocchi e intervalli più lunghi** (prompt 401). Sul telefono e sul tablet, tenendo il dito premuto su uno spazio libero dell'agenda e staccandolo si apre il menu dello spazio, con **Nuovo appuntamento**, **Nuovo blocco qui** e la nota del giorno: dal telefono ora si creano anche i blocchi. Dopo la pressione, trascinando il dito in giù senza staccarlo si sceglie un intervallo più lungo, a passi del passo dell'agenda (in su si accorcia), e vicino al bordo l'agenda scorre da sola; staccando, l'appuntamento o il blocco hanno già inizio e fine. Uno scorrimento normale scorre l'agenda come prima; col mouse non cambia nulla.
- **Documenti e consensi su misura dall'assistente** (prompt 402). «Prepara un consenso per l'estrazione del 36 per Rossi, che prende anticoagulanti»: l'assistente parte dal modello dello studio più adatto (o scrive il testo da zero), tiene conto di anamnesi, farmaci e piano di cura se puoi leggerli, mette i dati del paziente come variabili e apre la bozza nell'editor, non salvata. La controlli, la correggi e la salvi tu tra i documenti del paziente; poi, se gestisci i modelli, l'app propone di salvarla anche come modello, senza i dati del paziente.
- **Diciture della fattura nel modello Fattura** (prompt 403). I testi stampati in fondo alle fatture (esenzione IVA, regime forfettario, imposta di bollo, marca da bollo, prestazione occasionale, ritenuta d'acconto, riga dell'acconto) si modificano ora in Impostazioni → Modulistica documenti → Documenti, nel modello della fattura, invece che nei Dati fiscali. Sotto ogni testo una nota grigia dice quando compare; l'anteprima del modello le mostra tutte, con la nota, mentre nella fattura vera compaiono solo quelle del caso, senza nota. I testi già personalizzati restano; le fatture già emesse non cambiano.
- **Modulo di anamnesi vuoto da compilare a penna** (prompt 404). Nella scheda Anamnesi del paziente, accanto a «Nuova anamnesi», «Stampa modulo vuoto» apre l'anteprima del PDF da stampare: il modello «Anamnesi» della Modulistica con i dati del paziente e la data di oggi già scritti, le domande del questionario (scelto tra quelli attivi se sono più di uno) con le caselle Sì/No, le righe per scrivere e la tabellina dei farmaci, la data e la firma in fondo. Non si salva nessuna anamnesi.

- **Copie della fattura** (prompt 406). In Impostazioni → Dati fiscali c'è **Copie da stampare** (da 1 a 5, all'inizio 2): premendo **Stampa** su una fattura, una ricevuta occasionale o una nota di credito escono quelle copie, identiche, nell'app, nel browser e sul tablet. Il PDF salvato, scaricato o mandato al paziente resta una copia sola.
- **Riga degli appuntamenti nella scheda del paziente** (prompt 406). Nel tab «Appuntamenti» ogni appuntamento sta su una riga: a sinistra data e ora, operatore e tipo, e le note su una riga sola (con «…» se non entrano, il testo intero passando il mouse); a destra, sempre in fondo, le prestazioni collegate, l'attesa e lo stato. Sul telefono la riga si divide in due, con le note sotto.

### Correzioni

- **Avvisi dei farmaci più corti** (prompt 400). Il testo proposto per l'avviso di un farmaco nell'anamnesi è solo il nome, «Coumadin (warfarin)» o il principio attivo, senza la famiglia: gli avvisi in testa alla scheda del paziente e in agenda restano brevi. Il testo si può sempre cambiare; le anamnesi già compilate restano come sono.
- **Niente numero di pagina nei PDF** (prompt 406): in fondo ai documenti stampati (fatture, preventivi, piani di cura, anamnesi, consensi e gli altri) non c'è più «Pagina 1 di 1».
- **«Da completare» solo quando serve** (prompt 406): nell'elenco dei pazienti le schede «Tutti» e «Da completare» compaiono solo se c'è almeno un paziente da completare.

## [2.0.32] - 2026-12-16

### Novità

- **Nome sui documenti dello studio** (prompt 391). In Impostazioni → Studio c'è il **Nome sui documenti**: è il nome che compare su PDF, messaggi, email e pagine per i pazienti, mentre il nome dello studio resta solo dentro l'app. Si chiede creando uno studio; per gli studi che non l'hanno ancora vale la denominazione fiscale e, senza dati fiscali, il nome interno, con un avviso in Impostazioni → Studio. Prescrizione al laboratorio e fattura non ripetono più l'intestazione: lo studio è nel riquadro «Mittente».
- **Nota dal disegno del piano e «Da incassare»** (prompt 390). Nel piano aperto, il menu di una prestazione sul disegno ha **Aggiungi nota alla prestazione**, con la stessa finestra della riga. Nell'elenco dei piani un'etichetta gialla **Da incassare** segnala i piani con una parte eseguita ancora da pagare.
- **Editor dei modelli più comodo** (prompt 392 e 393). **＋ Testo sopra / sotto** su tabelle e parti facoltative; il tasto Tab inserisce uno spazio fisso di 1,25 cm (anche nel PDF); Esc esce dal testo senza chiudere la finestra; la barra degli strumenti sta su una riga (Stile, Grandezza e Immagine a icona, pulsanti più grandi sul touch). Nei modelli di fattura, ricevuta e prescrizione le righe dell'intestazione sono nascoste, con il rimando a Emittente/Mittente.
- **Scheda del paziente, tab «Appuntamenti»: note e prestazioni sulla riga** (prompt 396). Le note dell'appuntamento compaiono sulla riga, in grigio dopo gli altri dati, e vanno a capo solo se non entrano (mai troncate). Con i piani di cura, gli appuntamenti con prestazioni collegate hanno l'icona del dente con il loro numero: passandoci sopra si leggono nome, dente o zona e stato; il clic apre l'appuntamento come la riga. Nella scheda dell'appuntamento il clic sul nome di una prestazione collegata porta al suo piano di cura.
- **WhatsApp con Meta: stato e registrazione del numero** (prompt 394). In Impostazioni → Promemoria → WhatsApp, sotto «Numero collegato», lo stato del numero letto ogni volta da Meta: collegato, in sospeso, verifica, nome visualizzato (approvato, in revisione…) e qualità; se Meta non risponde la pagina si apre lo stesso. Un numero verificato ma non registrato sulla Cloud API (aggiunto da WhatsApp Manager) si registra con **Registra il numero** e il PIN di 6 cifre della verifica in due passaggi, che Enident non salva; un numero non verificato rimanda a WhatsApp Manager. URL del webhook e token di verifica compaiono anche sotto le credenziali dopo «Salva e verifica». Nella guida il paragrafo «Un secondo numero nello stesso account WhatsApp» (un altro studio dello stesso titolare: cambia solo il Phone Number ID) e il problema «Numero in sospeso su Meta».

### Correzioni

- **Pulizia delle note importate, più forme riconosciute** (prompt 388 e 389). Il comando che toglie dalle note le radiografie e le prestazioni già scritte nelle «Ultime prestazioni» riconosce più modi di scrivere le date e più sigle insieme, toglie solo il pezzo lasciando il resto del testo, e tratta le radiografie fatte fuori come le altre; «da fare» e «da guardare» restano sempre. Lo lancia lo studio Enident dopo l'aggiornamento.
- **Creazione di uno studio dall'app precedente** (prompt 397): un'app 2.0.31 ancora installata può creare uno studio anche senza il nome sui documenti (vale il ripiego con l'avviso in Impostazioni → Studio).
- **WhatsApp con Meta sulla versione nuova della Graph API** (prompt 395): Enident parla con Meta con la versione v27.0 invece della v21.0, che Meta toglie il 21 gennaio 2027. Per chi usa l'app non cambia nulla; un messaggio di un paziente che arriva senza il numero (con un nome utente WhatsApp) non dà più problemi.
- **WhatsApp di prova con Meta** (prompt 394): senza un modello preferito approvato, o con il numero non collegato, il pulsante è spento e dice perché, invece di un errore di Meta sulla finestra di 24 ore.
- **Modelli WhatsApp con l'invio spento** (prompt 394): in Impostazioni → Promemoria → Template → WhatsApp i modelli si vedono, si aggiornano e si segnano come preferiti anche prima di accendere l'invio, con l'avviso che nessun messaggio parte finché non lo accendi.

## [2.0.31] - 2026-12-13

### Novità

- **Farmaci nelle anamnesi** (prompt 385, dietro il flag «farmaci»). Nei questionari c'è il tipo di domanda **Farmaci**: chi compila cerca i farmaci nell'elenco dello studio (per principio attivo o nome commerciale), sceglie o scrive il motivo, li mette in ordine o li toglie, oppure spunta «Nessun farmaco». Un farmaco che manca si aggiunge al volo (arriva «da controllare») e un motivo nuovo entra tra i motivi del farmaco. Sotto ogni farmaco c'è l'avviso, come nelle domande Sì/No: «Rischio» parte già spuntato con la gravità del farmaco o della sua famiglia (attenzione o grave) e un testo proposto («Anticoagulanti: Coumadin (warfarin)»), che si possono cambiare o togliere. Gli avvisi dei farmaci compaiono in testa alla scheda del paziente, nei PDF del piano e della scheda di visita e nel documento dell'anamnesi, dove la domanda ha l'elenco «farmaco — motivo». Le anamnesi compilate prima restano com'erano: il testo libero di una domanda diventata «Farmaci» resta visibile come promemoria. Nell'elenco dei farmaci si parla ora di **principio attivo** (non più di molecola); le associazioni sono voci a sé con il «+» («Amoxicillina+Acido clavulanico») e si trovano cercando uno solo dei principi attivi; l'elenco di partenza ha le associazioni più comuni (quasi 300 voci). L'assistente cerca un farmaco nell'elenco dello studio.
- **Richiami «Con appuntamento», completamento** (prompt 384). Se l'appuntamento collegato salta, il richiamo torna da fare e lo dice chiaramente nella lista, nel richiamo e nella scheda del paziente («Non si è presentato all'appuntamento del …», «Appuntamento del … annullato» o «… eliminato»), con quanti ne sono saltati e il loro elenco; dal richiamo **Prendi un altro appuntamento** (si collega da solo) o **Appuntamento già dato**, e nei filtri «Solo quelli tornati da fare dopo un appuntamento saltato». Gli appuntamenti collegati già passati senza esito stanno in cima alla sezione «Con appuntamento», contati («1 da segnare»), con **Venuto** e **Non presentato**. Accettando una richiesta online i richiami nati da soli si collegano al nuovo appuntamento; per quelli messi a mano la richiesta avvisa e poi chiede se collegarli; la stessa domanda arriva dopo Copia e Incolla in agenda. Nel report dei richiami gli appuntamenti collegati saltati.
- **Elenco dei farmaci dello studio** (prompt 383, dietro il flag «farmaci»). In Impostazioni → Farmaci l'elenco delle molecole con famiglia, livello di attenzione (nessuno, attenzione, grave: della famiglia, modificabile sulla singola molecola), nomi commerciali e motivi dell'assunzione. Ricerca per molecola o nome commerciale, filtri per famiglia e «da controllare», gestione delle famiglie, elenco di partenza di circa 250 molecole (ripetibile, senza doppioni), copia in un altro studio dello stesso titolare, esportazione in Excel. I farmaci aggiunti al volo dalle anamnesi arrivano «da controllare»: si confermano o si uniscono a uno esistente.
- **Assistente: piani di cura con listino, tipologia e medico** (prompt 382). Quando l'assistente crea un piano usa il listino (e la fascia), la tipologia e il medico che dici; quelli che non dici restano come quando crei il piano a mano, e nella scheda di conferma li leggi tutti («di serie» accanto a quelli non detti). Una prestazione che non è nel listino del piano si prende da un altro listino dello studio (mai da uno disattivato), con il listino e il prezzo scritti nella scheda; se è in più listini l'assistente ti chiede quale. Un nome che non esiste o vale per più di uno: l'assistente te lo dice e ti propone le scelte.
- **Richiami «Con appuntamento»** (prompt 380). Un richiamo per cui il paziente ha un appuntamento non va più richiamato e non va perso: esce da quelli da fare e sta a parte, nella sezione **Con appuntamento** (con data, ora e il link all'appuntamento). Quando il paziente viene si chiude da solo come fatto («Venuto il …»); se l'appuntamento è annullato, non presentato o eliminato torna tra quelli da fare, con una nota; se è solo spostato resta collegato. Si collega con **Prendi appuntamento** (prima «Crea appuntamento»), con **Appuntamento già dato** scegliendo un appuntamento futuro del paziente, oppure rispondendo alla domanda che l'app fa quando si prende un appuntamento a un paziente con richiami aperti («No» è la risposta già scelta). **Scollega** lo rimette tra quelli da fare. Anche la scheda del paziente e il report dei richiami mostrano i richiami con appuntamento.
- **Finestra delle fasi più sicura** (prompt 379). Nella finestra dello stato di una prestazione con le fasi, il pulsante in fondo è **Fatto**: chiude la finestra tenendo le fasi cambiate, con un riepilogo («1 fase segnata eseguita: resta da salvare il piano»), e non esegue nient'altro; anche Invio non esegue nulla. «Tutta la prestazione» è in una sezione chiusa, **Segna tutta la prestazione**, senza nulla di scelto, con un pulsante dal nome esplicito («Segna tutta eseguita», «Riporta a da eseguire»). Le prestazioni senza fasi restano come prima.
- **Scheda parodontale più comoda da compilare** (prompt 378). Spazio (sanguinamento), P (placca) e S (essudato) valgono per il sito evidenziato, prima o dopo aver scritto il numero, senza spostare il cursore; gli stati si segnano e si tolgono anche con un clic o un tocco sulla loro casellina sotto il sito. Nell'arcata inferiore il vestibolare ora sta sopra e il linguale sotto, sullo schermo e nella stampa, e si compila dal 48 al 38 in vestibolare e poi dal 38 al 48 in linguale. Le frecce ← → seguono lo schermo anche nelle righe palatali e linguali, ↑ ↓ passano tra sondaggio e margine, Tab e Maiusc+Tab vanno avanti e indietro nell'ordine di sondaggio.
- **Relazioni sotto il nome del paziente** (prompt 371). In alto nella scheda, sotto il nome e il numero di cartella, compaiono le relazioni con gli altri pazienti («Figlio/a di Rossi Mario · Coniuge di Bianchi Anna»), in tutte le schede: le prime tre e, se sono di più, «+N altre». Un clic porta al riquadro «Relazioni» in fondo alla scheda, dove si aggiungono e si tolgono. Senza relazioni non compare nulla. Le etichette delle liste stanno sulla stessa riga, dopo le relazioni, e si va a capo solo quando lo spazio finisce (prompt 373).
- **Liste di pazienti accese** (prompt 370). Dal 10 dicembre 2026 le liste di pazienti, con i filtri e il messaggio a tutta la lista, sono disponibili per tutti gli studi; il capitolo «Liste» è nella guida pubblicata su enident.it/guida.
- **La barra dell'agenda su una riga sola** (prompt 376). «Oggi», le frecce, la data, «+ Nuovo appuntamento», la vista, «Stampa», «Promemoria del giorno» e «In sospeso» stanno su una riga anche su schermi di 1100–1400 px: quando lo spazio non basta «Stampa», «Promemoria del giorno» e «In sospeso» diventano icone (il nome passando sopra) e la data si accorcia; «Oggi» è colorato quando stai guardando oggi, senza l'etichetta a parte. Più spazio per gli appuntamenti.
- **Testata del paziente più bassa** (prompt 376, prova). Accanto alla foto (che non cambia) nome, nascita, cartella, relazioni e liste, con «+ Nuovo appuntamento», «Aggiungi alla lista d'attesa» e un piccolo «Ascolta la visita» sulla stessa fascia (se non è disponibile, il motivo passando sopra). Le note in al massimo due righe con «mostra tutto», le ultime prestazioni accanto; gli avvisi dell'anamnesi e «Da firmare» sulla stessa riga, «Da firmare» accorciato («4 documenti», l'elenco passando sopra o con un clic). Le schede del paziente iniziano entro un terzo dello schermo.
- **Ritocchi della barra dell'agenda e della testata del paziente** (prompt 377). La barra dell'agenda si accorcia un pezzo alla volta (prima la data, poi Stampa, Promemoria del giorno e In sospeso come icone) e torna indietro nello stesso ordine. «Ascolta la visita» è alto come i pulsanti accanto; spento è solo grigio, con il motivo passandoci sopra (sul telefono, toccandolo).
- **La foto del paziente dal tondino** (prompt 377). Un clic sulla foto (o sulle iniziali) apre la finestra per aggiungerla, cambiarla, ricentrarla e ingrandirla senza ricaricarla, o toglierla; al passaggio del mouse compare una matita. Spariti i link sotto la foto.
- **Il piano in alto si apre con un clic** (prompt 377): una finestra con cosa comprende il piano, la fine della prova e il contatto di Enident (con l'abbonamento dall'app acceso porta alla pagina Abbonamento).

### Correzioni

- **Avviso della prova gratuita solo ai titolari** (prompt 375). Chi lavora nello studio di un altro (per esempio la segreteria) non vede più in alto «Prova gratuita: mancano … giorni»: la prova del suo account non conta nello studio in cui lavora, dove valgono piano e avvisi del titolare. Al titolare l'avviso resta com'era.
- **Fattura intestata a un genitore o tutore** (prompt 375). Come per il paziente, sotto la scelta compare il riepilogo con nome, codice fiscale e indirizzo del genitore o tutore scelto, e cambia quando se ne sceglie un altro.
- **Tutti i richiami futuri nella scheda del paziente** (prompt 375). Il tab «Richiami» mostra, sotto quelli da fare adesso, tutti i richiami più avanti in ordine di data, ben leggibili e ognuno con «Apri»; prima ne compariva uno solo, in grigio chiaro.
- **Note sullo schema nella vista «Sigle»** (prompt 375). I pallini delle note stanno accanto al dente e sulla linea della zona, come nella vista «Disegni», con lo stesso clic; non più tutte in una riga sopra lo schema.

## [2.0.30] - 2026-12-10

### Novità

- **Liste con filtri** (prompt 367, con le liste di pazienti, in preparazione). Una lista si può riempire da sola: i pazienti che rispettano le condizioni scelte (età, sesso, comune, paziente attivo, cartella creata, ultimo appuntamento, nessun appuntamento futuro, appuntamento nel periodo, prestazione eseguita o da rifare, stato del piano, preventivo non accettato, saldo da pagare, richiamo scaduto, presenza in un'altra lista), con «tutte» o «almeno una», il numero aggiornato mentre si costruisce, gli esclusi a mano da rimettere dentro; Excel, stampa e messaggio a tutta la lista come per le liste a mano.
- **Messaggio a tutta la lista** (prompt 366, con le liste di pazienti, in preparazione). Dalla pagina di una lista: il canale si sceglie ogni volta (WhatsApp, SMS, email), il testo è un modello preparato in Impostazioni → Promemoria → Template → «Messaggi alle liste» (email e SMS; i modelli WhatsApp si segnano «per le liste»); chi non può riceverlo resta escluso con il motivo, il riepilogo dice quanti messaggi e quanti SMS partono, l'esito è in Comunicazioni.
- **Liste di pazienti** (prompt 365, in preparazione: spente finché non si accendono). Liste a mano con nome e colore, solo per lo studio: la pagina «Liste» dalla barra laterale (pazienti con cartella, telefono e data di aggiunta, esporta in Excel, stampa con l'intestazione dello studio), le etichette colorate nella scheda del paziente con la scelta delle liste, il filtro per liste nell'elenco dei pazienti. Di serie le vedono e le modificano titolare e amministratori; agli altri le dà il titolare con i permessi.
- **Esecuzioni mai bloccate dall'odontogramma** (prompt 364). Un'otturazione o una frattura su un dente con impianto e corona ora è ammessa (si ripara la corona). Se l'esito di una prestazione eseguita non può stare con lo stato del dente, invece dell'errore si apre una finestra: «Lascia lo stato attuale» (proposta, la prestazione si segna eseguita senza toccare l'odontogramma), «Sostituisci lo stato» (dopo una conferma che dice quale stato si toglie e quale si mette) o «Annulla». Vale nel piano, anche con più prestazioni nello stesso salvataggio, nella seduta, nelle fasi e con l'assistente.
- **PDF sul tablet e sul telefono:** piani di cura, fatture, consensi, diario e gli altri PDF si vedono dentro Enident anche da Chrome su Android e da Safari su iPhone e iPad, con tutte le pagine una sotto l'altra e lo zoom con due dita; **Stampa** apre la stampa del sistema con il solo documento. Prima il tablet mostrava un riquadro grigio con «Apri» e scaricava il file da solo.
- **Il pulsante tondo dell'assistente si sposta:** se copre qualcosa, trascinalo in su o in giù lungo il bordo destro, con il mouse o con il dito; cambiando pagina torna al suo posto.

- **Chi ha eseguito la prestazione, nella stampa del piano:** lo stato dice anche l'operatore, con il titolo: «Eseguita il 03/02/2026 da Dott.ssa …», «In corso dal 01/12/2026 da Dott. …», anche in bianco e nero.

### Correzioni

- **Guida dell'assistente:** non dice più che l'assistente è solo sul computer: c'è anche sul telefono.
- **Scheda del paziente, barra «Salva»:** non resta più mezza nascosta sotto le schede. Con modifiche da salvare (o per un paziente nuovo) sta ferma subito sotto le schede, intera; senza modifiche scorre via con la scheda. Lo stesso per «Modifiche in sospeso» del piano di cura.

## [2.0.29] - 2026-12-09

### Novità

- **Dal telefono si fa tutto:** piani di cura (nuovo piano, righe, stati anche di più righe, prezzi, sede, fasi, sedute, preventivi e accettazione), odontogramma, diario, schede cliniche e parodontale, documenti e consensi, ordini al laboratorio, magazzino, impostazioni dello studio (anche da Altro) e assistente, a tutto schermo. Prima molte parti erano in sola lettura sul telefono: ora decidono solo i permessi, e un comando disattivato dice il motivo vero (non più «Non hai il permesso…» al titolare). Nell'agenda del telefono «Da spostare» si sposta e «Prenota» da un piano apre il modulo con le prestazioni.
- **Con il dito:** tenendo premuto si apre il menu del tasto destro (anche su iPhone); «Più denti» sopra l'odontogramma aggiunge denti alla selezione come Ctrl+clic; i menu restano dentro lo schermo, scorrono se sono lunghi e hanno voci più alte da toccare, con il motivo delle voci disattivate scritto sotto.

- **Documenti dai modelli:** in Impostazioni → Modulistica documenti → Altri documenti si scrivono i propri documenti (istruzioni, lettere, prescrizioni…) con lo stesso editor dei consensi, raggruppati in categorie dello studio. Dalla scheda Documenti del paziente, «Nuovo documento»: si sceglie il modello (e il medico, solo se il modello usa i suoi dati), il testo arriva già completato e impaginato come la stampa, si ritocca e si genera il PDF nei documenti del paziente; «Crea di nuovo» riparte da un documento già fatto. Nuovi segnaposto del medico (titolo, nome, Albo, codice fiscale) e codice fiscale nei dati dell'operatore.
- **Cambia stato dal tasto destro:** nel menu di una prestazione del piano, in alto, il nome con la sede e un pulsante per ogni stato che si può raggiungere; nel piano aperto lo stesso con il tasto destro su un dente o una zona del disegno, per ogni prestazione disegnata lì.
- **Prestazioni tra listini:** in Impostazioni → Listino prestazioni si scelgono più prestazioni e si copiano o si spostano in un altro listino, con i prezzi per fascia; ogni prestazione tiene il suo genere.
- **Email ai pazienti:** in Impostazioni → Promemoria → Email si possono spegnere le email ai pazienti (senza passare a SMS o WhatsApp), scegliere il nome che il paziente vede come mittente («nome tramite Enident», di serie il nome dello studio) e far arrivare le risposte all'email dello studio.
- **Colori dello studio:** in Impostazioni → Studio si sceglie una tra dieci palette (Arancione Enident, di serie, Blu, Azzurro ottanio, Verde, Verde salvia, Viola, Prugna, Rosa antico, Grafite, Oro senape). Cambia il colore principale dell'app per tutti i membri quando lavorano in quello studio, anche nell'app del magazzino, nelle email ai pazienti, nella pagina della prenotazione online e in quella per annullare un appuntamento.
- **Email di prova:** in Impostazioni → Promemoria → Email il pulsante «Manda un'email di prova» la manda al tuo indirizzo con il mittente e le risposte salvati dello studio, per vedere come la riceve il paziente.
- **Consensi e documenti collegati alle prestazioni:** nella finestra di una prestazione del listino si scelgono i consensi da far firmare e i documenti da consegnare. Il piano accettato che ha quelle prestazioni chiede il consenso: la finestra «Accetta» li elenca, il piano mostra una striscia gialla con «Genera» o «Apri» e i documenti da consegnare con «Genera», e l'avviso «Da firmare» della scheda del paziente dice per quale piano. Una firma vale per tutto il piano, anche per le prestazioni aggiunte dopo; un piano nuovo ne chiede una nuova; con la validità in mesi va rinnovato alla scadenza. Gli avvisi informano e non bloccano.
- **Immagini nel testo dei modelli:** nell'editor dei modelli di consenso e di documento il pulsante «Immagine» carica un PNG o un JPEG (fino a 5 MB, ridimensionato) come blocco a sé, con larghezza piccola, media o grande, allineamento e didascalia; si sposta e si toglie. Al massimo 10 per modello. Si vedono nell'anteprima e nei PDF; nel ritocco di un documento si tolgono o si spostano, non se ne aggiungono.
- **Uso dei modelli di consenso e di documento:** ogni modello ha «Generale» e «Associabile a una prestazione» (almeno uno). Nel listino si collegano solo i modelli associabili, e a uno collegato «Associabile» non si toglie. «Obbligatorio» solo per un consenso generale. I modelli esistenti restano generali; quelli già collegati a prestazioni diventano anche associabili.
- **Scheda Consensi e Nuovo documento con i piani:** nella scheda Consensi la nuova sezione «Per le prestazioni dei piani» (un consenso per modello e piano, con le prestazioni, lo stato e i comandi; «Genera» lo lega al piano), e nella finestra «Genera» non c'è più la scelta del piano. «Nuovo documento» propone in cima i documenti delle prestazioni dei piani, con «generato il …», e sotto i modelli generali.
- **Consensi dei piani in agenda e nell'appuntamento:** l'icona «Da firmare» dell'agenda conta anche i consensi chiesti dai piani di cura accettati, con il nome del piano nel suggerimento. Nel dettaglio dell'appuntamento i consensi da firmare del paziente, per primi quelli delle prestazioni collegate, con «Genera» o «Apri», e i documenti da consegnare con «Genera».
- **Conferma prima di «Eseguita»:** segnando eseguita una prestazione collegata a un consenso non ancora firmato per il suo piano compare «Per questa prestazione manca il consenso firmato: …» con «Segna comunque eseguita», «Genera il consenso» e «Annulla», dalla finestra dello stato, dal menu «Cambia stato», dall'ultima fase e da «Registra seduta» (più prestazioni in una finestra sola); nel piano le prestazioni si controllano al «Salva». Non vale per «In corso», «Non eseguire», i consensi obbligatori generali e i documenti.
- **Logo dello studio fuori dall'app:** il logo caricato in Impostazioni → Studio compare anche nella pagina della prenotazione online e in quella per annullare un appuntamento, accanto al nome dello studio, e in cima alle email dello studio ai pazienti (promemoria, prenotazione online, email di prova). Le email di Enident ai membri dello studio non cambiano.
- **Logo dello studio nei documenti:** in Impostazioni → Studio si carica il logo (PNG o JPEG fino a 5 MB, ridotto da Enident). Compare in alto nei documenti stampati dai modelli con «Mostra il logo», ora accesa in tutti i modelli e presente anche nei consensi: anamnesi, preventivi, fatture, consensi, prescrizioni al laboratorio, piani di cura, schede di visita e ordini ai fornitori. I documenti già creati restano come sono.

### Modifiche

- **Telefono, tutto dentro lo schermo:** nel piano aperto la pagina non scorre più di lato (la tabella delle prestazioni scorre nel suo riquadro); nelle impostazioni le sezioni sono una riga che scorre e le righe di operatori, stanze, tipi, membri e orari vanno a capo invece di uscire dallo schermo.

- **Listino prestazioni:** nell'elenco il prezzo della fascia base si vede sempre, subito dopo il genere, e non è più coperto dai pulsanti; le altre fasce compaiono se c'è spazio (altrimenti nella finestra della prestazione). La colonna «Durata» non c'è più nell'elenco (resta nella finestra) e la tabella scorre con la pagina, con una sola barra.
- **Modulistica documenti:** i modelli del preventivo, della fattura e della prescrizione al laboratorio sono nella scheda «Documenti» (prima «Altri documenti»); «Altri documenti», l'ultima a destra, raccoglie i documenti scritti dallo studio.
- **Intestazione delle email ai pazienti:** in cima a promemoria, email della prenotazione online ed email di prova non c'è più la scritta «Enident»: c'è il logo dello studio o, senza logo, il nome dello studio nel colore dello studio. Il mittente («nome tramite Enident») e le email di Enident ai membri non cambiano.
- **Email della prenotazione online:** sotto «Usa l'email per i messaggi ai pazienti» una riga ricorda che le email della prenotazione online partono comunque, perché servono al paziente per prenotare.
- **Immagini dei modelli non salvate:** un'immagine caricata nell'editor di un modello e mai salvata si toglie da sola dopo un giorno; quelle usate da una versione del modello o da un documento già creato restano.
- **Pagina di controllo del server:** \`/health/db\` dice anche se il database è all'ultima versione del programma («aggiornato» sì o no); se non lo è, lo stato è «degradato».
- **Duplica listino e Duplica prestazione** copiano anche le fasi e i costi dei compensi delle prestazioni, come già «Copia in un altro listino».
- **Email di Enident arancioni:** le email di Enident agli account (verifica, inviti, sicurezza, abbonamento) hanno titolo e pulsanti nell'arancione del marchio, non più blu.
- **Indirizzo dello studio in campi anche alla creazione:** creando uno studio l'indirizzo si scrive in via, civico, comune e CAP, come nelle impostazioni.
- **Fattura e ricevuta:** luogo, data e firma in fondo al PDF solo con la nuova casella «Mostra luogo, data e firma in fondo» del modello, spenta di serie. I PDF già salvati non cambiano.
- **Modulistica:** «Mostra le domande senza risposta» compare solo nei modelli dell'anamnesi.
- **Impostazioni → Promemoria in sotto-sezioni:** Regole, SMS, WhatsApp, Email e Template stanno tutte lì, in una riga di schede; i rimandi dell'app aprono quella giusta.
- **Promemoria del giorno:** i canali che lo studio non può usare (email spenta, SMS o WhatsApp non configurati o fuori piano) si vedono disattivati con il motivo; senza nessun canale la finestra lo dice invece di far partire un invio vuoto.
- **Indirizzo in campi per fornitori e medici curanti:** nel magazzino e nei medici curanti (anche creandone uno dalla scheda del paziente) l'indirizzo si scrive in via, civico, comune e CAP; quello scritto prima si sistema con «Compila i campi».
- **Dettatura con Ctrl+Spazio:** lasciando Ctrl+Spazio subito dopo averlo premuto, a volte la registrazione non si fermava; ora si ferma sempre al rilascio.

### Sicurezza

- **Documenti PDF chiusi a internet:** la creazione dei PDF usa solo le immagini messe dentro il documento (come il logo dello studio): non apre più indirizzi esterni né file del server.

## [2.0.28] - 2026-12-04

### Modifiche

- **Migliorato il passaggio dai gestionali usati in precedenza:** i piani e i preventivi riportati usano le prestazioni del listino dello studio, con un listino «Consulenza» a parte, e si possono aggiungere le note del diario ricavate dal vecchio programma.

## [2.0.27] - 2026-12-04

### Modifiche

- **Migliorato il passaggio dai gestionali usati in precedenza:** si possono riportare i piani di cura e i preventivi rimasti nel vecchio programma.

## [2.0.26] - 2026-12-03

### Modifiche

- **Migliorato il passaggio dai gestionali usati in precedenza** e la copia delle impostazioni tra due studi.

## [2.0.25] - 2026-12-03

### Novità

- **L'assistente.** Un'icona tonda in basso a destra (o Ctrl+K) apre una chat che capisce le
  richieste di tutti i giorni e le trasforma in operazioni: cercare un paziente, vedere l'agenda,
  prenotare, mettere un richiamo o una nota. Niente parte senza la tua conferma, e l'esito («Fatto»,
  «Non fatto» con il motivo, «Aperto: …») lo scrive l'app, non l'assistente. Sa dove ti trovi: con la
  scheda di un paziente aperta puoi dire «la signora» o «questo paziente», «questo piano» è il piano
  aperto e dall'agenda conosce il giorno che guardi; se sbagli di poco un cognome ti propone il
  paziente giusto. Apre tutte le schermate che gli chiedi («apri la contabilità del piano», «fammi
  vedere le fatture», «apri gli insoluti»…), fa solo quello che il tuo ruolo permette e, se manca un
  permesso, un dato o la funzione non è compresa nel piano dello studio, te lo dice. A «come si fa…?»
  risponde con i passi della guida e il link alla sezione. Le risposte sono formattate (grassetto ed
  elenchi), ogni proposta compare nel punto della conversazione in cui nasce e dopo la risposta il
  cursore resta nel campo.
- **Riepiloghi, ricerche e numeri a voce.** «Com'è oggi?» riassume la giornata (appuntamenti per
  operatore, buchi liberi, avvisi dell'anamnesi, documenti da firmare, laboratorio in ritardo,
  promemoria non arrivati, risposte, richiami e note); «dimmi di Rossi» o «chi è il prossimo?»
  presenta il paziente prima della visita. Risponde su gruppi di pazienti («chi non viene da più di un
  anno», «chi ha prestazioni da fare», «chi deve pagare sull'eseguito»), con l'elenco e un richiamo a
  tutti con la conferma, e sui numeri dello studio: incassi del periodo, saldi aperti, no-show e
  occupazione, materiali sotto scorta. «Annulla» toglie l'ultima cosa fatta dall'assistente, dove
  l'app ha già il modo per tornare indietro.
- **Agenda e messaggi a voce.** L'assistente propone chi mettere in uno slot liberato (lista d'attesa
  e richiami) e lo prenota, prepara lo spostamento di più appuntamenti insieme (con gli orari proposti,
  da correggere prima di confermare), blocchi e ferie, la riprogrammazione di un appuntamento annullato
  o non presentato, la risposta a un paziente che ha scritto (da rivedere prima dell'invio) e i
  promemoria, uno o quelli del giorno, con l'anteprima.
- **Pazienti, anamnesi, consensi e laboratorio a voce.** Nuovi pazienti (con i possibili doppioni
  prima) e recapiti; le risposte che il paziente riferisce («è allergico all'Augmentin») vanno nella
  bozza dell'anamnesi con gli avvisi, e se non c'è una bozza l'assistente propone una nuova anamnesi
  già compilata dal questionario predefinito, con la frase da cui viene ogni risposta. Prepara i
  consensi e ne registra la firma su carta, gli ordini al laboratorio dal piano con i loro passaggi e
  le bozze degli ordini ai fornitori per i materiali sotto scorta.
- **Piani di cura a voce.** L'assistente crea un piano e aggiunge prestazioni; mette nella copia di
  lavoro del piano le modifiche che chiedi (prezzi, sconto, totale, fascia, listino, prestazioni da
  aggiungere o togliere, sede, ruoli del ponte, stati delle righe e fasi, nome, medico, tipologia e
  note) con le regole di sempre, da salvare con **Salva**; genera il preventivo e propone di accettarlo
  o rifiutarlo; scrive una spiegazione semplice del piano per il paziente. Con prestazioni del listino
  con lo stesso nome ti mostra prezzo, genere e codice e ti chiede quale usare. In visita segna gli
  stati nell'odontogramma («13 carie mesiale, 28 e 48 mancanti», tutti o nessuno), scrive le note
  cliniche nel **Diario** (quelle amministrative restano nelle «Note» della scheda) e a fine visita
  segna eseguite le prestazioni dettate.
- **Pagamenti e fatture a voce.** L'assistente dice la situazione dei pagamenti e le rate scadute e
  prepara incassi, uso del credito e fatture: chiede le scelte mancanti una alla volta, mostra il
  riepilogo e la ripartizione prima della conferma, avvisa dei possibili doppioni come le finestre e
  apre il PDF della fattura nella finestra di stampa.
- **Magazzino a voce.** Giacenze, scarichi (prima il lotto più vicino alla scadenza) e carichi senza
  prezzo, con la conferma e solo nei magazzini che vedi; con più materiali possibili ti chiede quale.
- **Dettatura vocale.** Dove si scrive una nota del diario, un messaggio all'assistente o una risposta
  al paziente c'è il microfono: tieni premuto e parla, lascia per trascrivere (trascina a sinistra per
  annullare, verso l'alto per continuare a mani libere). Il testo dettato non si salva né si invia mai
  da solo. La trascrizione lavora sul computer (l'audio non esce dal computer) oppure online, a scelta
  in Impostazioni → Applicazione → «Motore della dettatura»; se sul computer non riesce passa online e
  te lo dice. Il vocabolario dello studio impara i termini dentistici dalle tue correzioni (con un clic,
  mai da solo); il nome del paziente e le sigle delle prestazioni aiutano la trascrizione; una frase
  ripetuta tre o più volte per errore viene tolta.
- **Scheda parodontale a voce.** Nella scheda aperta il pulsante **Detta** scrive nella casella attiva
  come la tastiera: i numeri (anche più di fila e «meno due»), «avanti», «indietro», «sanguina»,
  «placca», «essudato», «mobilità 2», «forcazione mesiale 1», «salta dente», «vai al 26 palatale»,
  «margine» o «sondaggio» per scegliere la riga, «annulla» e «stop». Una nuvoletta accanto alla
  casella, con un suono breve, dice cosa ha capito (verde) o che non ha capito (rossa). Anche
  l'assistente compila la scheda in bozza («16 vestibolare 3 2 4, sanguina il medio») dopo la
  conferma, e ti fa confermare i valori insoliti.
- **Ascolto della visita.** Con il consenso del paziente scelto dallo studio, il medico avvia a mano
  l'ascolto dalla scheda del paziente o dall'appuntamento in corso: una fascia rossa lo segnala e dice
  quante frasi ha capito; si ferma da solo dopo 60 minuti, cambiando paziente o bloccando la
  postazione. A «Ferma» si apre l'assistente con il riassunto della visita, «Cosa ho sentito» (il testo
  corretto, con i termini giusti) e le proposte da confermare una alla volta: nota del diario,
  anamnesi, prestazioni eseguite, odontogramma, richiamo o appuntamento, e un piano di cura nuovo con
  le cure dette (le prestazioni incerte te le chiede, con i prezzi del listino). L'audio non si
  conserva; il testo si cancella dopo la scelta, al più dopo 24 ore.

## [2.0.24] - 2026-12-01

### Novità

- **Cambiare lo stato di più prestazioni insieme.** Nel piano accettato o completato spunta le
  prestazioni e premi «Cambia stato alle righe scelte» (anche dal menu ⋮ della riga): le segni
  Eseguita o In corso con la stessa data, lo stesso operatore e, se vuoi, una nota. Prima di confermare
  vedi quali cambiano e quali restano come sono, con il motivo; le prestazioni dello stesso ponte
  cambiano insieme. Tutto si salva insieme con «Salva», o niente se qualcosa non va.
- **Uno stato su superfici di denti diversi.** Nell'odontogramma del paziente, tenendo premuto Ctrl,
  scegli superfici di più denti (per esempio 46 M, 17 D, 15 O): «Aggiungi stato» propone solo gli stati
  delle superfici e li crea tutti insieme, uno per dente.
- **Testo iniziale delle note dell'anamnesi.** Nelle domande Sì/No con note puoi indicare il testo con
  cui partono le note, per esempio «Allergia a: »: chi compila scrive subito dopo e l'avviso diventa
  «Allergia a: Augmentin» invece del solo «Augmentin». Il questionario predefinito lo ha già per
  allergie, anticoagulanti, malattie infettive e cardiocircolatorie (anche negli studi che lo usano da
  prima, se la domanda non è stata cambiata). Le note lasciate senza aggiungere nulla restano vuote.
- **Ordini ai fornitori, dalla proposta all'arrivo (magazzino).** Dalla proposta crei l'ordine di un
  fornitore con i materiali che scegli. Nella pagina dell'ordine aggiungi, togli e cambi i materiali (in
  confezioni o in pezzi), anche dopo averlo inviato, con l'avviso di rimandarlo al fornitore; il testo
  e il PDF per il fornitore sono senza prezzi. Gli stati sono Bozza, Inviato, Parzialmente evaso, Evaso,
  Chiuso e Annullato. «Segna arrivati» propone tutto quello che manca e poi chiede numero e data della
  fattura del fornitore: quando importerai l'XML della stessa fattura la merce non verrà caricata due
  volte. Facendo un carico di un materiale che è in un ordine, Enident te lo dice e puoi segnarlo come
  arrivato nell'ordine.

### Modifiche

- **L'imposta di bollo non finisce più nel pagato delle prestazioni.** Quando un incasso paga
  anche i 2 € di bollo della fattura (per esempio 152 € per 150 € di prestazioni e 2 € di bollo),
  i 2 € vanno sempre su «di cui imposta di bollo», anche se l'incasso era stato registrato prima
  della fattura o la paga dopo («Paga», «paga le fatture», «Abbina»): prima potevano restare sulle
  prestazioni e il pagato del piano risultava 2 € più del dovuto. Se all'incasso collegato manca
  solo il bollo, i 2 € si aggiungono a quell'incasso invece di crearne uno nuovo, e nella finestra
  della fattura puoi scrivere le note dell'incasso registrato lì.
- **Grandezza del testo dei consensi.** La «Grandezza del testo» del modello ingrandisce o
  rimpicciolisce tutto il testo (paragrafi, elenchi, tabelle e titoli), e Piccolo, Grande e Molto grande
  della barra sono ora rispetto a quella grandezza, nell'editor e nel PDF: prima un testo con le
  grandezze della barra cambiava solo l'interlinea.

## [2.0.23] - 2026-11-29

### Modifiche

- **Cruscotto del magazzino: gli acquisti ci sono tutti.** «Acquisti per mese» e «Acquisti per
  fornitore» contano ora anche i carichi registrati senza una fattura del fornitore, compresi quelli
  ripresi dal vecchio gestionale (con data e prezzo, IVA compresa quando è nota); prima restavano a
  zero e contavano solo le fatture caricate.
- **Il titolo dell'operatore davanti al nome, ovunque.** Il **Titolo** (es. «Dr.», «Dott.ssa») ora è
  accanto al **Nome** nella finestra dell'operatore e compare davanti al nome in tutto il programma:
  agenda e sua stampa, tendine e filtri, schede del paziente, piani di cura, diario, prescrizioni e
  PDF, compensi, report, promemoria e modelli WhatsApp (\`{operatore}\`), prenotazione online. Il
  riquadro dell'Albo tiene numero e provincia. Se il nome contiene già il titolo, non si ripete
  (niente più «Dr. Dr.»): si può togliere «Dr.» dal nome con calma.
- **Materiale delle impronte nella prescrizione.** Spuntando **Impronte tradizionali** nell'ordine
  al laboratorio compare **Rilevate in:** con la scelta rapida **Alginato** / **Silicone** e un campo
  libero per altri materiali o dettagli. Nella prescrizione la riga diventa «Impronte tradizionali
  in alginato rilevate il … e disinfettate con …»; togliendo la spunta il materiale si cancella.
- **«Tutte» nei filtri delle tipologie.** Nel filtro **Tipologia** della contabilità (fatture,
  incassi, preventivi, insoluti, riepiloghi) **Tutte** ora spunta davvero tutte le voci, anche
  «Senza tipologia» e «Senza piano»: per escluderne una basta togliere quella. Togliendo una voce
  «Tutte» si toglie da sola, e rimettendo l'ultima si rispunta; un clic su «Tutte» con tutto
  spuntato toglie tutto, e allora al posto dei dati compare «Nessuna tipologia scelta». Le
  tipologie sono in ordine alfabetico.
- **Tipologia del piano in ordine alfabetico, con le lettere.** Nella tendina **Tipologia** di
  «Nuovo piano», del piano aperto e della copia le tipologie sono in ordine alfabetico («Nessuna»
  resta in cima). Scrivendo una o più lettere si va alla prima tipologia che inizia così (es. «or» →
  Ortodonzia), come nelle tendine di Windows; vale per tutte le tendine colorate del programma.
- **Preventivi più chiari nell'elenco del piano.** I pulsanti sono **Visualizza** (apre il PDF),
  **Modifica** (lo aggiorna) e **Salva le modifiche**; la copia firmata e l'invio su WhatsApp stanno
  su una riga a parte, così restano in ordine anche con la finestra stretta. Tolto il pulsante
  «Apri», che non aggiungeva nulla.
- **Risolto:** dopo **Aggiorna lo stesso preventivo**, premere **Salva le modifiche** ora rigenera il
  preventivo senza l'errore «Si rigenera solo un preventivo in attesa», e il preventivo resta
  accettabile.
- **Le note del piano si salvano con «Salva».** Non si salvano più da sole: contano nelle «Modifiche
  non salvate», si salvano con **Salva** (o Ctrl+S) e si scartano con **Annulla modifiche**; restano
  modificabili anche nei piani in attesa di accettazione. Non rendono superato il preventivo.
- **Anamnesi firmate: ora si possono eliminare.** Il proprietario o un amministratore elimina
  un'anamnesi firmata indicando un motivo (l'anamnesi, il documento e la copia firmata restano
  nell'archivio solo come cancellati); le anamnesi non firmate si eliminano come prima.
- **PDF dell'anamnesi più pulito.** Sotto le risposte con un rischio resta l'evidenziazione colorata,
  con una legenda dei colori in fondo (leggibile anche stampata in bianco e nero); è sparita la riga
  che ripeteva gravità e nota.
- **Testo «Piccolo» nei modelli dei documenti.** Oltre a «Normale» e «Grande», i modelli del foglio
  (anamnesi, preventivo, fattura…) possono usare un corpo più piccolo.
- **Le voci del menu e le pagine dei moduli seguono i permessi.** La voce **Contabilità** (e la sua
  pagina con riepiloghi, incassi, fatture, insoluti e preventivi dello studio) compare solo a chi ha il
  permesso **«Vedere la contabilità»**; **Magazzino** solo con «Vedere il magazzino» e **Laboratori**
  solo con «Vedere i laboratori». Chi registra gli incassi o emette fatture continua a farlo dal piano
  del paziente, ma non vede gli elenchi dello studio senza quel permesso (prima la segreteria con solo
  «Emettere fatture» vedeva per errore la pagina Contabilità). La voce **Liste personalizzate** è tolta
  finché il modulo non c'è.
- **Codice STP / ENI per i pazienti stranieri.** Il campo **Codice fiscale** della scheda accetta
  ora anche un codice **STP** (Straniero Temporaneamente Presente) o **ENI** (Europeo Non Iscritto),
  per i pazienti senza codice fiscale: scrivilo lì e Enident lo riconosce, lo accetta e mostra accanto
  l'etichetta «Codice STP» o «Codice ENI», senza segnalarlo come non valido. Vale anche come codice
  dell'intestatario nelle fatture (ed esce nel PDF con l'etichetta giusta). Per queste fatture l'invio
  al Sistema Tessera Sanitaria resta disattivato, in attesa di come gestirle con il commercialista.
- **Un solo «Si conta in» e note del materiale (magazzino).** Ogni materiale ha ora una sola voce
  **«Si conta in»**, scelta da un menù diviso in unità sfuse (pezzi, ml, litri, grammi, kg) e contenitori
  (confezioni, scatole, bottiglie, flaconi, siringhe, rotoli, taniche, buste, barattoli, kit, paia, risme,
  sacchi): il vecchio campo «Unità di misura» a testo libero sparisce. La parola scelta compare accanto a
  tutte le quantità, ovunque (scheda, catalogo, scorte, scarico e carico, movimenti, inventario, ordini,
  fatture dei fornitori, etichette, stampe e app del magazzino): «3 scatole da 100», «250 ml». Ogni
  materiale ha anche un campo **«Note»** (fino a 2.000 caratteri), che si scrive creando o modificando il
  materiale e si vede in alto nella scheda, a scomparsa.
- **Riquadri in confezioni e unità di misura (magazzino).** Nella scheda di un materiale che si conta
  in confezioni, i riquadri **Giacenza totale** e **Scorta minima** (e la riga **Ultimo acquisto**) sono
  scritti in confezioni, con i pezzi sotto in piccolo; accanto all'**Unità di misura** la scheda mostra
  **«Si conta in: pezzi / confezioni»**. L'**unità di misura** ora si può cambiare dalla modifica del
  materiale (sul computer e nell'anagrafica dell'app), con una spiegazione della differenza rispetto a
  «Si conta in». Nella ricezione degli ordini le quantità portano l'etichetta «confezioni da M».
- **Il catalogo del magazzino si ritrova com'era.** Aprendo un materiale dal catalogo (o dalle Scorte o
  dai Movimenti, e dall'elenco Materiali dell'app) e tornando indietro, ritrovi ricerca, filtri,
  ordinamento, le righe già caricate e il punto dello scorrimento. Lo stato dura finché resti sullo
  stesso studio.
- **Prezzo a zero = «prezzo non noto» (magazzino).** Un'offerta o un carico con prezzo 0 non è mai il
  «più conveniente» e non entra nel valore del magazzino né nel prezzo più basso; a schermo resta 0,00 €
  solo se qualcuno l'ha scritto davvero.
- **Confezioni ovunque per i materiali «in confezioni» (magazzino).** Per un materiale con «Si conta in:
  confezioni» ora tutte le schermate — catalogo, scheda, scarico, carico, movimenti, scorte, ordini e
  inventario, sul computer e nell'app del magazzino — mostrano e fanno scrivere le quantità in confezioni
  della marca, con l'eventuale resto in pezzi («2 confezioni da 50 e 30 pezzi»). La scorta minima e
  obiettivo si impostano «N confezioni da M pezzi» (con l'equivalente in pezzi sotto il campo); il
  confronto «sotto scorta» resta in pezzi. Allo scarico e al carico la quantità parte in confezioni, con
  la possibilità di passare ai pezzi per la confezione aperta. La proposta d'ordine scrive «ordina N
  confezioni da M». Per i materiali «in pezzi» non cambia nulla.
- **Materiali che si contano in confezioni (magazzino).** Per un materiale puoi scegliere «Si conta in:
  confezioni» (dalla sua modifica): la giacenza e i movimenti si leggono allora in confezioni della
  marca, con il resto in pezzi. I materiali uniti perché erano doppioni per confezione passano da soli a
  «confezioni». Il confronto «sotto scorta» resta sempre in pezzi.
- **Prezzi delle confezioni corretti (magazzino).** Quando un materiale si conta in confezioni, il
  prezzo resta quello della confezione e il programma sa quanti pezzi contiene: il valore della
  giacenza e il «più conveniente» si calcolano al pezzo, senza arrotondamenti intermedi che prima
  cambiavano di poco il totale.
- **Movimenti del vecchio gestionale senza data (magazzino).** I carichi e gli scarichi importati dal
  vecchio gestionale che non avevano una data si mostrano con la dicitura «senza data», restano in
  fondo alla lista e non entrano nei filtri per periodo, nel consumo medio né in «Ultimo acquisto»
  (continuano però a contare nella giacenza).
- **Finestra «Unisci» più chiara (magazzino).** Scegliendo il materiale da unire non compare più il
  materiale stesso, e prima di confermare un testo dice quale materiale resta e quale sparisce (con le
  sue marche, lotti e movimenti che passano all'altro).
- **Valore della giacenza corretto (magazzino).** Il valore di un materiale nella scheda usa di nuovo
  le offerte di tutti i fornitori, anche di quelli non attivi, come nel Catalogo e nel Cruscotto: la
  merce vale a prescindere dal fornitore. (Il fornitore non attivo resta escluso solo dal «più
  conveniente» e dalle proposte d'ordine.)
- **Riunire i materiali doppi per confezione (magazzino).** Nella finestra «Unisci con un altro
  materiale», se uno dei due materiali ha un'unità diversa dal pezzo, un avviso propone di convertire
  prima le quantità in pezzi («La quantità è in» e «Pezzi per confezione»), così i doppioni del vecchio
  gestionale (lo stesso prodotto in confezioni diverse) diventano un solo materiale con più varianti e
  la giacenza in pezzi. (La revisione in blocco con l'Excel si fa dal computer dello studio.)

- **Filtri nei movimenti della scheda del materiale (magazzino).** La lista dei movimenti di un
  materiale (computer e app del telefono) si può filtrare per **tipo** (carichi, scarichi, rettifiche)
  e per **periodo** («Ultimo mese», «Ultimi 12 mesi» o date a scelta). Con un filtro attivo, sopra la
  lista compaiono il **totale dei carichi e degli scarichi** del periodo (in pezzi). Anche con tanti
  movimenti la lista resta veloce.
- **Fornitori attivi e non attivi (magazzino).** Un fornitore che non usi più lo puoi **disattivare**
  dalla sua scheda: non compare più nelle proposte d'ordine e non lo puoi scegliere per un carico,
  un'offerta o come fornitore preferito, ma resta in tutto lo storico e gli ordini già aperti restano
  gestibili; le sue offerte restano visibili, segnate «fornitore non attivo». L'elenco dei fornitori
  nasconde di serie i non attivi («Mostra anche i non attivi» per vederli). Disattivando un fornitore
  con ordini aperti o preferito di qualche materiale, una conferma dice quanti sono. Una fattura
  elettronica di un fornitore non attivo si carica lo stesso, con l'invito a riattivarlo.
- **Tolta la sezione Inventari (magazzino).** La scheda «Inventari» sul computer e la pagina
  «Inventario» nell'app del telefono non ci sono più. Per correggere una quantità resta la
  **rettifica** dalla scheda del materiale.

- **La giacenza dei materiali del vecchio gestionale viene dai movimenti (magazzino).** I carichi e gli
  scarichi ripresi dal vecchio gestionale ora contano nella giacenza come tutti gli altri movimenti: la
  giacenza che vedi è sempre la somma dei movimenti elencati nella scheda. Dove i movimenti non tornano
  con la giacenza del vecchio gestionale compare una riga «Rettifica dal vecchio gestionale» che pareggia.
  I movimenti del vecchio gestionale sono di sola lettura (non si annullano). Nella pagina Movimenti puoi
  filtrarli per origine «vecchio gestionale».
- **Una sola lista «Movimenti» nella scheda del materiale (magazzino).** La scheda di un materiale ora
  mostra un'unica lista dei movimenti, dal più recente: i carichi e gli scarichi fatti in Enident
  insieme a quelli ripresi dal vecchio gestionale (segnati «vecchio gestionale»); gli scarichi del
  vecchio gestionale mostrano anche chi ha prelevato. La giacenza iniziale importata non appare più in
  questa lista. Lo **storico dei prezzi** di una marca comprende anche gli acquisti del vecchio
  gestionale. Etichette più chiare (cod. articolo, «Giacenza senza lotto», pezzi per confezione e
  giacenza per esteso) e correzione dello scorrimento delle schede del magazzino quando l'elenco è
  lungo. Lo stesso vale nell'app del magazzino.
- **Scheda del materiale con IVA e storico degli acquisti (magazzino).** La scheda di un materiale
  mostra ora in alto, con le etichette, categoria, unità di misura, reparto, **IVA** e l'**ultimo
  acquisto** (data, fornitore, quantità e, se puoi vedere i costi, il prezzo con l'IVA). Sotto c'è la
  sezione **Ultimi acquisti**: gli ultimi carichi del materiale — anche quelli ripresi dal vecchio
  gestionale — con data, fornitore, documento, quantità e costo con e senza IVA. L'IVA del materiale si
  imposta in «Modifica» o in «Nuovo materiale» e, al carico, fa vedere subito il prezzo con l'IVA; dalla
  fattura elettronica viene presa in automatico. Il «Valore della giacenza» resta sempre senza IVA.
- **Scheda del fornitore più completa e leggibile (magazzino).** La scheda di un fornitore ora elenca
  i dati con le etichette (partita IVA, indirizzo, telefoni, email, codice cliente, banca e conto,
  note), mostra solo i campi compilati e permette di chiamare o scrivere toccando telefono ed email.
  Un fornitore può avere **più numeri di telefono**, ognuno con una nota (per esempio «amministrazione»
  o «agente») e uno indicato come principale. Corretto anche un difetto per cui, nella scheda di un
  fornitore, il pulsante **Modifica** non apriva la finestra.
- **Più dati dei fornitori dal vecchio gestionale.** Importando il magazzino dal vecchio gestionale,
  dei fornitori si recuperano ora anche CAP, telefono corretto, email, banca, conto corrente, codice
  cliente e note. Rilanciando l'importazione, i fornitori già presenti vengono completati senza
  toccare i dati che hai cambiato a mano.

- **Riepilogo contabile del paziente.** Nella scheda «Piani di cura», accanto al riepilogo dei
  pagamenti, il pulsante «Riepilogo contabile» apre una finestra con tutti i piani del paziente e,
  per ognuno, i suoi incassi (data, importo, metodo, eventuale fattura; gli incassi annullati sono
  barrati). In alto i totali (totale, pagato, da pagare, scaduto, credito) e un filtro per tipologia
  di piano: scegliendo una o più tipologie i totali si ricalcolano sui soli piani mostrati, mentre il
  credito resta sempre quello intero del paziente. In fondo gli eventuali «Incassi senza piano». Da
  ogni piano «Apri il piano» porta direttamente al piano, e «Stampa PDF» salva o stampa il riepilogo.
- **«Aggiungi prestazione»: filtro per genere e prestazioni di sede diversa.** Nella finestra per
  aggiungere una prestazione a un piano, sopra la ricerca c'è «Filtra per genere»: puoi mostrare solo
  i generi che ti interessano (si combina con la ricerca per testo). In alto è sempre indicata la
  «Sede selezionata». Sotto le prestazioni adatte, una sezione «Altre prestazioni (sede diversa)»
  raccoglie quelle che non vanno sulla selezione attuale, ciascuna con l'indicazione di dove si
  applica (dente, superfici, arcata…): un clic su una di queste non la aggiunge, ma avvisa su quale
  sede va e propone «Seleziona nel disegno» per scegliere il punto giusto.
- **Tipologia del piano sempre richiesta quando ne hai.** Se nello studio c'è almeno una tipologia di
  piano attiva, ogni nuovo piano deve avere una tipologia: si sceglie al momento della creazione (con
  proposta quella predefinita, se c'è). Non c'è più l'interruttore «Tipologia obbligatoria» nelle
  impostazioni: l'obbligo è automatico quando esistono tipologie. Se non hai nessuna tipologia, i
  piani si creano come prima, senza.

## [2.0.22] - 2026-11-19

### Modifiche

- **Prestazioni collegate all'appuntamento: riquadro e note subito pronti.** Quando colleghi una
  prestazione del piano a un appuntamento — sia mentre crei l'appuntamento, sia dal suo dettaglio —
  compare subito il riquadro della prestazione (nome, dente o zona, stato, piano) e la sua sigla con
  il dente/la zona vengono aggiunte in automatico al campo «Note» dell'appuntamento. Scollegandola, la
  riga sparisce dalle note, senza toccare il testo che hai scritto a mano. Nel dettaglio di un
  appuntamento già salvato l'aggiornamento delle note si vede all'istante, senza bisogno di riaprire
  la finestra.
- **Appuntamenti completati di nuovo trasparenti in agenda.** Gli appuntamenti «completato» tornano a
  vedersi sbiaditi — sfondo e anche la scritta — come prima; se sotto, nello stesso punto, c'è la
  traccia di un appuntamento annullato, ora non traspare più attraverso.
- **Note degli appuntamenti su due righe in agenda.** Se le note di un appuntamento vanno a capo, in
  agenda si vede anche la seconda riga quando il riquadro è abbastanza alto: ora già a partire dagli
  appuntamenti da mezz'ora, non solo da quelli più lunghi.
- **Togliere una prestazione dal piano: conferma per le note collegate.** Se togli dal piano una
  prestazione che ha delle note cliniche collegate, l'app ti chiede se eliminare anche quelle; se
  scegli di no, le note restano.
- **Diario: la sede sulle note di prestazione.** Nel diario, le note legate a una prestazione mostrano
  ora anche il dente o la zona a cui si riferiscono.
- **Eliminare le note di una prestazione non più nel piano.** Una nota clinica legata a una
  prestazione che è stata tolta dal piano si può eliminare in qualunque momento (con il permesso di
  scrivere in cartella clinica).

## [2.0.21] - 2026-11-18

### Modifiche

- **«Da completare» nella scheda dei pazienti: solo gli indirizzi.** L'elenco mostra ora soltanto i
  pazienti con l'indirizzo da sistemare; il codice fiscale mancante o non valido non entra più in
  questa scheda (resta segnalato, come prima, nella scheda del singolo paziente).
- **Scheda del paziente più larga.** Quando chiudi l'elenco dei pazienti a sinistra, ogni scheda (non
  più solo Odontogramma e Piani di cura) usa tutta la larghezza disponibile; riaprendo l'elenco torna
  alla larghezza normale.
- **Riga dei numeri di telefono più ordinata.** Il campo «di chi è» è più largo e si legge meglio; le
  icone per chiamare, scrivere su WhatsApp o inviare un SMS restano solo su telefono e tablet (dove si
  toccano), sul computer non compaiono più.
- **Ultime prestazioni: puoi nascondere «mai».** In Impostazioni → Ultime prestazioni, per ogni voce
  puoi scegliere se mostrare «mai» quando il paziente non ha mai avuto quella prestazione, oppure non
  mostrare affatto la voce (utile per esempio per la radiografia).

## [2.0.20] - 2026-11-17

### Novità

- **Medico curante del paziente.** Ora puoi tenere un elenco dei medici curanti dello studio
  (Impostazioni → Medici curanti) e indicarne uno su ogni paziente, dalla sua scheda. Per ogni medico
  vedi quanti assistiti ha, con l'elenco dei pazienti, e puoi unire due schede doppie; quando due
  medici hanno lo stesso cognome e nome, una nota li distingue nell'elenco e nella scelta. Chi è
  passato dal vecchio gestionale aveva il medico curante scritto nelle note: uno strumento lo
  riconosce e lo porta nel campo nuovo (lo lancia chi segue il passaggio dei dati).
- **Odontogramma: nuovi disegni per intarsio, allineatori, bite e gnatologia.** L'intarsio (inlay/
  onlay/overlay) ha il suo stato sulle superfici (sigla INL), disegnato come un'otturazione con il
  bordo spesso; gli allineatori trasparenti, il bite/placca di svincolo e la gnatologia hanno ora una
  loro icona (il bite con la stessa mandibola della gnatologia): il bite si mette su un'arcata, gli
  allineatori su tutta la bocca o su un'arcata. I disegni si propongono dal nome della prestazione.
- **Nuovo appuntamento: «Collega prestazioni».** Creando un appuntamento per un paziente che ha
  prestazioni da eseguire o in corso nei piani di cura, un pulsante propone di collegarle subito: tipo
  e durata si propongono dal piano, e le prestazioni si collegano appena l'appuntamento è salvato.
- **Nelle note dell'appuntamento compaiono le prestazioni collegate.** Collegando una prestazione (dal
  dettaglio, dal nuovo appuntamento o dal piano), nelle note si aggiunge la sua sigla con la sede in
  forma breve («OTT 36 M O»); scollegandola, la riga si toglie.
- **Agenda: gli appuntamenti completati restano leggibili** anche quando sotto c'è la traccia di un
  appuntamento annullato (prima i due nomi si sovrapponevano).
- **Piani di cura: «Cambia stato» propone «Eseguita»** quando è tra gli stati possibili (prima
  proponeva «In corso»).
- **Tablet: la versione completa anche nel browser.** Aprendo Enident nel browser di un tablet (non
  solo con l'app installata) si vede ora la versione per computer, con tutte le funzioni dei piani di
  cura. Prima, nel browser in orizzontale, il tablet veniva scambiato per un telefono.
- **Magazzino: in preparazione, non ancora visibile.**

### Correzioni

- **Tablet: la finestra «Aggiungi prestazione» non si azzera e non sparisce più.** Su alcuni tablet
  (per esempio il Samsung Galaxy Tab) con una tastiera, toccando una prestazione nella ricerca la
  finestra poteva svuotarsi o sparire, perché l'app passava al layout del telefono: ora il layout
  resta stabile e il testo cercato non si perde.

## [2.0.19] - 2026-11-13

### Novità

**Pazienti e agenda**

- **Agenda sul telefono con il colore della stanza.** Se in «Colore degli appuntamenti in agenda» hai
  scelto la stanza (o l'operatore), anche sul telefono gli appuntamenti hanno quel colore, e il
  contrasto dell'agenda è quello scelto, come al computer.

**Piani di cura e listino**

- **Una prestazione su più tipi di sede.** Nel listino, sotto **Si applica a**, c'è **Si può mettere
  anche su**: spunta gli altri tipi ammessi (per esempio una radiografia di Bocca/Generale che si mette
  anche su un dente). Nel piano la prestazione si propone anche per quei tipi e **Modifica sede**
  permette di cambiare tipo. Il disegno resta dove ha senso; dove non ne ha (una visita su un dente)
  resta solo la sigla. Le superfici vanno solo con il dente.
- **Disegni che coprono più denti.** Passando sopra un apparecchio, una protesi dell'arcata o un ponte
  si legge la prestazione su ogni dente toccato; un clic sul bordo della protesi o sul filo
  dell'apparecchio seleziona l'arcata.
- **La contabilità in alto nel piano.** Il riquadro «Contabilità» sta subito sotto l'intestazione del
  piano, sopra le note, con listino, sconto e preventivo nella prima riga (senza ripetere il totale
  uguale al preventivo).
- **«Mostra lo stato attuale» spento di serie.** Lo schema del piano mostra le sole prestazioni; la
  situazione dell'odontogramma si accende con l'interruttore. Chi l'aveva già acceso su un computer
  tiene la sua scelta.

**Richiami**

- **La data di chiusura può essere prima della creazione del richiamo.** Un richiamo importato dal
  vecchio gestionale, o scritto quando la prestazione era già stata fatta, ora si chiude con il giorno
  vero. Resta vietato solo il futuro (e, contro gli errori di battitura, una data prima del 1990).

**Schede cliniche** (si vedono solo se attivate per il tuo studio)

- **La scheda parodontale.** Nel tab **Piani di cura** il pulsante **Schede cliniche**, e nel piano
  aperto le schede di quel piano. La scheda si compila da tastiera (cifra e avanti; Spazio, P ed S per
  sanguinamento, placca ed essudato) o, sul tablet, con il tastierino a tocco, e si salva da sola.
- **Calcoli e grafico.** FMBS, FMPS, tasche e recessioni si calcolano mentre scrivi; il grafico mostra
  margine gengivale e fondo della tasca dente per dente, anche con la scheda precedente tratteggiata.
- **Diagnosi** 2017/2018 con la proposta di stadio, estensione e grado (un suggerimento con il motivo:
  decide il medico) e il riepilogo prima di **Segna la scheda come chiusa**.
- **Confronto** tra due schede (differenze sito per sito, siti migliorati e peggiorati) e
  **andamento** di FMBS, FMPS e tasche nel tempo.
- **Stampa** in PDF della scheda (sempre in una pagina A4) e del confronto; **Salva nei documenti** per
  la scheda chiusa.
- **Collegamento al piano.** Dal menu della prestazione **Scheda clinica**; nel listino «Propone la
  scheda: parodontale»; l'avviso della rivalutazione quando le fasi sono tutte eseguite. Le schede
  chiuse compaiono nel diario clinico.
- **Comodità.** «Salta dente» (X) si annulla, anche con Ctrl+Z; la finestra del dente si apre accanto
  al dente e lo segue; i valori fuori dall'intervallo solito si scrivono a mano (Invio o doppio clic)
  con una conferma; in Impostazioni → Schede cliniche le soglie dei colori del sondaggio.

## [2.0.18] - 2026-11-12

### Novità

**Pazienti**

- **Tab più chiari.** In cima alla scheda del paziente i tab stanno tutti su una riga, si dividono lo
  spazio e restano in vista mentre scorri; quello aperto è pieno nel colore dell'app. **Anamnesi**,
  **Consensi** e **Documenti** stanno in un solo tab **Documenti**, subito dopo **Scheda**;
  **Appuntamenti** e **Richiami** hanno un tab ciascuno. Un pallino segnala i richiami da fare e anamnesi o consensi da sistemare.
- **Intestazione del paziente.** Accanto al nome la data di nascita con l'età; sotto, sempre in
  vista, le **Note** (prima «Note amministrative»), modificabili con un clic, e le **ultime
  prestazioni** («Ultima igiene: 05/09/2026 (2 mesi fa)»), che scegli in Impostazioni → Ultime
  prestazioni da mostrare.
- **Elimina e Unisci in fondo**, nel riquadro «Azioni delicate», per non premerli per sbaglio.
- **Odontogramma.** All'apertura c'è solo la **Situazione**; da fare, in corso ed eseguiti si
  accendono a mano. Sotto il disegno l'elenco di quello che si vede (stati e prestazioni dei piani),
  filtrato sul dente scelto; un clic sul piano lo apre. Tolta la legenda dei disegni.

**Piani di cura**

- **Intestazione del piano più ordinata.** I pulsanti stanno su una riga; **Cambia listino**,
  **Cambia fascia**, **Cambia totale** e **Aggiorna i disegni dal listino** sono dentro **Modifica il
  piano**, ognuno con una riga di spiegazione.
- **Segna tutte come eseguite**: nel piano accettato segna in un colpo solo le prestazioni da fare e
  in corso, con una data e un medico, e le salva insieme con **Salva**.
- **«Completato il …» e «Saldato».** Il piano completato dice il giorno dell'ultima prestazione; il
  piano senza più nulla da pagare ha l'etichetta **Saldato**. Nell'elenco dei piani il filtro dei
  pagamenti (Tutti, Da saldare, Saldati) sta accanto a **Ordina per**.

**Fasi delle prestazioni**

- **Fasi anche senza i compensi.** Le fasi (per esempio chirurgia e protesi di un impianto) si
  impostano nel listino e si eseguono nel piano anche se i compensi non sono attivi.
- **Fasi in euro.** Nel listino le fasi si scrivono in percentuale o in euro (150 € in tre fasi
  restano 50, 50 e 50); nel piano la somma delle fasi è sempre il prezzo della prestazione e la riga
  dice «Eseguite 2 su 3».
- **Gestione fasi**, dal menu della prestazione: lo stato di ogni fase con data, medico e nota, e le
  fasi della sola prestazione da cambiare, aggiungere o togliere.
- **Fasi su sestanti, quadranti o denti, disegnate nel piano.** Una fase può avere una sede, per
  esempio una terapia parodontale con tre programmi di igiene e sei curettage, uno per sestante. Nel
  disegno del piano ogni curettage è una fascia sul suo sestante, nel colore del suo stato: si vede
  subito a che punto si è; un clic sulla fascia apre la fase. **Cambia divisione** passa in un attimo
  da sestanti a quadranti (anche diversi sopra e sotto), senza toccare le fasi già fatte.

**Consensi**

- **Niente doppia firma.** Nel modello si può togliere il riquadro della firma in fondo; le variabili
  **Firma del paziente** e **Firma del genitore, tutore o rappresentante** mettono il campo da
  firmare dove vuoi.
- **Genera consenso più semplice:** chiede il medico e il genitore o tutore solo se il modello li usa.

**Stampe**

- **Scheda di visita sempre in una pagina**, con lo schema dentale più grande e senza riquadro; le
  note del paziente e le ultime prestazioni stanno sotto gli avvisi dell'anamnesi.
- **Meno spazio vuoto in alto in tutti i PDF** (anamnesi, consensi, fatture, preventivi, prescrizioni,
  diario, compensi); con un'intestazione alta lo spazio si allarga da solo. I documenti già salvati
  restano com'erano.

- **Stampa del piano con o senza lo stato dentale.** La stampa del piano si apre con lo stato dentale
  come lo vedi a schermo; nell'anteprima la casella **Mostra lo stato dentale attuale** lo toglie o lo
  rimette al volo (senza, lo schema mostra solo le prestazioni del piano). La scheda di visita chiede
  come prima «Stampare lo stato dentale attuale?» e nell'anteprima ha la stessa casella, per cambiare
  idea senza chiudere.

### Correzioni

- Segnare eseguita una fase non dà più l'errore «La prestazione è già in corso».

## [2.0.17] - 2026-11-11

### Novità

- **Togliere una prestazione già pagata.** «Togli» chiede dove vanno i pagamenti della prestazione:
  sulle altre prestazioni del piano (in proporzione a quanto resta da pagare), su una prestazione
  scelta o come credito del paziente. Prima restavano sulla prestazione tolta e il piano sembrava
  pagato di meno.
- **Otturazioni sul dente intero.** Segnando eseguita una prestazione sulle superfici che è sul dente
  intero (come alcune arrivate dal vecchio gestionale) si sceglie se indicare le superfici, e
  aggiornare l'odontogramma, oppure eseguirla senza aggiornare l'odontogramma.
- **Modifica sede** propone la sede della prestazione nel listino (anche le superfici di una riga che
  era sul dente) e vale anche per le prestazioni in corso.

### Correzioni

- Il messaggio «Questo stato va sulle superfici di un dente» (prima «su le superfici»).

## [2.0.16] - 2026-11-11

### Novità

- **Rate del preventivo scritte a mano.** In «Genera preventivo» gli importi delle rate si
  arrotondano (la somma resta il totale: la differenza va sull'ultima rata non cambiata) e il
  «quando» di ogni rata si scrive come deve comparire nel preventivo, con l'anteprima del PDF e
  «Ricalcola dalle percentuali». Con gli importi cambiati il preventivo dice «Pagamento in 3 rate» (o
  un testo a scelta) al posto della descrizione della modalità. All'accettazione il piano di
  pagamento ha proprio quelle rate.
- **Nuova scadenza «Prima della fine dei lavori»** per le quote delle modalità di pagamento: la rata
  si chiede quando resta da finire l'ultima prestazione, prima della consegna.
- **Rigenera con le modifiche.** «Rigenera» apre la finestra di «Genera preventivo» con le scelte di
  allora, tutte modificabili, e lo stesso numero. Modificando un piano in attesa si può scegliere
  «Aggiorna lo stesso preventivo»: al salvataggio si rigenera lo stesso preventivo.
- **Preventivo cancellato.** Sparisce anche dai documenti del paziente, con i PDF e la copia firmata.
  Se aveva l'ultimo numero dato, il prossimo preventivo lo riprende; un numero più vecchio resta
  vuoto.

## [2.0.15] - 2026-11-10

### Novità

- **Riporta in bozza un piano accettato.** Per un piano accettato per errore, per le cure iniziate
  senza preventivo quando il paziente chiede il preventivo scritto o per cambiare un preventivo già
  accettato. Lo fanno il titolare e chi gestisce i preventivi, con il motivo e un riepilogo di cosa
  succede: le prestazioni eseguite, gli incassi e le fatture restano, il preventivo diventa superato,
  le rate non ancora pagate non si chiedono più. Poi si genera un nuovo preventivo o si accetta senza
  preventivo, e gli incassi vanno alle prime rate del nuovo piano di pagamento.
- **Protesi parziale sul dente.** Due disegni nuovi per lo scheletrato: l'**elemento di protesi
  parziale** (una corona con la sella, senza radici, al posto del dente mancante) e il **gancio**
  (una stanghetta sul dente che regge la protesi, che resta visibile), con le sigle EPP e GAN e la
  proposta dal nome in «Proponi i disegni».
- **Ricerca dei pazienti dall'inizio delle parole.** «nar» trova Narciso e Nardi, non più Leonardo;
  con più parole ognuna cerca l'inizio di una parola del nome o del cognome, senza badare ad accenti
  e apostrofi. Telefono, email e codice fiscale si cercano come prima.
- **Listino: il prezzo vuoto vale 0 €.** Una fascia lasciata senza prezzo si salva a 0 €, così ogni
  prestazione ha un prezzo in ogni fascia.
- **Contabilità: la scheda «Insoluti».** I piani con prestazioni eseguite e non pagate, con le cifre
  del piano e i totali, ordine, filtri, ricerca e CSV. **Credito irrecuperabile** (con motivo e
  giorno) toglie un piano dall'elenco senza toccare la contabilità; se poi c'è di nuovo da
  incassare, il piano torna segnato «di nuovo da incassare».
- **Correggere ed eliminare un incasso.** Il titolare (o chi ha il permesso) corregge importo, data e
  metodo di un incasso non fatturato, o lo elimina, con il motivo, senza che risulti annullato.
- **Il bollo e l'incasso.** Emettendo una fattura con il bollo a carico del paziente su un incasso
  che non lo comprende, Enident chiede se l'incasso aumenta di 2 € (o se il bollo era già dentro);
  un incasso registrato con il bollo dentro lo usa da solo.
- **Contabilità: la scheda «Preventivi».** Tutti i preventivi dello studio del periodo, con numero,
  paziente e piano (si aprono con un clic), tipologia, totale, stato e scadenza; filtri per stato,
  tipologia e paziente, pagine ed esportazione CSV.
- **Rigenerare e cancellare un preventivo.** Con il nuovo permesso (di norma titolare e
  amministratori): **Rigenera** rifà un preventivo in attesa con i dati di oggi del piano, con lo
  stesso numero e la stessa data (o oggi); **Cancella** toglie un preventivo in attesa, rifiutato o
  superato, con il motivo, e il numero non si riusa. Un preventivo accettato non si cancella.
- **Preventivo: il PDF subito e due scelte nuove.** Dopo **Genera preventivo** si apre direttamente
  il PDF, con Stampa, Scarica e WhatsApp. Nella finestra due caselle: **Mostra solo il totale e lo
  sconto** (le prestazioni senza il prezzo di ogni riga, in fondo listino, sconto e totale) e
  **Aggiungi lo schema dentale** (lo schema del piano con i disegni delle prestazioni, come nell'app).
  Partono come dice il modello del preventivo in Impostazioni →
  Modulistica documenti, e restano nel preventivo anche quando si riapre il PDF.
- **Preventivo: codice fiscale e niente firma del medico.** Nel PDF c'è il codice fiscale del
  paziente; resta solo la firma del paziente per accettazione.
- **Preventivi senza numero.** In Impostazioni → Modulistica documenti → Altri documenti si può
  spegnere **Numerare i preventivi**: i nuovi nascono senza numero («Preventivo del 15/06/2026»),
  quelli già numerati restano; riaccendendola si continua dal numero successivo.
- **Richiami: data di chiusura e riapertura.** Chiudendo un richiamo si sceglie la data di chiusura
  (oggi di default). Da un richiamo chiuso **Modifica chiusura** corregge data ed esito, e **Riapri**
  lo rimette tra gli aperti. La chiusura di prima resta in **Chiusure precedenti**, con chi, quando
  e l'esito.
- **Richiami: data delle note.** Ogni nota ha la sua data, oggi di default ma modificabile, e le
  note sono in ordine di data.
- **Modelli di richiamo con tipo e durata.** In Impostazioni → Modelli di richiamo si possono
  indicare il tipo di appuntamento e la durata: il richiamo creato dal modello li ricorda, e
  prendendo l'appuntamento sono già proposti.
- **In sospeso: richiami per data.** La scheda «Da richiamare» è in ordine di data del richiamo, con
  **Crescente / Decrescente**: nel crescente prima quelli da fare subito, senza data.
- **Stampa del piano di cura:** nel piano aperto il pulsante **Stampa** prepara un PDF con i dati del
  paziente, gli avvisi dell'anamnesi in evidenza, lo schema dentale con le sigle (come la vista
  «Sigle» del programma, anche per la dentatura mista e decidua), le prestazioni con lo stato e le
  loro note, le note dei denti e quelle del piano. Niente prezzi.
- **Scheda di visita:** nell'elenco dei piani di cura il pulsante **Scheda di visita** stampa un foglio
  da compilare a mano, con o senza lo stato dentale attuale: dati del paziente, avvisi dell'anamnesi,
  lo schema dei denti, le righe per esame obiettivo e diagnosi, le prestazioni
  proposte e le note.
- **Bianco e nero per i documenti clinici:** in Impostazioni → Applicazione, accanto a quella
  dell'agenda, la scelta per stampare piano di cura e scheda di visita senza colori: da fare con la
  sigla normale, in corso in un riquadro tratteggiato, eseguito in un riquadro spesso, situazione
  attuale tra parentesi. Il dente mancante ha solo la sigla «MAN», senza riquadro sul numero, e la
  scheda di visita non ha caselle sui denti.
- **Grandezza del carattere nei consensi:** nell'editor dei modelli di consenso il menu **Grandezza
  del carattere** (Piccolo, Normale, Grande, Molto grande) cambia la grandezza del testo selezionato,
  anche di una sola parola; «Normale» la toglie. Nella finestra del modello **Grandezza del testo**
  sceglie la grandezza di tutto il modello, per esempio Piccolo per far stare un consenso lungo in
  meno pagine (i titoli restano proporzionati). I consensi già generati o firmati non cambiano.

### Correzioni

- **«Cambia totale» in parti uguali:** ora divide la differenza tra le prestazioni (1.000 € in più su
  5 prestazioni: 200 € ciascuna); prima aumentavano solo le più economiche.

### Modifiche

- **Schema dentale del preventivo.** Lo schema mostra solo le prestazioni del preventivo, su denti
  disegnati normali: la situazione attuale del paziente (denti mancanti, corone o impianti già
  presenti) non compare più, anche con «Mostra lo stato attuale» acceso nel piano. Sotto lo schema
  non c'è più la legenda.

## [2.0.14] - 2026-11-08

### Novità

- **Consensi più completi:** nei modelli di consenso tre variabili nuove, il titolare del trattamento
  e il suo codice fiscale (dai dati fiscali dello studio) e la PEC dello studio. Con «Parte
  facoltativa» una parte del testo si stampa solo per i minori o le persone rappresentate, solo per le
  pazienti donne (o senza sesso indicato) oppure solo se un dato c'è. Nella finestra «Genera» si può
  dire che firma un genitore o tutore.
- **PEC dello studio:** in Impostazioni → Studio, accanto all'email.
- **Informativa privacy d'esempio aggiornata** per gli studi nuovi, da far verificare al consulente.

### Correzioni

- **Odontogramma più robusto:** uno stato o un disegno che l'app non conosce ancora (arrivato da una
  versione più nuova del server) compare come «Stato sconosciuto» con un piccolo rombo, invece di
  bloccare la scheda.

### In prova, non ancora attivi

- **Laboratori:** gli ordini importati dal vecchio gestionale hanno come data quella di invio della
  scheda, non più il giorno dell'importazione.

## [2.0.13] - 2026-11-08

### Novità

- **Tipologia da scegliere alla creazione del piano:** nella finestra «Nuovo piano» c'è il campo
  Tipologia. Con la tipologia obbligatoria parte vuoto e il piano si crea solo dopo averla scelta (la
  predefinita si propone solo con l'obbligo spento); la copia di un piano senza tipologia la chiede.
  L'obbligo si accende anche senza una tipologia predefinita.
- **Protesi fissa con impianti:** un disegno nuovo per l'arcata, per il Toronto bridge
  (o Columbus, o circolare) che comprende gli impianti: sull'odontogramma i denti dell'arcata non si
  vedono più e al loro posto ci sono sei impianti disegnati sugli elementi 2, 4 e 6 di ogni lato, con
  la protesi sopra; gli stati dei denti restano salvati e tornano visibili se la protesi si toglie. Una
  protesi fissa su impianti, una protesi fissa con impianti o un'overdenture chiudono da sole la
  protesi mobile della stessa arcata (eliminandole, la mobile torna).
- **Protesi su impianti per arcata:** nel listino e sull'odontogramma due disegni nuovi per
  l'arcata, «Protesi fissa su impianti» (Toronto, Columbus, circolare su impianti), che copre le
  corone con la barra, e «Overdenture (mobile su impianti)», la fascia tratteggiata con la barra e gli
  attacchi sugli impianti; i denti mancanti e gli impianti restano visibili sotto. «Proponi i disegni»
  le riconosce dal nome.
- **Consenso privacy nei Consensi:** la data «Consenso privacy del» non è più nella scheda del
  paziente; se era già scritta (anche dal vecchio gestionale) si vede in sola lettura nella scheda
  Consensi finché il paziente non firma il consenso privacy.
- **Appuntamenti «da spostare»:** con il clic destro su un appuntamento futuro (o dal suo
  dettaglio) **Segna da spostare**, con un motivo se serve. L'appuntamento resta al suo posto con
  un bordo tratteggiato arancione e l'icona con le frecce, e compare nella nuova scheda **Da
  spostare** della barra In sospeso. Da lì **Sposta** lo mette negli appunti e porta l'agenda al
  suo giorno: si incolla nel nuovo orario come sempre. Il segno sparisce da solo quando cambi
  data o ora, o se l'appuntamento viene annullato, non presentato o completato; oppure con **Non
  serve più**. Al paziente non arriva nessun messaggio.
- **Nota sulla prestazione quando la segni:** segnando una prestazione del piano in corso o
  eseguita, con una seduta, una fase o con «Registra seduta», c'è il campo facoltativo **Nota
  sulla prestazione**. Il testo va nel diario come nota sulla prestazione, con la data e il medico
  dell'esecuzione. Nel piano si salva con il «Salva», insieme all'esecuzione.
- **Data di aggiunta delle prestazioni:** ogni riga del piano dice quando è stata aggiunta. Per le
  prestazioni aggiunte prima di questa versione la data è quella di creazione del piano.
- **Elenco di base delle tipologie dei piani:** con l'elenco vuoto, «Usa un elenco di base» crea
  Cure (predefinita), Igiene, Implantologia, Protesi, Ortodonzia, Chirurgia e Visite.
- **Intestazione dei documenti:** il telefono dello studio è scritto a gruppi («+39 091 123 4567») e
  un dato mancante non lascia più un trattino in fondo alla riga (prescrizioni, anamnesi, preventivi,
  fatture e consensi).
- **Tipologie dei piani di cura:** come nel vecchio gestionale, ogni piano può avere una tipologia
  con la sua lettera (per esempio C = Cure, A = Igiene), da preparare in Impostazioni → Tipologie
  dei piani (con la predefinita e, a scelta, l'obbligo). La lettera colorata compare nell'elenco dei
  piani e la tipologia si cambia nel piano aperto. Nella pagina Contabilità il filtro «Tipologia»
  (generale e per ogni sezione) e nei report la sezione «Per tipologia di piano». I piani del vecchio
  gestionale arrivano con la loro tipologia.

### In prova, non ancora attivi

Le funzioni dei laboratori sono pronte ma spente: compariranno quando Enident le attiverà.

- **Laboratori (in prova, non ancora attivo):** la pagina **Laboratori** con l'elenco dei
  laboratori odontotecnici (indirizzo, PEC, numero di registrazione del fabbricante, giorni di
  lavorazione) e il listino di ognuno con i prezzi concordati, visibili solo con il permesso dei
  costi. In Impostazioni → Laboratori come la prescrizione indica il paziente, il medico proposto
  come prescrittore, cosa fare senza iscrizione all'Albo, l'avviso dei lavori non rientrati e la
  numerazione degli ordini; nella scheda dell'operatore l'iscrizione all'Albo; sui tipi di
  appuntamento la casella «Lavoro di laboratorio».
- **Laboratori, ritocchi dopo le prime prove (in prova):** la prestazione del listino dello studio si
  cerca (con la scelta del listino); gli elementi dei lavori si scelgono con lo schema dei denti, le
  arcate o la bocca, con i ruoli del ponte; «Rilevate il» e «Disinfettate con» compaiono con le
  impronte tradizionali e vanno sulla prescrizione; il paziente si può indicare con le iniziali e il
  numero di cartella; la data dell'ordine si cambia con il permesso apposito (il numero resta);
  «Genera prescrizione» salva prima le modifiche; il nome del paziente negli elenchi apre la sua
  scheda Laboratorio; dalla riga del piano si apre l'ordine; niente icona «PDF» se la prescrizione è
  stata eliminata.
- **Laboratori dal vecchio gestionale (in prova):** i laboratori del DOS si importano con il loro
  nome, indirizzo e numero di registrazione; un laboratorio già presente con lo stesso nome non si
  duplica. Anche i lavori del vecchio gestionale diventano ordini, già consegnati o in lavorazione,
  con l'etichetta «dal vecchio gestionale»: non risultano tra le dichiarazioni mancanti né tra i
  lavori da fatturare.
- **Laboratori, completamento (in prova, non ancora attivo):** nella scheda Ordini i filtri per
  prescrittore e periodo, il rientro atteso in rosso se passato e il prossimo passaggio; la scheda
  «Dichiarazioni mancanti»; «Ordina al laboratorio» nel menu della riga del piano, in evidenza per
  le prestazioni che richiedono il laboratorio; sul telefono gli ordini del paziente in sola
  lettura con «Segna rientrato».
- **Costi e fatture del laboratorio (in prova, non ancora attivo):** nella pagina Laboratori la
  scheda «Costi e fatture» con i lavori del periodo, quelli da fatturare (con i giorni dal rientro) e
  le fatture registrate; «Segna come fatturati» con numero, data e importo della fattura del
  laboratorio, «Senza fattura» con il motivo e l'esportazione in CSV.
- **Costi di laboratorio nei compensi (in prova, non ancora attivo):** il costo dei lavori di
  laboratorio di una prestazione si toglie nei compensi al posto del costo standard; nel resoconto
  il costo ha accanto da dove viene (a mano, laboratorio, standard) e il CSV la colonna «Origine del
  costo».
- **Dichiarazione di conformità del laboratorio (in prova, non ancora attiva):** nell'ordine
  «Carica dichiarazione» (un PDF, o più foto che diventano un PDF), che va nei documenti del
  paziente e si dà al paziente stampata o su WhatsApp. Consegnando senza dichiarazione Enident
  chiede la conferma; gli ordini senza dichiarazione hanno l'etichetta «Dichiarazione mancante» e
  sono nella barra In sospeso, scheda Laboratorio, con un avviso nella scheda del paziente.
- **Eliminare le prescrizioni inviate (in prova, non ancora attivo):** le prescrizioni al
  laboratorio inviate e poi rigenerate, e le copie firmate sostituite dopo l'invio, restano tra i
  documenti del paziente e le elimina solo il proprietario o chi ha il permesso nuovo «Eliminare
  le prescrizioni al laboratorio inviate e superate». Nella prescrizione i materiali allegati
  vanno a capo senza uscire dal foglio, con la spunta ✓.
- **Prescrizione sul modulo dello studio (in prova, non ancora attiva):** la prescrizione ha ora
  le due colonne Mittente e Destinatario con le partite IVA, il paziente con sesso ed età (si spegne
  nelle impostazioni), lo schema dei denti con gli elementi evidenziati, lega e lavori su impianto,
  materiali allegati con la disinfezione delle impronte, registrazioni occlusali e la tabella delle
  prove e della consegna. Nella finestra dell'ordine due parti richiudibili, «Paziente e
  precauzioni» (bruxismo, altri dispositivi, precauzioni, forma del viso) e «Materiali e
  registrazioni», e nel lavoro il tipo di lega e «Su impianto».
- **Seguire i lavori di laboratorio (in prova, non ancora attivo):** nella finestra dell'ordine i
  passaggi **Segna inviato**, **Rientrato per la prova**, **Rinviato con le correzioni**, **Rientrato
  finito** e **Consegnato al paziente**, con la cronologia e **Annulla l'ultimo passaggio** entro 24
  ore. A ogni invio si sceglie l'appuntamento della prova o della consegna, oppure **Salva e
  prenota** porta in agenda. Se il lavoro non è rientrato a meno di 48 ore dall'appuntamento,
  l'agenda lo segnala con un'icona; nel dettaglio dell'appuntamento il riquadro «Laboratorio» e
  nella barra In sospeso la scheda «Laboratorio» con i lavori in ritardo. Creando un appuntamento
  «Lavoro di laboratorio» Enident propone di collegarlo al lavoro del paziente.
- **Prescrizione al laboratorio (in prova, non ancora attiva):** nella finestra dell'ordine
  **Genera prescrizione** prepara il PDF per il laboratorio (PDF/A, adatto alla firma digitale) con
  laboratorio, prescrittore e iscrizione all'Albo, paziente secondo le impostazioni, lavori, elementi,
  colore, istruzioni, materiale inviato e consegna, senza prezzi; **Stampa** la apre e il file resta
  nei documenti del paziente. In bozza si rigenera; la prescrizione firmata si carica dalla stessa
  finestra. Senza iscrizione all'Albo lo studio sceglie se bloccarla o solo avvisare. Il testo si
  cambia in Modulistica documenti → Altri documenti → Prescrizione al laboratorio.
- **Ordini ai laboratori (in prova, non ancora attivi):** nel piano di cura si spuntano le
  prestazioni e **Ordina al laboratorio** crea l'ordine in bozza, con un lavoro per prestazione, gli
  elementi (anche i ruoli del ponte) e il lavoro proposto dal listino del laboratorio; la riga del
  piano mostra lo stato dell'ordine. Dalla scheda **Laboratorio** del paziente si fanno anche ordini
  liberi (riparazioni, ribasature) e si modificano quelli in bozza: più lavori nello stesso ordine,
  colore con la scala VITA classical o 3D-Master (anche le tinte bleach), materiale, caratteristiche,
  costo proposto dal listino, istruzioni e informazioni cliniche, scansione inviata, data di
  consegna. Numero progressivo per anno se lo studio lo vuole; annullamento con il motivo. La
  pagina Laboratori ha la scheda **Ordini** con tutti gli ordini dello studio.

### Migliorie

- **Contabilità di tutti i piani nell'elenco:** nella scheda Piani di cura ogni piano ha la riga
  con **Listino**, **Sconto** (se c'è) e **Preventivo**, come nella pagina del piano, con il numero
  del preventivo accettato. Per i piani accettati seguono pagato, da pagare e da pagare
  sull'eseguito; per quelli in bozza, in attesa, non accettati e annullati solo il pagato, se c'è,
  perché finché il piano non è accettato non è dovuto nulla. I totali in cima restano quelli dei
  piani accettati.
- **«Accettato» in giallo:** l'etichetta dei piani accettati è gialla come le prestazioni in corso;
  il verde resta per i piani completati.

## [2.0.12] - 2026-11-06

### Correzioni

- **Luogo di nascita «soppresso» per un comune che esiste ancora:** per chi è nato in un comune
  che nell'archivio ha più periodi (per esempio Milano nel 1975) la scheda scriveva «soppresso».
  Ora «soppresso» compare solo per i comuni che non esistono più; se il comune ha cambiato
  provincia la scheda dice «oggi …» con la provincia di oggi. Nei consensi e nell'esportazione il
  luogo di nascita si scrive con il nome e la provincia di oggi.
- **Lettura del documento (in prova, non ancora attiva):** lo stesso comune di nascita scritto con un'altra riga dell'archivio non
  è più un conflitto «MILANO (MI) / MILANO (MI)».

## [2.0.11] - 2026-11-05

### Migliorie

- **Niente incassi, fatture o messaggi doppi quando la connessione cade:** se dopo «Registra»,
  «Emetti» o «Invia» la risposta del server non arriva (rete che cade, server che si riavvia),
  Enident riprova da solo una volta senza il rischio di registrare due volte lo stesso incasso,
  emettere due fatture con numeri diversi o mandare due volte lo stesso messaggio. Vale per incassi,
  uso del credito, fatture, note di credito, pagamenti delle fatture, «Invia ora», risposte ai
  pazienti, documenti su WhatsApp e messaggi di prova. Se anche il secondo tentativo non ha una
  risposta certa, compare «Non siamo sicuri che il salvataggio sia andato a buon fine: ricontrolla
  prima di ripetere».
- **Niente sedute, salvataggi o schede doppie quando la connessione cade:** la stessa protezione
  vale ora anche per «Registra seduta», la seduta registrata dal piano, il «Salva» del piano di cura
  (le prestazioni segnate eseguite non si registrano due volte), le note cliniche e le rettifiche,
  i blocchi dell'agenda, la lista d'attesa, le note del giorno e i pazienti nuovi. Se una seduta è
  stata annullata con «Annulla», un tentativo arrivato dopo non la registra di nuovo.
- **Un solo invio anche con Invio e clic insieme:** i pulsanti che salvano si disattivano subito,
  quindi premere Invio e cliccare nello stesso istante (o fare doppio clic su un computer lento)
  registra una volta sola. Vale anche per «Annulla incasso», «Segna pagata» e «Ignora» dei compensi.
- **Maiuscole iniziali in nome, cognome, via e nome del piano:** nome e cognome del paziente prendono
  da soli la maiuscola iniziale di ogni parola mentre scrivi, anche dopo l'apostrofo e il trattino
  («d'angelo» → «D'Angelo», «rossi-bianchi» → «Rossi-Bianchi») e con il Bloc Maiusc, senza spostare
  il cursore; così anche la ricerca del paziente nel modulo dell'appuntamento, e «Nuovo paziente»
  parte già corretto. La via della residenza e dell'indirizzo dello studio e il nome del piano di
  cura si correggono uscendo dal campo, con i numeri romani maiuscoli («Via Vittorio Emanuele II»),
  le parole con cifre come sono («SS113») e le sigle tenute («Impianti OPT»).
- **Avviso «Sembra un doppione»:** registrando un incasso, emettendo una fattura o una nota di
  credito, aggiungendo un pagamento a una fattura o con «Invia ora», se negli ultimi 10 minuti c'è
  già un'operazione uguale (anche da un'altra postazione) Enident lo dice con l'ora, chi l'ha fatta e
  l'importo. «Annulla» lascia la finestra com'era, «Registra comunque» procede.

## [2.0.10] - 2026-11-05

### Novità

- **Note del giorno riservate:** scrivendo una nota del giorno si sceglie **Chi la vede**: tutto lo
  studio (come sempre), **Solo io**, oppure **Io e…** con i membri scelti. Per gli altri, compresi
  proprietario e amministratori, la nota non compare. Le note riservate hanno un lucchetto e, al
  passaggio del mouse, chi le vede; chi le riceve può segnarle fatte ma non modificarle.
- **Leggi documento (in prova, non ancora attiva):** nella scheda del paziente, anche nella
  creazione di un nuovo paziente, il pulsante «Leggi documento» legge con un lettore di smart card
  il chip della carta d'identità elettronica (con il CAN), del passaporto, del permesso di soggiorno
  e di altri documenti elettronici, italiani e stranieri (con numero, data di nascita e scadenza
  della zona a lettura ottica, e uno schema che mostra dove trovarli). I dati e la foto arrivano
  nella scheda con la regola di sempre: i campi vuoti si compilano, quelli diversi si scelgono uno
  per uno, e nulla cambia finché non si salva. Enident verifica anche l'autenticità del documento
  («Documento verificato», oppure un avviso), e dei documenti stranieri usa solo i dati letti con
  certezza, elencando gli altri nel riepilogo. Il CAN e i dati di accesso non si conservano. La
  funzione è spenta finché non sarà pronta: per ora non si vede.

## [2.0.9] - 2026-11-04

### Novità

- **Richiami nella scheda del paziente:** il riquadro «Richiami» mostra solo quelli da fare adesso,
  con la data del richiamo e il motivo; se non ce ne sono, in grigio il prossimo. Il nuovo pulsante
  «Tutti i richiami» apre l'elenco completo del paziente, diviso in attuali, futuri e chiusi.
- **Più richiami per lo stesso paziente:** un paziente può avere insieme più richiami messi a mano
  (per esempio «Igiene 6 mesi» e «Riapertura implantare»). Non si può creare solo un doppione
  esatto: stesso motivo e stessa data di un richiamo già aperto.
- **Modelli di richiamo:** in Impostazioni → Modelli di richiamo si preparano richiami come «Igiene
  6 mesi», con motivo, intervallo e note. Nel nuovo richiamo il menu «Modello» compila motivo e note
  e mette la data: oggi più l'intervallo.
- **Anamnesi più veloce:** si risponde anche da tastiera (frecce per passare da una domanda
  all'altra, S per Sì, N per No). Nelle domande Sì/No con note si sceglie con quale risposta si
  aprono note e rischi. Dopo «Crea documento» si apre subito l'anteprima del PDF da stampare.

- **Leggi CIE (in prova, non ancora attiva):** nella scheda del paziente, anche nella creazione di
  un nuovo paziente, il pulsante «Leggi CIE» legge con un lettore di smart card i dati della carta
  d'identità elettronica: si appoggia la carta, si scrive il CAN (le 6 cifre in basso a destra sul
  fronte) e i campi vuoti si compilano; quelli diversi si sostituiscono o si lasciano uno per uno.
  Poi si controlla e si salva come sempre. Solo nell'app installata sul computer. Nella scheda
  anche la sezione «Documento d'identità» con data, autorità e Stato di rilascio. Anche la foto del
  documento: se la scheda non ne ha una diventa la foto della scheda, altrimenti si sceglie tra le
  due affiancate; si salva con la scheda. La funzione è spenta finché non sarà pronta: per ora non
  si vede.

### Correzioni

- **Otturazioni ripetute:** un'otturazione eseguita su una superficie già otturata (o una corona,
  una faccetta, una sigillatura rifatta) non dà più l'errore di stato incompatibile: lo stato di
  prima si chiude e ne nasce uno nuovo. Se si torna indietro ed elimina lo stato nuovo, quello di
  prima torna com'era.

## [2.0.8] - 2026-11-04

### Novità

- **Fatture, numeri mancanti:** se nella serie dell'anno manca un numero (saltato o di una fattura
  eliminata) la fattura nuova lo dice («Manca il numero 12 (e 15)») e propone di usarlo, con una data
  tra la fattura prima e quella dopo, oppure di continuare con il prossimo.
- **Fatture, per il proprietario dello studio:** si elimina anche una fattura che non è l'ultima
  (con il motivo, e non se è stata inviata al Sistema TS o ha note di credito), e nella modifica si
  cambia la data, tra quella della fattura prima e quella dopo.
- **Piani di cura, superfici di denti diversi:** con Ctrl+clic si scelgono superfici su più denti
  insieme (per esempio la vestibolare di cinque denti); la prestazione si aggiunge con una riga per
  dente.
- **Note del diario:** si vede l'operatore (non solo l'account che l'ha scritta), e con Modifica e
  Rettifica si cambiano anche operatore, data e gravità.

### Cambiamenti

- **Da richiamare:** «Da richiamare» dalla scheda del paziente e «+ Aggiungi» dall'agenda aprono lo
  stesso modulo della modifica di un richiamo, con «Da richiamare il» e l'appuntamento desiderato; il
  richiamo si crea solo con «Salva».
- **Piani di cura:** l'elenco parte dai piani creati più di recente.
- **Da pagare:** in arancione solo quando manca qualcosa da pagare.

## [2.0.7] - 2026-11-03

### Cambiamenti

- **Google Calendar:** dopo il consenso di Google, la pagina «Quasi fatto» ti riporta in Enident,
  dove il collegamento si completa con l'account da cui l'hai avviato, entro 10 minuti. Un link di
  Google preparato da un'altra persona non può più collegare il tuo calendario al suo account.

### Correzioni

- **Agenda con due postazioni insieme:** un appuntamento appena annullato da un'altra postazione (o
  dal paziente) non torna «confermato», e lo stesso annullato non si riprogramma due volte. Un blocco
  e un appuntamento creati nello stesso momento non si sovrappongono più, e due appuntamenti dello
  stesso paziente alla stessa ora nemmeno.
- **Risposte ai promemoria:** il «Sì» conferma l'appuntamento del messaggio a cui il paziente ha
  risposto, anche quando ha ricevuto più promemoria. Con due sedi sullo stesso account e mittente
  Twilio, esiti e risposte arrivano alla sede giusta.
- **Promemoria:** un paziente archiviato dopo che il promemoria era già stato programmato non lo
  riceve più; tornato attivo, il promemoria riparte.
- **Fatture:** l'imposta di bollo di una fattura su prestazioni già incassate non diventa credito del
  paziente; eliminando una nota di credito totale la fattura torna pagata con i suoi incassi; una
  fattura non si può modificare sotto il totale delle sue note di credito. Eliminando l'ultima fattura
  dopo un numero saltato, la numerazione torna all'ultima fattura vera (o all'ultimo numero impostato a
  mano). Il credito degli incassi del vecchio gestionale che non si fatturano non paga più una fattura
  nuova.
- **Piano di pagamento:** ripristinare una prestazione dopo che le rate erano sparite non dà più errore.
- **Scheda del paziente con due postazioni:** se un'altra postazione cambia il paziente mentre la
  scheda è aperta, i campi che non hai toccato si aggiornano da soli e non risultano più «Modifiche non
  salvate». Se avete cambiato lo stesso campo, un avviso lo dice: restano i tuoi valori, oppure
  **Usa i valori salvati**. Salvando si mandano solo i campi cambiati da te.
- **Uscita dalla scheda del paziente:** con modifiche non salvate, passando a un altro paziente, a
  un'altra scheda, a un'altra pagina o chiudendo la finestra compare «Salvare le modifiche?», come nel
  piano di cura.
- **Date:** «non nel futuro» (nascita, consenso, decesso, opposizione al Sistema TS) segue il giorno
  dello studio, anche quando il computer è su un altro fuso orario.
- **Contabilità più veloce:** il riepilogo e l'elenco degli incassi di molti anni si aprono in una
  frazione di secondo, e il riepilogo dei pagamenti di un paziente con molti piani è più rapido.
- **Cambio di ambiente:** una risposta in ritardo dell'ambiente appena lasciato non chiede più un
  aggiornamento che non serve.
- **Sicurezza:** chi viene tolto dallo studio smette subito di ricevere gli aggiornamenti in tempo
  reale; gli allegati WhatsApp si aprono con il loro tipo vero; i codici sbagliati dell'autenticazione
  a due fattori contano anche da indirizzi diversi.

## [2.0.6] - 2026-11-03

### Novità

**Nel piano di cura tutto si salva con «Salva»**
- **Esecuzioni insieme alle altre modifiche:** cambi di stato, fasi, sedute, «Ripristina» e correzioni
  di collaboratore, costo e divisione restano tra le modifiche non salvate, come i prezzi, e si
  scrivono tutte insieme con **Salva** (o Ctrl+S).
  - La riga mostra lo stato nuovo tratteggiato, con «non salvato».
  - Un errore si toglie con **Annulla modifiche**.
  - Non serve più «Salva e continua» prima di cambiare uno stato.
- **Un solo controllo prima di salvare:** una finestra raccoglie ciò che va confermato (un preventivo
  che non vale più, una prestazione già in una liquidazione chiusa). Diario, odontogramma, contabilità
  e compensi si aggiornano al salvataggio.
- **Anteprima degli esiti:** prima del «Salva» lo schema del piano mostra tratteggiato come sarà
  l'odontogramma (per esempio il dente mancante dopo un'estrazione). Se al salvataggio
  l'odontogramma era cambiato, un avviso dice quali denti sono diversi.
- **Se un'altra postazione ha cambiato il piano**, le tue modifiche non salvate non si perdono.
  - L'app rilegge il piano e rifà sopra prezzi, righe, dati del piano ed esecuzioni.
  - La finestra «Il piano è cambiato» elenca ciò che non si è potuto rifare. Per lo stesso campo
    cambiato da tutti e due, resta il valore dell'altro, con i due valori a confronto.
  - Se nel frattempo il piano è stato accettato, le altre modifiche si mettono da parte finché non
    salvi le esecuzioni, poi tornano da sole.

**Prestazioni eseguite**
- **«Eseguita tutta»:** in una prestazione con le fasi segna eseguite in un colpo tutte le fasi che
  mancano, con lo stesso collaboratore e la stessa data. Ogni fase matura il suo compenso come se
  fosse stata segnata da sola.
- **Riportare a «Da eseguire»** una prestazione con fasi eseguite chiede conferma con l'elenco delle
  fasi che si annullano (restano nel diario, barrate).
- **Prezzo delle prestazioni in corso ed eseguite:** si cambia come sulle altre, ma mai sotto quanto è
  già pagato o fatturato. Prezzo nel diario, rate e compensi si aggiornano da sé; se la prestazione è
  in una liquidazione chiusa, la differenza va nella successiva.

**Agenda**
- **Annulla dopo «Registra seduta»:** per 30 secondi compare «Seduta registrata» con **Annulla**, che
  riporta tutto com'era: prestazioni e fasi, diario, odontogramma, compensi, rate e lo stato
  dell'appuntamento se l'hai appena segnato completato. Se nel frattempo qualcuno ha cambiato il
  piano, l'appuntamento o l'odontogramma, non annulla e dice perché.

### Correzioni e sicurezza

**Non perdi più il lavoro**
- **Server momentaneamente irraggiungibile:** durante un aggiornamento del server o con la rete che
  cade l'app non ti fa più uscire dall'account. In alto compare «Server non raggiungibile, riprovo…»;
  quando il server torna i dati si rileggono da soli e le modifiche non salvate restano.
- **Salvataggio senza risposta:** dopo un minuto «Salvataggio…» finisce con «Esito incerto: controlla
  prima di riprovare», e le modifiche restano.
- **Errori in italiano:** al posto della pagina d'errore in inglese c'è un messaggio con **Ricarica**.
  Se si rompe solo una parte del piano, le modifiche non salvate restano: **Riprova** e poi **Salva**.
- **Aggiornamento con modifiche aperte:** prima di aggiornare l'app ti chiede di salvare il piano
  (**Salva** oppure **Aggiorna senza salvare**). Nella versione web «Aggiornamento necessario» propone
  **Ricarica**, e dopo un aggiornamento la pagina si ricarica da sola.

**Soldi**
- **Rate pagate due volte:** un incasso su una parte del piano non paga più le rate anche con la parte
  rimasta credito, e usando poi il credito le rate non risultano pagate più dell'incassato.
- **Due postazioni insieme:** una fattura o un incasso sulla stessa prestazione, fatti nello stesso
  momento da due postazioni, non la fatturano né la pagano due volte: la seconda fattura dice che il
  residuo non basta, il secondo incasso diventa credito del paziente.
- **Elenco delle fatture completo:** «Fatture emesse» e «Da fatturare» mostrano tutto, 50 righe per
  volta con il totale e **‹ ›**; **Solo le non pagate** trova anche quelle più vecchie.

**Promemoria**
- **Niente doppioni:** riaprendo «Promemoria del giorno» subito dopo un invio, chi ha il promemoria
  ancora in partenza risulta già avvisato e non riceve un secondo messaggio; lo stesso per il
  promemoria automatico.
- **Niente promemoria in ritardo:** un promemoria rimasto in attesa non parte più se l'appuntamento è
  già iniziato, annullato o spostato.

**Dati e sicurezza**
- **Password:** cambio password, eliminazione dell'account e passaggio di proprietà contano le password
  sbagliate come l'accesso: dopo 5 errori bisogna aspettare qualche minuto.
- **Cancellazione definitiva più completa:** cancellando un paziente si tolgono dal registro delle
  attività anche i dati dei suoi genitori e tutori e il nome dei suoi documenti.
- **Segnalazioni degli errori senza dati dei pazienti:** non contengono più i testi delle schede
  dell'agenda, le ricerche dei pazienti e i link dei documenti.
- **Esportazione dei dati dello studio:** funziona anche con decine di migliaia di prestazioni nei piani.

## [2.0.5] - 2026-11-02

### Novità
- **Compensi dei collaboratori:** una funzione nuova che lo studio accende quando vuole. Finché resta
  spenta l'app è come prima.
- **Regola del collaboratore:** in **Impostazioni → Operatori**, nella sezione **Compensi** del
  collaboratore, si sceglie su cosa matura il compenso:
  - sull'eseguito o sull'incassato;
  - sul prezzo applicato o su quello di listino, con il costo da togliere o no;
  - dalla data d'inizio della regola.

  Poi una tariffa per ogni listino, in percentuale o a quota fissa. Le regole le vedono il titolare
  e gli amministratori; le modifica il titolare.
- **Quote singole prestazioni:** nella finestra omonima si danno quote diverse a singole
  prestazioni, genere per genere, con il compenso stimato e «Valorizza tutte le righe».
- **Fasi, costi e divisione:**
  - una prestazione del listino può avere le **fasi** (per esempio chirurgia e protesi di un
    impianto): ogni fase si segna eseguita da sola, anche da un collaboratore diverso, e può
    avere il suo esito sull'odontogramma;
  - ogni prestazione può avere un **costo standard**, anche diverso per collaboratore;
  - una prestazione senza fasi si può **dividere tra più collaboratori**.

  Nel diario si vede la fase eseguita.
- **Pagina Compensi** (dalla Contabilità): per collaboratore e periodo, quanto è maturato, già
  liquidato e da liquidare, con il dettaglio di ogni prestazione e l'esportazione CSV.
- **Liquidazioni:**
  - «Prepara liquidazione» per un collaboratore e un periodo, poi **chiudi** e **segna pagata**
    con data e metodo;
  - le **rettifiche** delle liquidazioni precedenti (un prezzo, un incasso o un costo cambiati,
    un'esecuzione annullata) arrivano nella liquidazione successiva. Si possono ignorare con il
    motivo;
  - il **PDF del prospetto** si scarica o si stampa;
  - cambiare un'esecuzione già liquidata chiede conferma.
- **I miei compensi:** il collaboratore abilitato dal titolare trova, nel menu sul suo nome, i
  propri compensi e le proprie liquidazioni chiuse o pagate.

## [2.0.4] - 2026-10-31

### Novità
- **Consensi del paziente:** nuova scheda **Consensi** con lo stato di ogni consenso (da firmare,
  firmato con la scadenza, scaduto). **Genera** crea il PDF compilato con i dati del paziente, da
  stampare, scaricare o inviare su WhatsApp. **Firmato** registra la firma con la data e chi ha
  firmato, con la copia scansionata facoltativa; **Carica firmato** la registra con la copia. La
  scadenza parte dal giorno della firma.
- **Documenti del paziente:** nuova scheda **Documenti** con tutti i file del paziente (radiografie,
  foto cliniche, referti, consensi, anamnesi, preventivi, fatture…): filtro per tipo, ricerca,
  anteprima, download, caricamento di più file insieme, rinomina ed eliminazione.
- **Eliminare i documenti generati:** un consenso generato e non firmato, il documento di un'anamnesi
  da firmare, il PDF di un preventivo o del diario si eliminano (con la conferma) e si possono
  rigenerare. Le copie firmate, i PDF di preventivi accettati o firmati e quelli delle fatture non si
  eliminano: il pulsante dice perché.
- **Modulistica documenti:** in **Impostazioni → Modulistica documenti** tre schede: Anamnesi (i
  questionari e il documento stampato), Consensi e Altri documenti (preventivo e fattura). I consensi
  si scrivono come in un documento (titoli, grassetto, elenchi, tabelle, interruzioni di pagina) con
  le variabili del paziente e dello studio, attivi o no, obbligatori o no, con la scadenza in mesi;
  modificare un modello già usato crea una nuova versione. La sezione «Anamnesi» delle impostazioni
  non c'è più.
- **Anamnesi firmata e scadenza:** un'anamnesi resta «non firmata» finché non si preme **Firmata**
  (con la data e chi ha firmato, anche senza aver stampato il documento) o non si carica la copia
  firmata. La scadenza parte dal giorno della firma, con i mesi scritti nel questionario; lasciandoli
  vuoti l'anamnesi non scade.
- **Avviso «Da firmare» e segno in agenda:** l'anamnesi mancante, non firmata o scaduta e i consensi
  obbligatori da firmare o scaduti compaiono nella scheda del paziente (con il link all'anamnesi) e in
  un'icona arancione sugli appuntamenti dell'agenda, per esempio «Da firmare: Anamnesi (scaduta),
  Privacy». Si aggiornano da soli quando si registra la firma.
- **Piani di cura, ripristino:** un piano annullato si riporta com'era con **Ripristina piano** (o con
  **Annulla** nell'avviso subito dopo l'annullamento), con le prestazioni, i preventivi e il piano di
  pagamento.
- **Piani di cura, annullamento:** un piano con una fattura, un pagamento o una prestazione eseguita o
  iniziata non si annulla più; «Annulla il piano» è disattivato con il motivo.
- **WhatsApp dei numeri del paziente:** ogni numero ha lo stato **Non lo so**, **Funzionante** o
  **Non funzionante**, con l'icona verde o rossa accanto al numero nella scheda del paziente e in
  quella dell'appuntamento. Si aggiorna da solo quando un WhatsApp viene consegnato o non può
  arrivare, e si cambia a mano. Prende il posto del segno «WhatsApp non raggiungibile».
- **Avviso prima dell'invio:** mandando un WhatsApp a un numero non funzionante (Invia ora, promemoria
  del giorno, risposte dalle Comunicazioni, invio dei PDF) Enident chiede se provare comunque.

### Correzioni
- **Agenda:** la barra di scorrimento delle note del giorno compare solo quando le note non entrano.

## [2.0.3] - 2026-10-29

### Novità
- **Unire due schede dello stesso paziente:** nella scheda, **Unisci con un altro paziente** (proprietario
  e amministratori). Si sceglie la scheda giusta, si vede cosa passa (appuntamenti, piani, documenti…)
  e quali campi vuoti si completano; poi la scheda doppia viene eliminata e tutto è nella scheda giusta.
- **Fatture del vecchio gestionale:** le fatture portate dal vecchio gestionale compaiono tra le fatture
  emesse con l'etichetta «vecchio gestionale». Non hanno il PDF e non si mandano al Sistema TS; aprendole
  in modifica o per una nota di credito un avviso lo ricorda. La numerazione del 2026 continua dall'ultimo
  numero usato nel vecchio gestionale.
- **Incassi del vecchio gestionale:** gli incassi di prima del 2026 portati dal vecchio gestionale sono
  segnati «non fatturato (DOS)» e non compaiono tra quelli da fatturare.
- **Note del vecchio gestionale:** le note dei piani e dei denti arrivano nel diario come note del paziente,
  sul dente o generali, anche quelle dei piani che non sono stati portati in Enident.
- **Da richiamare:** i richiami ancora da fare del vecchio gestionale compaiono nella lista «Da richiamare».
- **Odontogramma dei pazienti portati dal vecchio gestionale:** la situazione segue l'ultima prestazione
  eseguita sul dente (un lavoro rifatto sostituisce quello di prima); le corone vicine fatte lo stesso giorno
  su un dente mancante diventano un ponte; le otturazioni registrate solo con le superfici (O, MOD, OV…)
  compaiono sulle loro superfici, con il disegno dell'otturazione anche nei piani.

## [2.0.2] - 2026-10-28

### Novità
- **Agenda:** la griglia è più larga e le note del giorno occupano meno spazio. Nel pannello «In sospeso» le schede (Lista d'attesa, Da richiamare, Da incassare) vanno a
  capo quando il pannello è stretto, così si vedono tutte con il loro numero.
- **Lista d'attesa:** un clic su un paziente in lista apre la sua voce: si cambiano tipo, durata,
  operatore preferito, priorità, preferenze e note, o si segna «Già contattato». Il trascinamento
  sull'agenda funziona come prima.
- **Da richiamare:** «Salva» salva le modifiche e lascia il richiamo aperto; per chiuderlo c'è
  «Chiudi richiamo», a parte, che chiede com'è andata (Fatto o Non serve più) e avvisa che il
  richiamo esce dalla lista. Dopo la chiusura, per qualche secondo, «Annulla» lo riapre.
- **Canale preferito del paziente:** «Nessuno» ora si chiama **Nessuna preferenza** e c'è la nuova
  scelta **Non vuole essere contattato**, che esclude ogni messaggio automatico. In Impostazioni →
  Promemoria si sceglie il **canale per i pazienti senza preferenza** (all'inizio «Nessuno»: finché
  non lo cambi non cambia niente). «Invia ora» avvisa se il paziente non vuole essere contattato.
- **Anamnesi:** le domande a risposta aperta lasciate vuote non contano più come risposte mancanti,
  e nel documento stampato non hanno «Nessuna risposta».
- **Piani di cura:** «Ctrl+S per salvare» accanto al «Salva»; sotto lo stato delle prestazioni
  eseguite o in corso c'è la data; il nuovo comando **«Aggiorna i disegni dal listino»** riprende
  disegni ed esiti dal listino di oggi per le prestazioni da eseguire o in corso.
- **Odontogramma:** un impianto eseguito su un dente mancante prende il suo posto (prima l'esito era
  rifiutato); i denti da latte segnati sui permanenti stanno nello schema permanente; nella striscia
  «Bocca/Generale» un'icona per prestazione.
- **Telefoni:** fino a dieci numeri per paziente nella scheda anagrafica (prima tre). Arriva senza
  aggiornare l'app, quando lo studio passa tutti i computer alla versione 2.0.1 o successiva.
- **Contabilità** (con le fatture attive): in alto il periodo (oggi, questo mese, mese scorso,
  quest'anno o dal… al…), ricordato su ogni computer, e il riepilogo di fatture e incassi del
  periodo: totale, IVA, imposta di bollo, note di credito, da incassare; incassi per metodo,
  tracciabili, già fatturati e da fatturare. «Fatture emesse» segue il periodo, e la nuova scheda
  «Incassi» elenca gli incassi con i filtri e l'esportazione in CSV.

### Correzioni
- La stampa (agenda, report, QR code, documenti) chiedeva di accedere nella finestra principale
  quando «Accesso automatico all'avvio» era spento o il nuovo accesso era scaduto, e in quel caso
  la sessione salvata veniva cancellata. Ora la finestra di stampa usa la sessione della finestra
  principale già collegata.

## [2.0.1] - 2026-10-25

### Novità
- L'app ora si chiama **Enident**: nel menu Start, tra le app installate, nel titolo della
  finestra, nelle email e nelle pagine web.

### Da sapere
- Chi ha la versione precedente: disinstalla «Enident Planner» (Impostazioni → App → App
  installate), installa «Enident» dalla pagina di download e rifà l'accesso. La nuova app non
  prende il posto della vecchia da sola: per Windows è un'app diversa.

## [2.0.0] - 2026-10-25

### Novità
- Nome per i messaggi: nella scheda del paziente puoi scrivere come chiamarlo nei messaggi
  (per esempio «Mirko» per «Gioacchino Mirko»). Nei testi dei promemoria lo inserisci con
  {nome_paziente}.
- Nome del destinatario su ogni numero: accanto a un numero di telefono puoi scrivere a chi
  appartiene (per esempio «Maria», la mamma di un bambino). I messaggi a quel numero si rivolgono
  a lei con {nome_destinatario}, nei template e nei modelli WhatsApp.
- Conversazione WhatsApp nella scheda del paziente: dal riquadro dei messaggi vedi tutti i
  WhatsApp scambiati con il paziente, su tutti i suoi numeri.
- Foto e documenti su WhatsApp: le immagini e i documenti che i pazienti mandano su WhatsApp si
  vedono nella loro conversazione (le immagini come miniature).
- SMS di riserva: se un WhatsApp non arriva perché il numero non usa WhatsApp, Enident può
  mandare un SMS al suo posto (Impostazioni → WhatsApp). Parte spento: lo accendi tu, se vuoi
  pagare anche gli SMS. Nella scheda del paziente un avviso dice quando il numero non è
  raggiungibile su WhatsApp.
- Richiami: ogni richiamo ha lo storico delle note, con chi le ha scritte e quando, e una data
  «Da richiamare il …» che si sposta (Domani, Tra una settimana, Subito). Il filtro «Quando» ha
  anche «Personalizzato», con le date da… a….
- Agenda, colori delle stanze: se colori gli appuntamenti per stanza, in fondo all'agenda c'è
  la legenda dei colori. Nelle tendine di operatore e stanza ogni voce ha il suo pallino colorato.
- Il tuo nome: il nome del tuo account si cambia da Impostazioni account → Account.
- Avviso prima della scadenza dell'accesso: scegli con quanto anticipo l'app ti avvisa che
  dovrai rifare l'accesso (da 1 ora a 2 giorni, oppure mai), in Impostazioni → Applicazione →
  Sicurezza della postazione.

### Migliorie
- Gli appuntamenti brevi, su una riga sola, mostrano le note accanto al nome del paziente.
- L'avviso di scadenza dell'accesso segue la scadenza che arriva prima, quella dello studio o
  quella della postazione, e non compare più se l'accesso va rifatto ogni giorno.
- Il piano non si acquista più dall'app: per attivarlo o cambiarlo, l'app dice chi contattare.
- Un SMS o un WhatsApp il cui invio non è certo (per esempio per un problema di rete) non parte
  una seconda volta: in Comunicazioni compare come «Esito incerto» e si riprova a mano.
- Nei richiami il pulsante «Salva» è arancione come negli altri moduli.
- I pulsanti e le voci di menu non hanno più i puntini in fondo (per esempio «Rispondi»,
  «Riprogramma», «Sposta»).
- Indirizzo dello studio in campi (via, civico, CAP, comune), come la residenza dei pazienti.
- Agenda: mentre si aggiorna compare una piccola rotellina al posto della scritta
  «Aggiornamento…», e la barra in alto non si sposta più.

### Correzioni
- Il server resta veloce anche con molti studi collegati insieme: niente più uscite dall'account
  quando è molto occupato.
- Correzioni minori nell'agenda, nei richiami e nei messaggi.

### Gestionale Enident (per gli studi che lo provano)
Queste funzioni si vedono solo negli studi in cui il gestionale Enident è attivo.
- Scheda del paziente nuova: anagrafica completa, residenza in campi, foto, genitori e tutori,
  referente per le fatture. «Salva» sta in una barra fissa in alto, con «Modifiche non salvate»;
  si salva anche con Ctrl+S. Scelto il CAP, l'elenco dei CAP si chiude; non si apre da solo quando
  il CAP salvato è già giusto, e scrive «1 paziente» al singolare.
- Piani di cura: prestazioni su denti, superfici e zone, «Modifica sede», preventivo con il PDF e
  la copia firmata, accettazione anche senza preventivo, stati delle prestazioni, note del piano;
  nell'intestazione del piano il totale si chiama «Preventivo». La striscia «Bocca/Generale» dello
  schema è più evidente.
- Contabilità del piano: una finestra grande con le cifre del piano e la tabella delle prestazioni
  (prezzo, pagato, fatturato, da fatturare, residuo). Si selezionano le prestazioni: «Registra
  incasso», «Usa il credito», «Fattura acconto» e «Fattura saldo» si aprono con spuntate solo
  quelle (senza selezione, tutte); dopo l'operazione la selezione si azzera. Le sedi con molti
  denti si leggono in breve («11–18, 21–22»).
- Incassi sulle prestazioni: ogni incasso va sulle prestazioni del piano, con la quota di ognuna
  proposta in proporzione e modificabile; quello che avanza resta credito del paziente. «Da
  abbinare» collega incassi e fatture non pagate.
- Fatture e ricevute: dati fiscali dello studio, numerazione, fatture di acconto e di saldo sulle
  prestazioni del piano con l'importo di ognuna, imposta di bollo («Marca da bollo
  sull'originale»), incasso registrato insieme alla fattura, fatture non pagate, note di credito,
  invio al Sistema Tessera Sanitaria. Prima di emettere, «Anteprima PDF» mostra la fattura senza
  salvarla. Se mancano dati dello studio o del paziente l'app lo dice e «Apri la scheda del
  paziente» porta dritto all'anagrafica giusta.
- PDF su WhatsApp: preventivi, fatture e diario si mandano al paziente su WhatsApp; i documenti
  ricevuti si salvano tra quelli del paziente.
- Schema dei denti: si selezionano più denti premendo su uno e trascinando sugli altri (con Ctrl si
  aggiungono, Esc annulla). Nel piano di cura Ctrl+S salva le modifiche.
- Documenti: il luogo accanto alla data è il comune dello studio (per le fatture quello della sede
  fiscale), non più un pezzo dell'indirizzo come «1».

## [1.2.1] - 2026-10-13

### Novità
- Il titolare può richiedere l'autenticazione a due fattori a tutti i membri dello studio
  (Impostazioni → Studio → Sicurezza; serve averla attiva sul proprio account). Chi non l'ha
  riceve un'email e ha 14 giorni, con un avviso nell'app e «Attiva ora»; dopo, per usare lo
  studio deve attivarla.
- In Impostazioni → Membri, accanto a ogni membro, «2FA attivo» o «2FA non attivo».

## [1.2.0] - 2026-10-12

### Novità
- Autenticazione a due fattori, facoltativa per ogni account (Impostazioni account → Account):
  all'accesso, oltre alla password, serve il codice di 6 cifre di un'app di autenticazione sul
  telefono (Google Authenticator, Microsoft Authenticator…). All'attivazione ricevi 10 codici di
  recupero, da conservare per entrare se perdi il telefono; si possono rigenerare.
- Dopo 30 giorni dall'ultimo accesso con la password (o meno, se uno studio lo chiede) la
  postazione chiede di nuovo di accedere; il giorno prima un avviso lo ricorda.

## [1.1.1] - 2026-10-08

### Migliorato
- Aprendo la scheda del paziente dal nome nel dettaglio di un appuntamento, in cima alla scheda
  c'è «‹ Torna all'appuntamento»: riporta all'agenda con lo stesso appuntamento di nuovo aperto.

## [1.1.0] - 2026-10-08

### Novità
- Importazione dei pazienti da un altro gestionale (solo il proprietario, in Impostazioni →
  Importa pazienti): si carica il file dell'anagrafica, si verifica il riepilogo e si importa.
  I pazienti già nello studio vengono riconosciuti e completati senza sovrascrivere nulla; per i
  casi dubbi (omonimi) decidi tu se collegarli a un paziente o crearne uno nuovo.
- Il formato del file da importare è descritto nella stessa pagina, campo per campo, con lo
  schema e un file di esempio da scaricare per chi prepara l'esportazione.
- Un'importazione si può annullare: i pazienti creati vengono eliminati e le schede completate
  tornano come prima, senza toccare ciò che è stato modificato o usato dopo.
- Scegliendo il paziente per un appuntamento o per la lista d'attesa, l'elenco mostra la data di
  nascita prima del telefono: tra due omonimi si sceglie quello giusto. La data compare anche
  accanto al paziente già scelto.

## [1.0.1] - 2026-10-07

### Novità
- Agenda più veloce da tastiera: Pag giù e Pag su passano al giorno aperto successivo o
  precedente, saltando fine settimana, festività e chiusure dello studio; F7 e F6 vanno avanti o
  indietro di una settimana (nella vista mensile di un mese). Le frecce ‹ › restano come prima e
  il loro suggerimento ricorda le nuove scorciatoie.

## [1.0.0] - 2026-10-07

### Novità
- La guida di Enident Planner: dal menu con il tuo nome (sul telefono in Altro) la voce «Guida»
  apre nel browser le istruzioni passo passo, con le immagini, su enident.it/guida.

## [0.11.3] - 2026-10-07

### Novità
- L'agenda si usa anche da tastiera: con Tab si entra nella griglia, le frecce passano tra gli
  orari liberi e gli appuntamenti, Invio apre o crea, Maiusc+F10 apre il menu, Esc toglie la
  selezione. Nella barra c'è «+ Nuovo appuntamento».
- Lista d'attesa: «Prenota…» su ogni paziente apre il nuovo appuntamento già compilato, senza
  trascinare (anche sul telefono).
- Più accessibile con i lettori di schermo: le operazioni riuscite in agenda vengono annunciate, i
  giorni dei calendari hanno il nome completo e i menu si usano con le frecce.
- Le finestre tengono il cursore al loro interno, lo rimettono dov'era alla chiusura e hanno la ×
  per chiuderle, anche sul telefono.

### Correzioni
- Testi più leggibili: orari, giorni chiusi e voci spente avevano poco contrasto.
- Meno attese dopo ogni modifica in agenda: si ricarica solo ciò che è cambiato, e con il tempo
  reale attivo l'app interroga il server più di rado.
- Dopo una disconnessione il collegamento in tempo reale si riapre prima.
- La scadenza degli inviti si mostra nel fuso dello studio.
- Un appuntamento può durare al massimo 24 ore: per assenze più lunghe si usa un blocco.
- Esportazione dei dati dello studio più leggera per il server anche con molti dati.

## [0.11.2] - 2026-10-07

### Correzioni
- L'app si apre più in fretta: ogni pagina si carica quando serve, e la pagina pubblica di
  prenotazione online scarica meno della metà di prima.
- Agenda più fluida con molti appuntamenti: selezionare, trascinare e il passare dei minuti non
  ridisegnano più tutta l'agenda. La vista mensile legge solo il numero di appuntamenti per giorno.
- Orari di apertura: «Aggiungi fascia» dopo una fascia che chiude tardi (per esempio alle 22:30)
  proponeva una fascia sovrapposta, rifiutata al salvataggio; ora parte dalla chiusura, e quando la
  giornata è piena il pulsante si disattiva.
- Comunicazioni: premendo «Pagina successiva» appena aperta la pagina si tornava alla prima.

## [0.11.1] - 2026-10-06

### Correzioni
- Prenotazione online: a settembre si possono di nuovo scegliere i giorni di ottobre (il cambio
  dell'ora bloccava il calendario del mese). I giorni e gli orari a cavallo del cambio dell'ora
  sono giusti, e l'anticipo massimo si conta in giorni di calendario.
- Accendendo o modificando una regola dei promemoria non parte più una raffica di messaggi: i
  promemoria la cui ora d'invio è già passata si saltano, con il motivo. Ai pazienti eliminati non
  arrivano più promemoria.
- Più affidabilità: un problema in una parte del servizio non ferma più l'invio dei promemoria e
  delle email; nessun promemoria doppio. Accettare una richiesta online mentre scade, o premere
  due volte «Accetta» o «Riprova», non manda più messaggi doppi o contraddittori, e un
  accettazione con spostamento non resta salvata a metà se c'è un conflitto.
- Comunicazioni più veloci con molti messaggi.

## [0.11.0] - 2026-10-06

### Correzioni
- Più sicurezza per gli SMS e i WhatsApp: le risposte dei pazienti e gli esiti di consegna arrivano
  solo allo studio che ha inviato il messaggio, verificati con le sue credenziali.
- Più protezione dell'account: limiti ai tentativi ripetuti di registrazione, accesso, recupero
  della password, reinvio dell'email di conferma e inviti, con un'attesa che cresce se si insiste.
  Dopo 5 password sbagliate l'accesso si blocca per 15 minuti solo dal dispositivo che ha
  sbagliato: chi prova da fuori non può più tenere fuori il titolare.
- Esportazioni e report in CSV: un nome o una nota che inizia con =, +, - o @ non viene più
  eseguito come formula da Excel.

## [0.10.8] - 2026-10-06

### Novità
- Versione web installata sul telefono: icona a tutto tondo con il fondo arancione fino ai bordi,
  che Android ritaglia nella forma del telefono (cerchio, goccia, quadrato arrotondato) senza
  tagliare il disegno, e icona dedicata per la schermata Home dell'iPhone e dell'iPad.

## [0.10.7] - 2026-10-06

### Novità
- «+ Da richiamare» nella lista Da richiamare (barra laterale dell'agenda, pagina completa e
  telefono): si cerca il paziente come in agenda, anche nuovo al volo, con motivo scritto,
  priorità, assegnatario e, se serve, i dati dell'appuntamento desiderato.
- Il pulsante che apre la barra laterale dell'agenda ora si chiama «In sospeso» e conta le voci
  della lista d'attesa più i pazienti da richiamare; si apre sulla scheda che ha voci (prima la
  lista d'attesa). Lo stesso in fondo all'agenda del telefono, dove ora c'è anche Da richiamare.
- Più sicurezza sui dati: ogni mese, di notte, l'ultimo backup del database viene ripristinato
  per prova in un database temporaneo (poi cancellato), per essere certi che si possa davvero
  recuperare; l'esito arriva per email all'amministratore del servizio.
- Agenda più pulita: lo stato dell'appuntamento è ora un piccolo badge colorato in alto a destra
  del riquadro, accanto alle altre icone (da richiamare, promemoria inviato, annullati nello
  stesso orario); passandoci sopra si legge lo stato, con l'ora di arrivo o d'inizio. Sotto il
  nome restano solo le note. «Prenotato» non mostra nulla. Sui riquadri da 15 minuti o affiancati
  le icone sono più piccole e meno, lo stato per primo. Lo stesso sul telefono e nella stampa
  dell'agenda.
- La lista «Da richiamare» ora sta solo nella barra «In sospeso» dell'agenda: la voce del menu e la
  pagina a parte non ci sono più, e il numero dei pazienti da richiamare è nel pulsante «In
  sospeso». Nella scheda «Da richiamare» l'icona dei filtri apre un pannello con stato, motivo,
  assegnato a, periodo e ordinamento (per priorità, più vecchi o più recenti prima); un pallino
  sull'icona ricorda che ci sono filtri attivi, e la postazione se li ricorda. Il pulsante per
  aggiungere un richiamo ora si chiama «+ Aggiungi». Sul telefono, in Altro, «In sospeso» apre
  l'agenda direttamente su Da richiamare, con gli stessi filtri.

## [0.10.6] - 2026-10-06

### Novità
- Nuova lista «Da richiamare», separata dalla lista d'attesa: nel menu (con il numero dei pazienti
  da richiamare), come seconda scheda della barra laterale dell'agenda e, sul telefono, in Altro.
  I pazienti ci entrano da soli quando rispondono NO al promemoria, non si presentano, annullano
  dal link della prenotazione online, la loro richiesta online scade senza risposta o il
  promemoria non arriva; oppure a mano, dalla scheda del paziente e dal dettaglio di un
  appuntamento. Ogni richiamo ha motivo, priorità, a chi è assegnato e i dati dell'appuntamento
  desiderato (presi dall'appuntamento annullato o non presentato), e si chiude con l'esito. Da lì
  «Crea appuntamento» apre il modulo già compilato e «Metti in lista d'attesa» la voce già
  compilata. Un nuovo appuntamento del paziente chiude da solo i richiami che risolve (NO,
  no-show, annullamento, richiesta scaduta); quelli per un promemoria non arrivato o messi a mano
  restano aperti. La pagina «Da richiamare» ha i filtri per motivo, assegnazione e periodo.
  Una persona nuova la cui richiesta online è scaduta entra in anagrafica solo se il richiamo si
  chiude come fatto (anche con un appuntamento o la lista d'attesa); con «Non serve più», o dopo
  30 giorni senza modifiche, i suoi dati vengono cancellati come per le altre richieste scadute.
- Dal dettaglio di un appuntamento annullato o non presentato: «Metti da richiamare» e «Metti in
  lista d'attesa», già compilati con i dati dell'appuntamento.
- Lista d'attesa per anticipare: se il paziente ha già un appuntamento, il modulo lo mostra e
  chiede se tenerlo (la voce ricorda di anticiparlo) o annullarlo, con il motivo; quando si
  prenota lo slot nuovo, Enident propone di annullare quello vecchio.
- Report: il riquadro «Da richiamare» con i richiami nuovi e chiusi nel periodo, il tempo medio di
  chiusura e i motivi.
- Impostazioni → SMS e → WhatsApp: «Rimuovi configurazione», con conferma, cancella le credenziali
  del canale per lo studio e lo spegne. I messaggi già inviati restano in Comunicazioni, quelli
  ancora in coda non partono, e il numero WhatsApp (Phone Number ID) si può collegare a un altro
  studio.
- Informativa della prenotazione online, «Usa il modello Enident»: per le richieste rifiutate o
  scadute i dati si cancellano entro 30 giorni dall'ultimo contatto da parte dello studio.

## [0.10.5] - 2026-10-06

### Novità
- Telefono in orizzontale: l'agenda mostra fino a tre operatori affiancati, quello scelto e i
  successivi. I nomi degli operatori in cima alle colonne non sono più tagliati a metà.

## [0.10.4] - 2026-10-06

### Novità
- Lo stato dell'appuntamento si vede subito: in agenda ogni appuntamento ha a sinistra una barra
  del colore dello stato e, se c'è spazio, lo stato scritto (per chi aspetta anche l'ora di
  arrivo); nel dettaglio lo stato è in evidenza, con gli orari della visita.
- Uno stato messo per sbaglio si corregge: dal dettaglio («Stato messo per sbaglio?») o dal menu
  con il tasto destro («Correggi lo stato») si torna, per esempio, da Completato a In corso o da
  Confermato a Prenotato; un «Non presentato» torna a prenotato, confermato o arrivato. Un
  appuntamento annullato invece si riprogramma, come prima.
- Tempo di attesa dei pazienti: «Arrivato» segna l'ora di arrivo e «Inizia» quella di inizio della
  visita; l'attesa è il tempo tra il più tardi tra orario dell'appuntamento e arrivo e l'inizio
  della visita, e si salva nell'appuntamento. Nel dettaglio si vede da quanto il paziente aspetta
  e gli orari si possono correggere; nella scheda del paziente l'attesa media e quella di ogni
  appuntamento; nei Report il nuovo riquadro «Attesa in studio» con media, mediana, attese oltre
  15 minuti, per operatore e i pazienti che aspettano di più (anche nel CSV).
- Comunicazioni → Risposte: la conversazione parte dagli ultimi messaggi, come in una chat.

### Correzioni
- Versione web sul telefono in orizzontale: la pagina occupava solo una parte dello schermo, con
  il resto bianco, e l'agenda era tagliata in basso. Ora il telefono usa sempre il layout da
  telefono, anche in orizzontale, adattato allo schermo basso (barra in basso più sottile, giorno
  e operatore su una riga, più ore visibili in agenda); il layout da computer riempie sempre
  tutta la finestra, anche su un tablet in verticale, e al cambio di orientamento tutto si
  ridisegna.

## [0.10.3] - 2026-10-05

### Novità
- Impostazioni → WhatsApp con Meta: nuova guida al collegamento, dal portfolio business dello
  studio alla prova con un paziente vero, in sette passi apribili più «Prima di iniziare». Ogni
  passo ha i link alle pagine di Meta e i rimandi ai campi delle credenziali della stessa pagina;
  al passo 5 ci sono URL del webhook e token di verifica da copiare. In fondo alla pagina la
  tabella dei problemi comuni, con sintomo, causa probabile e cosa fare.

## [0.10.2] - 2026-10-05

### Novità
- Comunicazioni → Risposte dei pazienti: gli SMS e i WhatsApp arrivati dai pazienti, con il
  testo, l'appuntamento e cosa ne ha fatto Enident (confermato o da richiamare). Le risposte da
  leggere sono evidenziate e contate nel menu Comunicazioni finché qualcuno non le segna come
  lette; c'è anche "Segna tutte come lette".
- Rispondere al paziente da Enident: "Rispondi…" apre la conversazione con quel numero
  (promemoria, risposte del paziente e dello studio) e manda un SMS, oppure un WhatsApp entro
  24 ore dall'ultimo messaggio del paziente, come vuole WhatsApp.
- Le risposte si riconoscono meglio: oltre a «Sì», «Ok» e «No» valgono anche «Confermo», «Va
  bene», «Ci sarò», 👍, «Non posso», «Disdico» e simili. Una risposta con una domanda o con
  conferma e rifiuto insieme non cambia l'appuntamento e resta da leggere; una conferma con
  altro testo («Ok, arrivo 10 minuti in ritardo») conferma l'appuntamento ma resta da leggere.

### Correzioni
- Una risposta da un numero senza promemoria si abbina al paziente anche se è uno dei suoi
  altri numeri, non solo il preferito, e su Twilio va allo studio del numero che l'ha ricevuta.

## [0.10.1] - 2026-10-05

### Novità
- Modelli WhatsApp con i segnaposto di Enident: nel nuovo modello il testo si scrive con
  {nome}, {cognome}, {studio}, {data}, {ora}, {operatore}, {tipo}, {telefono_studio} e
  {indirizzo_studio}, cliccabili, quanti e dove si vuole. Enident li trasforma nelle variabili di
  WhatsApp nell'ordine in cui compaiono, manda a Meta gli esempi per l'approvazione e ricorda
  quale dato va in ogni variabile; sotto il testo si vede come arriverà a WhatsApp.
- Nuovi segnaposto in email, SMS e WhatsApp: {data_nascita} (data di nascita del paziente, es.
  «05 marzo 1980»), {giorno_settimana} (il giorno dell'appuntamento, es. «lunedì») e
  {data_appuntamento} (es. «05 ottobre 2026»). Passando con il mouse su un segnaposto se ne
  legge il significato. Senza data di nascita nella scheda, nelle email e negli SMS resta vuota
  e su WhatsApp diventa un trattino.
- Per i modelli creati fuori da Enident si sceglie quale dato va in ogni variabile ({{1}},
  {{2}}…); senza una scelta restano nome, studio, data e ora. L'anteprima di "Invia ora" e gli
  invii usano la scelta.

### Correzioni
- Nuovo modello WhatsApp: se Meta o Twilio lo rifiutano, il modulo mostra il motivo (nome già
  usato, variabili non consecutive, esempi mancanti, categoria non accettata, permessi del token)
  insieme al messaggio originale con il codice, invece di un errore generico.
- Impostazioni → WhatsApp e → SMS: "Salva e verifica" poteva restare disattivato senza dire
  nulla. Ora il pulsante torna sempre attivo e c'è sempre un esito: salvato (e verificato),
  l'errore con il messaggio del provider, oppure nessuna risposta entro 15 secondi.

## [0.10.0] - 2026-10-05

### Novità
- Nuova scheda Impostazioni → Template, con tre schede: Email, SMS e WhatsApp. In Email e SMS
  si creano, duplicano, modificano ed eliminano i template (nome, oggetto per l'email, testo con
  i segnaposto cliccabili e l'anteprima su un appuntamento vero) e si segna il preferito di
  ciascun canale. Per gli SMS il testo mostra quanti caratteri e quanti SMS servono.
- WhatsApp: la scheda elenca i modelli dell'account WhatsApp dello studio (Meta o Twilio) con
  lingua, categoria e stato dell'approvazione (in revisione, approvato, rifiutato con il
  motivo); "Aggiorna" rilegge lo stato. Un modello nuovo si crea da qui (nome, lingua, testo con
  le variabili {{1}} nome, {{2}} studio, {{3}} data, {{4}} ora ed esempi) e parte in
  approvazione. Con Twilio si può anche registrare il Content SID di un modello già esistente.
  Il preferito, scelto tra gli approvati, prende il posto del nome del template nelle
  impostazioni WhatsApp.
- Regole dei promemoria: ogni regola sceglie un template per canale (email, SMS e WhatsApp),
  partendo dai preferiti. Con il canale preferito del paziente si usa il template del suo canale.
- "Invia ora" e "Promemoria del giorno": prima si sceglie il canale, poi il template tra quelli
  di quel canale (proposto quello della regola o il preferito). Per email e SMS testo e oggetto
  si possono rivedere prima dell'invio; per WhatsApp si vede il testo del modello con i dati
  del paziente, che non si modifica.
- I template di prima, che avevano i tre testi insieme, sono diventati un template email e uno
  SMS con lo stesso nome, e le regole restano collegate. Il template WhatsApp già indicato nelle
  impostazioni diventa il modello preferito. I testi WhatsApp liberi dei template di prima non
  si usano più: WhatsApp consegna i promemoria solo con i modelli approvati.

### Correzioni
- Impostazioni → Template: "Nuovo template" apre un modulo vuoto (nome, oggetto per l'email,
  testo) e il template si crea solo con "Crea template". Un nome già usato nel canale si segnala
  subito, e se nel frattempo l'ha preso un'altra postazione il messaggio compare nel modulo, che
  resta aperto. Prima poteva rispondere "Esiste già un template chiamato Nuovo template" senza
  aprire nulla.
- Impostazioni → Template → WhatsApp: senza WhatsApp configurato, o con WhatsApp spento, la
  scheda lo spiega e porta a Impostazioni → WhatsApp, invece dell'errore "Elemento non trovato".
  Se la lettura dei modelli non riesce, l'errore dice il motivo reale e "Riprova" rilegge davvero.
- "Invia ora" dal dettaglio dell'appuntamento: il clic su "Invia" poteva non fare nulla (la
  finestra si ricaricava senza inviare), con qualunque provider. Ora il promemoria parte, e se
  il server rifiuta l'invio la finestra resta aperta con il motivo. Lo stesso vale per le altre
  finestre aperte da dentro un modulo.
- Il motivo di un canale non disponibile rimanda alle pagine giuste: Impostazioni → SMS o
  Impostazioni → WhatsApp.

## [0.9.2] - 2026-10-04

### Novità
- Impostazioni: "SMS e WhatsApp" diventa due pagine, "SMS" e "WhatsApp", ognuna con la sua
  guida, le sue credenziali, l'interruttore di attivazione e il messaggio di prova. Le
  configurazioni già fatte restano valide senza fare nulla.
- WhatsApp con Meta: nella pagina WhatsApp si sceglie il provider, Twilio (come finora) oppure
  Meta WhatsApp Cloud API, senza intermediari. Si inseriscono Phone Number ID, WhatsApp Business
  Account ID, il token di accesso permanente (conservato cifrato e mai mostrato) e il nome del
  template approvato con la lingua; Enident genera il token di verifica del webhook, da copiare
  su Meta. La guida spiega il collegamento manuale passo passo: app Meta, numero dedicato,
  token, template "promemoria_appuntamento" e webhook. I promemoria partono con il template
  approvato (o come testo, se il paziente ha scritto nelle ultime 24 ore), e le risposte SI/NO
  confermano o segnano da richiamare come con Twilio. L'uso dello stesso numero anche nell'app
  WhatsApp Business arriverà con il collegamento guidato.
- Impostazioni → Operatori: nel modulo dell'operatore c'è "Account collegato", per scegliere il
  membro dello studio che lavora come quell'operatore (oppure "Nessuno"). Serve perché l'operatore
  veda i propri appuntamenti e per copiarli nel suo Google Calendar. Si possono scegliere solo i
  membri non ancora collegati a un altro operatore, e nell'elenco degli operatori si vede a chi è
  collegato ciascuno.

## [0.9.1] - 2026-10-04

### Novità
- Report: il riquadro "Prenotazione online", per gli studi che l'hanno attivata. Mostra le
  richieste ricevute nel periodo e quante sono state accettate, rifiutate, lasciate scadere o
  annullate dal paziente, il tasso di accettazione e il tempo medio di risposta dello studio, con
  il confronto con il periodo precedente e l'andamento settimanale. Il dettaglio le divide per
  tipo di appuntamento e per operatore; c'è anche nell'esportazione CSV e nella stampa.
- Google Calendar: in Impostazioni account → Account, nel riquadro "Calendario", "Collega Google
  Calendar" copia i tuoi appuntamenti nel tuo Google Calendar (sul telefono da Altro → Account).
  Per ogni studio in cui sei un operatore si crea un calendario dedicato «Enident – <studio>», con
  gli appuntamenti degli ultimi 7 giorni e dei prossimi 90, aggiornato in automatico: nuovi
  appuntamenti, spostamenti e cambi di stato arrivano entro pochi minuti, gli annullati spariscono.
  - Scegli cosa mostrare nel titolo (solo "Appuntamento", il tipo o il nome del paziente), se
    includere le note (di norma no) e i blocchi dell'agenda; le chiusure di giornate intere
    diventano eventi di tutto il giorno.
  - La sincronizzazione va in un solo verso: le modifiche fatte in Google Calendar non tornano
    nell'agenda. Se cancelli il calendario dedicato, si ricrea da solo.
  - "Risincronizza" riallinea tutto; "Scollega" revoca l'accesso a Google e, se vuoi, cancella i
    calendari Enident.

## [0.9.0] - 2026-10-03

### Correzioni
- Impostazioni → Prenotazione online: l'anteprima del QR code nell'app desktop poteva comparire
  come immagine rotta. Ora si vede sempre, anche il cartello da stampare; mentre si carica lo dice,
  e se non arriva mostra il motivo con "Riprova".

## [0.8.9] - 2026-10-03

### Novità
- Impostazioni → Prenotazione online: il QR code si vede in anteprima accanto al link pubblico,
  con il link sotto. "Scarica" salva un PNG ad alta risoluzione; "Stampa" prepara una pagina A4
  da appendere in sala d'attesa, con il nome dello studio, il QR grande e la scritta "Prenota
  online inquadrando il codice". Con la prenotazione disattivata il QR è sfocato, con l'avviso.

### Correzioni
- L'anteprima del QR code della prenotazione online poteva restare vuota.

## [0.8.8] - 2026-10-03

### Novità
- Impostazioni → Prenotazione online: "Usa il modello Enident" compila l'informativa privacy con
  nome, indirizzo, email e telefono dello studio, da rivedere e modificare prima di salvare. I dati
  che mancano restano segnati tra parentesi quadre. L'informativa resta un documento dello studio,
  da verificare con il proprio consulente.
- Nella pagina di prenotazione l'informativa scritta dallo studio si apre in una finestra
  "Informativa privacy"; ogni richiesta registra la versione accettata.

## [0.8.7] - 2026-10-03

### Novità
- Prenotazione online, seconda parte: la pagina pubblica per i pazienti, quella del link e del QR
  code di Impostazioni → Prenotazione online. Funziona dal telefono e dal computer, senza account:
  - il paziente sceglie tipo di visita, operatore (o "Indifferente"), giorno tra quelli liberi e
    orario, poi lascia nome, cognome, telefono, email ed eventuali note e accetta l'informativa
    dello studio;
  - conferma con un codice di 6 cifre ricevuto per email, dopo una verifica anti-bot;
  - riceve l'email "richiesta ricevuta" (o "appuntamento confermato" con la conferma
    automatica), con il link per annullare fino a 24 ore prima. Se annulla, l'appuntamento in
    agenda diventa annullato ("Annullato dal paziente online") e lo studio lo vede subito.
- Se due pazienti scelgono lo stesso orario insieme passa solo il primo; all'altro la pagina
  chiede di sceglierne un altro, senza mostrare dati di nessuno. Ogni recapito può avere al
  massimo 2 richieste in attesa di conferma.

## [0.8.6] - 2026-10-03

### Novità
- Prenotazione online, prima parte (piani Studio e Multi studio). In Impostazioni →
  Prenotazione online si configura cosa si prenota da internet:
  - tipi di appuntamento, anche con una durata dedicata, e operatori;
  - fasce orarie, anticipo minimo e massimo, limite di prenotazioni al giorno;
  - conferma manuale o automatica, e in quante ore va data prima che la richiesta scada;
  - messaggio di benvenuto e informativa privacy dello studio, obbligatoria per attivarla.

  Ci sono anche il link della pagina pubblica da copiare e il QR code da scaricare. La pagina
  pubblica per i pazienti arriverà con la seconda parte.
- Le richieste online occupano subito lo slot e in agenda sono tratteggiate, con un globo.
  Dal menu dell'appuntamento o dal dettaglio si accettano o si rifiutano:
  - si accettano su un paziente già registrato (quello con lo stesso telefono o email viene
    proposto, mai abbinato da solo) o come nuovo paziente, anche in un altro orario;
  - si rifiutano con un messaggio per il paziente.

  Il paziente riceve un'email in entrambi i casi, e anche quando una richiesta non gestita in
  tempo scade e libera lo slot. La pagina «Richieste online» del menu le raccoglie tutte, con
  il numero di quelle da gestire.
- I dati delle richieste online rifiutate o scadute si conservano 30 giorni, poi si cancellano:
  resta solo l'appuntamento annullato, per le statistiche. L'esportazione dei dati dello studio
  comprende le richieste con i loro dati finché non sono cancellati (richieste_online.csv).

### Modifiche
- La scheda Account non è più nelle impostazioni dello studio: account e abbonamento sono nelle
  impostazioni dell'account, dal menu sul tuo nome (sul telefono da Altro).

## [0.8.5] - 2026-10-03

### Novità
- "Nuovo studio" nel menu dell'account e nella scelta dello studio, con la stessa procedura del
  primo accesso. Se il piano non comprende altri studi, al posto del modulo c'è il rimando ai
  piani.
- Con più studi di quanti il piano ne comprenda (per esempio tornando al gratuito), il
  proprietario sceglie una volta quale studio continuare a gestire: resta modificabile, gli altri
  in sola lettura. Il pulsante «Scegli lo studio da gestire» è nell'avviso in alto e nelle
  impostazioni dell'account → Abbonamento; cambiando piano si può scegliere di nuovo.
- In alto a destra, accanto al nome, il piano del tuo account (con "prova" durante la prova
  gratuita); un clic apre l'abbonamento.

### Modifiche
- L'abbonamento è del tuo account, non di uno studio: ora si gestisce dalle impostazioni
  dell'account (menu sul tuo nome → Abbonamento, sul telefono Altro → Abbonamento), con
  qualunque ruolo, anche dopo aver passato la proprietà di uno studio. Lì ci sono piano, prova,
  scelta del piano e gestione del pagamento.
- Nelle impostazioni dello studio, per proprietario e amministratori, "Piano dello studio": il
  piano del titolare che vale per lo studio, l'uso rispetto ai limiti e cosa è in sola lettura.
  Il proprietario ha il link al proprio abbonamento, gli amministratori il nome del titolare da
  contattare (anche nei report non compresi nel piano).

## [0.8.4] - 2026-10-02

### Novità
- Guida rapida al primo ingresso in agenda (anche subito dopo aver creato lo studio): quattro
  passi che evidenziano l'agenda e il menu delle viste, come creare un appuntamento (con clic o
  doppio clic, secondo la preferenza) e un nuovo paziente al volo, dove si attivano i promemoria
  e cosa c'è nelle impostazioni. "Avanti", "Indietro", "Salta" (anche con Esc) e "Fatto"; si usa
  anche da tastiera. Sul telefono sono tre schermate a schermo intero. Si vede una volta per
  computer; si può rivedere da Impostazioni → Applicazione → «Rivedi la guida rapida».

## [0.8.3] - 2026-10-02

### Novità
- Il proprietario può passare la proprietà dello studio a un altro membro (Impostazioni →
  Membri → "Trasferisci proprietà…"), che deve aver confermato l'email. Prima di confermare con
  la password si vede cosa succede: il nuovo proprietario e il suo piano, che da allora vale per
  lo studio, ciò che il suo piano non copre e le funzioni che si perdono. Chi passa lo studio
  resta come amministratore e l'abbonamento resta a chi lo paga. Entrambi ricevono un'email.
- Per eliminare il tuo account, gli studi di cui sei proprietario si sistemano direttamente da
  "Elimina account": per ognuno "Trasferisci" a un altro membro oppure "Elimina".

## [0.8.2] - 2026-10-02

### Novità
- Nella barra della lista d'attesa dell'agenda c'è "Aggiungi": si sceglie il paziente (o lo si
  crea al volo) e si indicano tipo, durata, operatore preferito, priorità e preferenze. Ogni voce
  ha anche "Rimuovi", che toglie il paziente dalla lista dopo una conferma.

## [0.8.1] - 2026-10-02

### Modifiche
- Su telefoni, tablet e schermi touch gli appuntamenti non si spostano più trascinandoli col
  dito, così scorrendo l'agenda non se ne sposta uno per sbaglio: un tocco apre l'appuntamento,
  e per cambiargli orario c'è "Sposta…". Col mouse si trascina come prima.

## [0.8.0] - 2026-10-02

### Novità
- Nuova pagina Report nel menu principale, per il proprietario e gli amministratori, nei piani
  che comprendono i report (negli altri un'anteprima con il rimando all'abbonamento). Si sceglie
  il periodo (settimana, mese, trimestre, anno o date a piacere) e si vedono:
  - occupazione degli operatori e delle stanze, cioè le ore prenotate su quelle disponibili
    secondo orari, chiusure, ferie e festività;
  - appuntamenti per stato e tasso di no-show;
  - appuntamenti per tipo e nuovi pazienti per mese;
  - promemoria inviati per canale, con quanti appuntamenti risultano poi confermati;
  - lista d'attesa (voci inserite, prenotate, attesa media);
  - andamento settimanale dell'anno.

  Ogni riquadro confronta il numero con il periodo precedente; un clic apre il dettaglio per
  operatore, stanza, tipo o canale. "Esporta CSV" salva il report nella cartella Download (si
  apre con Excel), "Stampa" lo stampa su fogli A4.

### Modifiche
- Sulle nuove postazioni il nuovo appuntamento si crea con il doppio clic: il clic singolo
  evidenzia lo slot o seleziona l'appuntamento. Si può tornare al clic singolo da Impostazioni →
  Applicazione.

## [0.7.0] - 2026-10-02

### Novità
- Enident Planner si usa anche dal telefono, nel browser su app.enident.it:
  - navigazione in basso con Agenda, Pazienti, Comunicazioni e Altro;
  - agenda di un giorno per l'operatore scelto, e si cambia giorno con le frecce o scorrendo col
    dito; note del giorno, dettaglio e cambio di stato a tutto schermo;
  - per creare un appuntamento si tocca uno spazio libero o "+ Nuovo"; per spostarlo, "Sposta…"
    nel dettaglio con giorno e ora;
  - ricerca e scheda dei pazienti, comunicazioni e lista d'attesa (in sola lettura).

  Le viste con più operatori, la stampa e le impostazioni dello studio restano nell'app desktop.
- I link delle email (conferma dell'indirizzo, nuova password, inviti) hanno anche "Apri nella
  versione web", per completarli dal telefono senza l'app desktop.
- Preparazione di una versione web di Enident Planner, da usare nel browser e da installare
  come app a schermo intero. Per ora nell'app desktop non cambia nulla.

## [0.6.2] - 2026-10-02

### Novità
- Nel dettaglio di un appuntamento il nome del paziente porta alla sua scheda. Se nel dettaglio
  ci sono modifiche non salvate, prima chiede se lasciarle.

## [0.6.1] - 2026-10-01

### Novità
- Relazioni tra pazienti: nella scheda del paziente il riquadro "Relazioni" collega altri
  pazienti, per esempio "Genitore di Rossi Luca". Basta impostarla una volta: nella scheda
  dell'altro paziente compare da sola dall'altro lato ("Figlio/a di …"). Il nome dell'altro
  paziente porta alla sua scheda.
  - I tipi di relazione si gestiscono in Impostazioni → Relazioni. Ognuno ha due nomi, uno per
    lato; per le relazioni uguali dai due lati, come Coniuge, i nomi coincidono. Si parte da
    quelle familiari: Genitore/Figlio/a, Coniuge, Partner, Fratello/Sorella, Nonno/a/Nipote,
    Zio/a/Nipote, Cugino/a, Tutore legale/Persona tutelata.
  - Nello storico degli appuntamenti della scheda, l'interruttore "Anche i pazienti collegati"
    mostra insieme gli appuntamenti dei pazienti in relazione, con il loro nome e la relazione.
- Il pulsante "Nuovo blocco" sopra l'agenda non c'è più: un blocco si crea da uno spazio libero,
  scegliendo "Blocco" in cima alla finestra che si apre o con "Nuovo blocco qui" nel menu del
  clic destro. Nel modulo del blocco si possono comunque cambiare giorni, orari, operatore,
  stanza o scegliere tutto lo studio.
- Fino a 3 numeri di telefono per paziente, ognuno con una nota accanto per dire di chi è (per
  esempio "madre" o "marito"). Uno solo è il preferito, quello a cui partono i promemoria
  automatici. La ricerca dei pazienti trova anche gli altri numeri. Creando un paziente al volo
  dal modulo dell'appuntamento resta un solo telefono, con il campo "Note tel." accanto; gli
  altri numeri si aggiungono aprendo gli altri dati.
- Gli appuntamenti annullati restano visibili in agenda come traccia tratteggiata e barrata,
  senza occupare l'orario: lo spazio resta libero e un clic lì crea un nuovo appuntamento come
  prima. L'etichetta "Annullato" (o "Spostato", se è già stato riprogrammato) sulla traccia apre
  l'annullato, e con il clic destro il suo menu. Se nello stesso orario c'è ora un altro
  appuntamento, un'icona a forma di orologio con la freccia all'indietro su quell'appuntamento
  dice che prima c'era un annullato (con il numero, se sono più d'uno) e apre lo stesso menu:
  Apri, Riprogramma…, Taglia.
- Un appuntamento annullato o non presentato si può riprogrammare in un altro giorno:
  - con "Riprogramma…" dal dettaglio o dal menu del clic destro: si apre il modulo già compilato
    con paziente, tipo, durata, operatore, stanza e note, e basta scegliere il nuovo orario;
  - oppure con Taglia (Ctrl+X) e poi Incolla (Ctrl+V o clic destro) su uno spazio libero, anche
    in un'altra pagina dell'agenda.

  L'annullato resta nello storico, collegato al nuovo: in agenda mostra "Spostato al …" e nel
  dettaglio di entrambi c'è il collegamento all'altro.

## [0.6.0] - 2026-10-01

### Novità
- Dimensione del testo in Impostazioni → Applicazione, per ogni computer: Normale, Grande
  (112%) o Molto grande (125%). Ingrandisce tutta l'app insieme, e in agenda le righe si
  alzano con il testo, così paziente e note restano leggibili. La stampa ha una sua opzione,
  separata.
- La data nella barra dell'agenda si può cliccare (o premere D): si apre un piccolo calendario
  del mese, con i giorni chiusi e le festività in grigio e oggi segnato. Si sfogliano i mesi e
  un clic porta l'agenda al giorno scelto, nella vista attuale.
- "Esci" non è più nell'intestazione: si trova nel menu dell'account (sul tuo nome) e chiede
  conferma.
- Sicurezza della postazione, in Impostazioni → Applicazione, scelta computer per computer:
  - **Accesso automatico all'avvio:** disattivato, l'app chiede la password a ogni apertura e
    propone l'email già compilata.
  - **Richiedi di nuovo l'accesso dopo:** 1, 7 o 30 giorni dall'ultimo accesso con password.
  - **Blocca dopo inattività:** dopo 5, 15, 30 o 60 minuti senza mouse né tastiera, anche con
    l'app ridotta a icona, l'agenda si nasconde dietro una schermata di blocco. Per riprendere
    da dove eri basta la password, senza perdere le modifiche in corso; da lì si può anche
    uscire dall'account.
- Il titolare può fissare queste regole per i computer di tutti i membri dello studio, in
  Impostazioni → Studio → Sicurezza: per esempio il blocco al massimo dopo 15 minuti. Ogni
  postazione può scegliere valori più severi, non meno.
- Dopo 5 password sbagliate in 15 minuti, nell'accesso o nello sblocco, bisogna aspettare
  qualche minuto prima di riprovare.

## [0.5.0] - 2026-10-01

### Novità
- In agenda la selezione è una sola: scegliere uno spazio libero toglie la selezione
  dall'appuntamento o dal blocco, e viceversa. Esc o un clic su un'area vuota fuori
  dall'agenda tolgono ogni selezione. Ctrl+C, Ctrl+X e Ctrl+V agiscono sull'elemento
  selezionato.
- Copia, Taglia e Incolla valgono anche per i blocchi (dal menu del clic destro o con Ctrl+C e
  Ctrl+X): incollato in uno spazio libero, il blocco mantiene durata, tipo e motivo e prende
  l'operatore o la stanza della colonna in cui lo metti. Se copre appuntamenti già fissati,
  l'app lo dice e propone "Forza comunque". Le chiusure e le assenze di giornate intere si
  gestiscono dal calendario delle chiusure e non si copiano.
- Note del giorno: promemoria interni dello studio legati a una data, per esempio "chiamare il
  laboratorio" o "alle 15 arriva il tecnico". Nelle viste di un giorno e nella settimanale
  compaiono in una fascia gialla sotto l'intestazione dell'agenda, ordinate per ora, con chi le
  ha scritte.
  - Una casella segna la nota come fatta: resta visibile, barrata, fino a fine giornata.
    Chiunque nello studio può segnarla, anche gli operatori.
  - Una nota non fatta si ripropone da sola nei giorni successivi, con l'indicazione del giorno da
    cui arriva, finché non viene fatta o eliminata.
  - Si aggiungono con "+ Nota" nella fascia o con "Nuova nota del giorno" nel menu del clic
    destro su uno spazio libero, con l'ora già compilata. Cliccando il testo si modificano o si
    eliminano.
  - Nella vista mensile un pallino giallo segna i giorni con note da fare.
  - All'apertura dell'app le note di oggi ancora da fare compaiono in una finestra, da cui si
    possono anche segnare come fatte.
  - La stampa dell'agenda le riporta in cima alla pagina.
- I blocchi dell'agenda si usano come gli appuntamenti: con la preferenza "doppio clic" il clic
  singolo li seleziona e il doppio clic li apre, con "clic singolo" un clic li apre; il clic
  destro apre un menu con Apri ed Elimina.
- La selezione ora si vede bene: appuntamenti, blocchi e lo spazio scelto con il clic singolo
  hanno un bordo arancione spesso con un leggero alone, visibile su qualunque colore e anche con
  il contrasto alto (prima il bordo diventava bianco e si confondeva con lo sfondo).
- Il dettaglio di un appuntamento si apre già pronto da modificare, senza il pulsante
  "Modifica": "Salva" si accende solo quando qualcosa è cambiato, e chiudendo con modifiche non
  salvate l'app chiede conferma. Stato, promemoria ed eliminazione restano nella stessa finestra.
  Chi non può modificare gli appuntamenti vede i campi in sola lettura.
- Con la preferenza "doppio clic", anche sugli appuntamenti il clic singolo li seleziona soltanto
  e il doppio clic li apre; il clic destro apre sempre il menu.
- La finestra che si apre da uno spazio libero dell'agenda ha in alto la scelta "Appuntamento /
  Blocco": con Blocco si crea subito un blocco con operatore o stanza della colonna e l'orario
  scelto. Il pulsante "Nuovo blocco" sopra l'agenda resta.
- Impostazioni → Applicazione: "Stampa in bianco e nero" non esce più dal riquadro, e "Novità
  delle versioni" è accanto a "Controlla aggiornamenti".
- A partire da 1024 px di larghezza le Impostazioni non scorrono più in orizzontale: le schede
  vanno a capo e, nell'intestazione, i nomi lunghi dello studio e dell'account si accorciano.
- Stampa dell'agenda più compatta e leggibile: studio e data sullo stesso rigo; le fasce in cui
  nessun operatore è disponibile (pausa, chiusura, blocchi per tutti) diventano una riga sottile
  con l'orario, per esempio "13:00–14:30 pausa", e le ore prima dell'apertura e dopo la
  chiusura non si stampano. Lo spazio recuperato ingrandisce il testo degli appuntamenti,
  sempre in una pagina quando possibile. Nei riquadri: orario, paziente e note, senza il tipo.
- Stampa dell'agenda del giorno: pulsante "Stampa" nell'agenda (o Ctrl+P). Si apre
  un'anteprima in cui scegliere gli operatori (tutti o uno), l'orientamento, se includere note e
  blocchi, la dimensione del testo e il bianco e nero; gli operatori assenti o che non lavorano
  quel giorno sono esclusi. Una pagina A4 quando la giornata ci sta, altrimenti prosegue sulle
  seguenti. In Impostazioni → Applicazione si può scegliere di stampare sempre in bianco e nero.

## [0.4.5] - 2026-09-30

### Novità
- L'icona dell'app compare in alto a sinistra, accanto a "Enident Planner", e il suo disegno è
  più grande dentro il riquadro arancione (anche nell'icona dell'app e dell'installer).
- La finestra si riapre nella posizione e con la dimensione che aveva alla chiusura (anche
  massimizzata).
- In produzione l'intestazione non mostra più l'etichetta dell'ambiente; negli ambienti di prova
  c'è un'etichetta ben visibile ("Ambiente di prova: staging", "Sviluppo"), di un colore diverso
  da quello dell'app, per non confonderli con l'uso reale.

## [0.4.4] - 2026-09-30

### Novità
- Le zone chiuse, fuori orario e bloccate dell'agenda sono più scure, e in Impostazioni →
  Applicazione c'è "Contrasto dell'agenda: Alto" per gli schermi su cui i grigi chiari si
  confondono con il bianco.
- Ogni appuntamento in agenda ha una piccola icona dello stato, accanto a quella del promemoria:
  prenotato, confermato, arrivato o in corso (completati e non presentati restano sbiaditi).
- Clic destro su un appuntamento in agenda: aprirlo, cambiarne lo stato (solo i passaggi
  ammessi; "Annulla appuntamento" chiede il motivo, "Non presentato" compare solo dopo l'orario
  di inizio), copiarlo o tagliarlo, inviare il promemoria o eliminarlo.
- Copia, Taglia e Incolla degli appuntamenti: copia o taglia un appuntamento (anche con Ctrl+C
  e Ctrl+X) e incollalo in un altro orario, giorno o colonna con il clic destro sullo slot o con
  Ctrl+V. Con Copia se ne crea uno nuovo con lo stesso paziente, tipo, note e durata; con Taglia
  l'originale si sposta. Esc svuota gli appunti.

## [0.4.3] - 2026-09-30

### Novità
- Se la versione installata non è più compatibile con il server, l'app lo dice subito con la
  schermata "Aggiornamento necessario" e si aggiorna con un clic.

## [0.4.2] - 2026-09-30

### Novità
- I testi dei promemoria diventano template con un nome, in Impostazioni → Promemoria: ogni
  studio parte con "Promemoria standard" e "Richiesta di conferma", e se ne possono aggiungere
  altri. Ogni regola sceglie quale template usare; i testi che avevi scritto nelle regole sono
  diventati template.
- Una regola può partire anche un certo giorno a un'ora precisa: il giorno dell'appuntamento,
  il giorno prima o fino a 7 giorni prima, per esempio "2 giorni prima alle 10:00".
- "Invia ora" nel dettaglio dell'appuntamento apre una finestra: scegli il template e il canale
  (tra quelli che il paziente può ricevere, partendo dal suo preferito) e rivedi il testo prima
  di inviarlo, modificandolo se serve.
- Nelle viste giornaliere dell'agenda, "Promemoria del giorno" invia il promemoria a tutti i
  pazienti della giornata insieme; puoi togliere chi non vuoi avvisare. Chi l'ha già ricevuto
  parte escluso.
- Lo storico dei messaggi del paziente e la pagina Comunicazioni mostrano il testo dei
  promemoria inviati.

## [0.4.1] - 2026-09-30

### Novità
- In Impostazioni → Studio si compilano anche telefono, email e partita IVA dello studio. Il
  telefono si salva nel formato internazionale, come quello dei pazienti.
- Nei testi dei promemoria ci sono i nuovi segnaposto {indirizzo_studio} ed {email_studio}, oltre a
  {telefono_studio}. Se un segnaposto usato è vuoto nello studio, l'anteprima e la regola salvata lo
  segnalano, con il link per compilarlo.
- Le email di promemoria ai pazienti riportano in fondo nome, indirizzo e telefono dello studio.

## [0.4.0] - 2026-09-30

### Novità
- L'app si collega al server di produzione di Enident.
- Gli errori imprevisti dell'app vengono segnalati in automatico agli sviluppatori, senza dati dei
  pazienti né degli account (niente nomi, email, telefoni o note).

## [0.3.6] - 2026-09-30

### Novità
- Con il nuovo appuntamento a doppio clic, si può anche premere su un orario libero e trascinare
  in basso: il riquadro evidenziato mostra orario e durata, e al rilascio si apre il nuovo
  appuntamento con quella durata (scegliere il tipo non la cambia). Esc annulla.
- Le viste dell'agenda si scelgono da un menu a tendina compatto, che mostra la vista attuale
  e, aperto, tutte le viste con la loro scorciatoia (G, O, S, M restano). Il selettore
  dell'operatore compare solo nelle viste di un operatore.
- Nel modulo dell'appuntamento, scegliendo il tipo il suo nome va all'inizio delle note
  ("Igiene - portare le lastre"); cambiando tipo il nome si sostituisce, senza doppioni. Le note
  restano modificabili a mano.
- In agenda, sotto il nome del paziente, compare la prima riga delle note (il testo intero
  passandoci sopra con il mouse).
- In Impostazioni → Applicazione si sceglie da cosa prendono il colore gli appuntamenti in
  agenda: dal tipo (come finora), dall'operatore o dalla stanza. Vale per questa postazione.
- In agenda una linea rossa segna l'ora attuale (a scatti di 5 minuti), con l'orario accanto:
  nelle viste di oggi e, nella settimanale, nella colonna di oggi. Aprendo l'agenda su oggi
  la griglia scorre da sola fino all'ora attuale.
- Nuova vista "Giorno · un operatore": un solo operatore a tutta larghezza, scelto accanto
  alle viste e ricordato su questa postazione; scorciatoia O.
- Tolta dall'agenda la scritta con il fuso orario: resta in Impostazioni → Studio.

## [0.3.5] - 2026-09-29

### Novità
- Nuova icona dell'app: una "C" che abbraccia un calendario, sull'arancione di Enident.

## [0.3.4] - 2026-09-29

### Novità
- Nuova pagina Comunicazioni nel menu: tutte le email, gli SMS e i WhatsApp dello studio e i
  promemoria non partiti, con i filtri per periodo, canale, esito, paziente e destinatario.
  In alto il riepilogo degli ultimi 7 giorni (inviati, falliti, saltati, in coda); ogni riga
  si apre con il motivo, l'errore del provider, lo stato di consegna e la risposta del
  paziente, con il link al paziente e all'appuntamento.
- "Riprova" rimette in coda un messaggio fallito o un promemoria saltato quando il problema è
  stato risolto (recapito aggiunto, SMS e WhatsApp configurati, piano adeguato), anche per
  tutti i falliti del periodo insieme. Gli esiti si aggiornano da soli.
- Nel menu, accanto a Comunicazioni, il numero di messaggi falliti o saltati degli ultimi 7
  giorni non ancora visti su questa postazione.
- Nuova scelta del colore di operatori, stanze e tipi di appuntamento: una tavolozza di 12
  colori ben distinguibili e leggibili, più "Personalizzato". Alla creazione è già scelto il
  primo colore non ancora usato, così il colore mostrato è quello che viene salvato; chi non
  aveva un colore ne ha ricevuto uno della tavolozza.
- In agenda il testo sugli appuntamenti è scuro o bianco secondo il colore del tipo, scegliendo
  sempre il più leggibile.
- Nuova guida in Impostazioni → SMS e WhatsApp, in sette passi per la Console di Twilio
  attuale: attivazione dell'account, verifica dell'identità nel Trust Hub, credenziali,
  mittente SMS, WhatsApp di prova e definitivo, template del promemoria. Per ogni passo il
  nome della pagina da cercare, il link diretto e il tempo previsto; in più un riquadro con
  gli errori più comuni (20003, 21211, 63016) e cosa fare.
- Il nome del mittente SMS non può più contenere spazi, come richiede Twilio.
- Un account senza studi vede la schermata "Nessuno studio" con due scelte: creare il proprio
  studio o aprire le impostazioni dell'account (account, abbonamento, applicazione ed
  eliminazione dell'account), senza aprire subito la configurazione dello studio.
- Nell'intestazione il nome dell'account apre un menu con le impostazioni dell'account e
  "Esci", presente anche durante la configurazione del primo studio.

## [0.3.3] - 2026-09-29

### Novità
- "Zona pericolosa" in fondo a Impostazioni → Studio, per il proprietario: "Elimina studio"
  con una conferma in due passi in cui si scrive il nome dello studio. I dati restano
  conservati, i membri perdono l'accesso e lista d'attesa e promemoria pianificati vengono
  annullati; poi si torna alla scelta dello studio.
- In "Elimina account" compaiono gli studi di cui sei proprietario, con il link diretto alle
  loro impostazioni per eliminarli prima.

### Correzioni
- Eliminando uno studio i promemoria già pianificati non partono più e il worker non ne
  pianifica di nuovi.

## [0.3.2] - 2026-09-29

### Novità
- Eliminazione dell'account (GDPR) da Impostazioni → Account, con una conferma in due passi:
  esci da tutti gli studi e nome ed email vengono cancellati. Non è possibile finché sei
  proprietario di uno studio o hai un abbonamento attivo, e l'app spiega cosa fare.
- Cancellazione definitiva di un paziente (GDPR), per il titolare dello studio: anagrafica,
  recapiti, note e messaggi vengono cancellati per sempre, mentre gli appuntamenti restano
  come "Paziente rimosso" per le statistiche.
- Esportazione dei dati dello studio da Impostazioni → Studio: un archivio ZIP con pazienti,
  appuntamenti, operatori, stanze e messaggi in CSV, con il link per scaricarlo inviato per
  email e valido 48 ore.
- Guida di Impostazioni → SMS e WhatsApp riscritta per la nuova Console di Twilio: per ogni
  passo il nome della pagina da cercare (con "Copia"), il link diretto da aprire nel browser e
  gli indirizzi da incollare, con le istruzioni distinte tra account in prova (numeri
  verificati, "Try WhatsApp") e account attivo (mittente registrato, WhatsApp Senders).

## [0.3.1] - 2026-09-29

### Novità
- Prova gratuita: chi si registra ha 14 giorni del piano Studio, con i giorni rimanenti in cima
  all'app e in Impostazioni → Abbonamento e un'email tre giorni prima della fine. Alla fine
  l'account passa al piano gratuito senza perdere dati.
- Piani aggiornati: il gratuito comprende 1 studio, 1 operatore, 1 stanza e 2 membri per
  studio (inviti compresi), senza SMS e WhatsApp; i piani Studio e Multi studio comprendono
  anche SMS, WhatsApp e report, senza più un limite di messaggi al mese. La tabella dei piani
  mostra tutte le voci con l'uso attuale.
- Studi e operatori oltre i limiti del piano sono indicati come "sola lettura" in agenda e
  nelle impostazioni, con la spiegazione di cosa fare per tornare a modificarli.
- Abbonamenti: in Impostazioni → Abbonamento (solo per il titolare) i tre piani con prezzi,
  uso e limiti. "Passa a questo piano" apre il pagamento sicuro di Stripe nel browser e l'app
  si aggiorna da sola appena il pagamento è confermato; "Gestisci abbonamento" apre il
  portale di Stripe per carta, fatture, cambio di piano e disdetta.
- Se il pagamento del rinnovo non riesce il piano resta attivo per 15 giorni, con un avviso in
  cima all'app. Tornando al piano gratuito non si perde nulla: gli studi e gli operatori oltre
  i limiti restano consultabili, in sola lettura.

## [0.3.0] - 2026-09-28

### Novità
- Promemoria degli appuntamenti: in Impostazioni → Promemoria si sceglie quante ore prima e
  su quale canale avvisare i pazienti (email, SMS, WhatsApp o il loro canale preferito), con
  i testi personalizzabili e l'anteprima su un appuntamento vero.
- Nel dettaglio dell'appuntamento lo stato dei promemoria e "Invia ora"; in agenda una
  campanella sugli appuntamenti già avvisati; nella scheda del paziente i messaggi inviati.
- Le email (conferma dell'indirizzo, nuova password, inviti) non si perdono più se il server
  si riavvia mentre le sta inviando.
- SMS e WhatsApp con l'account Twilio dello studio: in Impostazioni → SMS e WhatsApp una guida
  passo passo (account, mittente SMS, numero WhatsApp, template del promemoria da far
  approvare), le credenziali, la verifica e i messaggi di prova. Con un account proprio i
  messaggi non contano nel limite del piano.
- I pazienti possono rispondere al promemoria: SI conferma l'appuntamento, NO lo segna da
  richiamare, con un'evidenza rossa in agenda e il pulsante "Richiamato" nel dettaglio. Le
  risposte e lo stato di consegna (consegnato, letto, non consegnato) sono nei messaggi del
  paziente.

## [0.2.1] - 2026-09-28

### Novità
- Il clic che riporta Enident Planner in primo piano non crea più appuntamenti, non apre
  menu e non sposta nulla in agenda per sbaglio.
- Nuova preferenza in Impostazioni → Applicazione: nuovo appuntamento con clic singolo
  oppure con doppio clic (il clic singolo allora evidenzia soltanto lo slot).

## [0.2.0] - 2026-09-28

### Novità
- Aggiornamento in tempo reale: quello che si modifica su un computer compare subito sugli
  altri, senza aspettare. Un pallino in alto a destra indica se il collegamento è attivo.
- Avviso quando l'appuntamento che stai guardando o modificando viene cambiato da un'altra
  postazione.
- Registrazione dall'app, con i requisiti della password e il consenso a termini e privacy.
- I link delle email (conferma dell'indirizzo, nuova password, invito) aprono direttamente
  l'app sulla pagina giusta; se il link non si apre si può incollare il codice.
- Password dimenticata e cambio password da Impostazioni → Account, con l'uscita da tutte
  le postazioni.
- Avviso finché l'indirizzo email non è confermato, con "Reinvia email".
- Impostazioni → Membri: inviti con il ruolo, inviti in sospeso da revocare o reinviare,
  cambio di ruolo e rimozione dei membri.
- Un invito si accetta dal link anche senza account: si crea lì, con l'email già confermata.
- Nuovi colori con l'arancione del marchio Enident, lo stesso di Enident Mobile: intestazione,
  pulsanti, link, selezioni e giorno corrente in agenda. Testi sempre ben leggibili, e nuova
  icona dell'app.
- I link delle email funzionano con tutti i programmi di posta: aprono una pagina web che
  avvia Enident Planner, mostra il codice da incollare e il link per scaricare l'app.
- «Hai un codice dall'email?» nella schermata di accesso, per incollare il codice quando il
  link non apre l'app.

## [0.1.2] - 2026-09-28

### Novità
- Calendario annuale delle chiusure dello studio e delle assenze di ogni operatore: i 12
  mesi a colpo d'occhio, con un clic si chiude o si riapre un giorno e con Maiusc+clic un
  intervallo; le modifiche si salvano tutte insieme.
- Pagina Novità: la versione installata è in evidenza e ogni versione mostra la data di
  rilascio.

## [0.1.0] - 2026-09-28

### Novità
- Agenda a colonne per operatori o per stanze, vista settimanale per operatore e vista
  mensile con il numero di appuntamenti di ogni giorno.
- Appuntamenti creati con un clic su uno slot libero, spostati trascinandoli (anche su un
  altro operatore, stanza o giorno) e ridimensionati dal bordo inferiore.
- Conflitti chiari: l'agenda dice chi o cosa è già occupato e, quando si può, propone di
  forzare.
- Stati dell'appuntamento (confermato, arrivato, in corso, completato, annullato, non
  presentato), con i candidati della lista d'attesa quando si libera uno slot.
- Lista d'attesa a lato dell'agenda: si prenota trascinando il paziente su uno slot libero.
- Blocchi di agenda, chiusure dello studio e assenze degli operatori (ferie, malattia,
  formazione), con le festività nazionali già considerate chiuse.
- Orari di lavoro per ogni operatore, evidenziati nelle sue colonne.
- Pagina Pazienti: ricerca per nome, telefono, email o codice fiscale, scheda con anagrafica,
  consenso privacy e storico degli appuntamenti.
- Accesso che resta attivo alla riapertura dell'app, anche dopo il riavvio del computer.
- Aggiornamenti automatici: l'app avvisa quando c'è una nuova versione e la installa.
`,u=c(),d=e(l),f=d.find(e=>e.versione===r);function p(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r).toLocaleDateString(`it-IT`,{day:`numeric`,month:`long`,year:`numeric`})}function m(){let{studioId:e=``}=a();return(0,u.jsx)(`div`,{className:`relative h-full overflow-y-auto`,children:(0,u.jsxs)(`div`,{className:`mx-auto flex max-w-3xl flex-col gap-6 p-6`,children:[(0,u.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,u.jsx)(`h1`,{className:`text-lg font-semibold text-slate-900`,children:s(`novita.titolo`)}),(0,u.jsx)(t,{to:e?`/studi/${e}/impostazioni?sezione=applicazione`:`/account?sezione=applicazione`,className:`ml-auto text-sm text-brand-700 hover:underline`,children:s(`novita.torna`)})]}),(0,u.jsxs)(`div`,{className:`rounded-lg border border-brand-200 bg-brand-50 p-5`,children:[(0,u.jsx)(`p`,{className:`text-xs font-medium uppercase tracking-wide text-brand-700`,children:s(`novita.in_uso`)}),(0,u.jsx)(`p`,{className:`mt-1 text-2xl font-semibold text-slate-900`,children:s(`novita.versione`,{versione:r})}),(0,u.jsx)(`p`,{className:`mt-0.5 text-sm text-slate-700`,children:f?.data?s(`novita.rilasciata_il`,{data:p(f.data)}):s(`novita.non_pubblicata`)})]}),(0,u.jsx)(o,{className:`p-6`,children:(0,u.jsx)(i,{mostraVersione:!1})}),d.length===0&&(0,u.jsx)(`p`,{className:`text-sm text-slate-500`,children:s(`novita.nessuna`)}),d.map(e=>{let t=e.versione===r;return(0,u.jsxs)(o,{className:`p-6 ${t?`ring-2 ring-brand-600`:``}`,children:[(0,u.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center gap-x-3 gap-y-1`,children:[(0,u.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:s(`novita.versione`,{versione:e.versione})}),t&&(0,u.jsx)(`span`,{className:`rounded-full bg-brand-700 px-2.5 py-0.5 text-xs font-medium text-white`,children:s(`novita.installata`)}),(0,u.jsx)(`span`,{className:`basis-full text-sm text-slate-600`,children:e.data?s(`novita.rilasciata_il`,{data:p(e.data)}):s(`novita.senza_data`)})]}),(0,u.jsx)(n,{versione:e})]},e.versione)})]})})}export{m as Novita};