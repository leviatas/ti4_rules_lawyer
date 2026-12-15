import type { FactionsTranslation } from './types.js';

// Versione italiana di factions.ts. Riassunti nostri: in caso di dubbio vale il
// testo del componente. I termini di gioco restano in inglese.

export const itFactions: FactionsTranslation = {
  heroUnlock: 'Avere 3 obiettivi segnati.',
  abilities: {
    // ── Arborec
    'arborec.mitosis': {
      text: 'I tuoi space docks non possono produrre infantry. All’inizio della status phase, metti 1 infantry dai tuoi reinforcements su un qualsiasi pianeta che controlli.',
      notes: { 'tactical.production': 'Gli space docks dell’Arborec non producono infantry: viene dalla Production della loro stessa infantry.' },
    },
    'arborec.letani-warrior': { text: 'L’infantry dell’Arborec ha Production 1: un pianeta con infantry può produrre anche senza space dock.' },
    'arborec.letani-warrior-2': { text: 'Upgrade dell’infantry: Production 2. Quando viene distrutta, tira 1 dado: con 6 o più torna su un pianeta del tuo home system all’inizio del tuo prossimo turno.' },
    'arborec.bioplasmosis': { text: 'Alla fine della status phase puoi muovere qualsiasi numero di infantry tra tuoi pianeti dello stesso sistema o di sistemi adiacenti.' },
    'arborec.flagship': { text: 'Dopo aver attivato il sistema in cui si trova, puoi produrre fino a 5 units in quel sistema.' },
    'arborec.mech': { text: 'DEPLOY: quando usi Mitosis, puoi mettere 1 mech al posto dell’infantry. Ha Production 2 e Planetary Shield.' },
    'arborec.agent': { text: 'AZIONE: esaurilo e scegli una ship (non fighter) di un giocatore; quel giocatore può sostituirla con un’altra dei suoi reinforcements che costi fino a 2 in più.' },
    'arborec.commander': {
      text: 'Dopo che un altro giocatore attiva un sistema con tue units dotate di Production, puoi produrre 1 unit in quel sistema.',
      unlock: 'Avere 12 ground forces su pianeti che controlli.',
    },
    'arborec.hero': { text: 'AZIONE: produci qualsiasi numero di units in qualsiasi numero di sistemi che contengano tue ground forces. Poi si purga.' },
    'arborec.pn': { text: 'Chi lo possiede: dopo che un altro giocatore muove ships in un sistema con tue units, metti 1 command token dei reinforcements di quel giocatore in un qualsiasi sistema non natale. Torna all’Arborec.' },

    // ── Letnev
    'letnev.munitions': { text: 'All’inizio di ogni round di space combat, puoi spendere 2 trade goods per ritirare qualsiasi numero dei tuoi dadi durante quel round.' },
    'letnev.armada': {
      text: 'Il tuo limite di ships (non fighters) per sistema è il numero di token nel tuo fleet pool più 2.',
      notes: { 'concept.fleet-pool': 'Per Letnev il limite è fleet pool + 2.' },
    },
    'letnev.l4': { text: 'Durante un’invasion, nessuno può usare Space Cannon contro le tue units.' },
    'letnev.shielding': { text: 'Quando una tua unit usa Sustain Damage, annulla 2 hit invece di 1.' },
    'letnev.flagship': { text: 'Le units degli altri giocatori nel suo sistema perdono Planetary Shield. All’inizio di ogni round di space combat si ripara. Ha Bombardment 5 (x3).' },
    'letnev.mech': { text: 'DEPLOY: all’inizio di un round di ground combat, puoi spendere 2 resources per sostituire 1 tua infantry in quel combattimento con 1 mech.' },
    'letnev.agent': { text: 'All’inizio di un round di space combat, esaurilo: una ship del sistema attivo tira 1 dado in più in quel round.' },
    'letnev.commander': {
      text: 'Dopo che una tua unit usa Sustain Damage, guadagni 1 trade good.',
      unlock: 'Avere 5 ships (non fighters) in uno stesso sistema.',
    },
    'letnev.hero': { text: 'AZIONE: durante questo round, il numero di ships (non fighters) che puoi avere per sistema non è limitato da laws né dal tuo fleet pool. Alla fine del round si purga.' },
    'letnev.pn': { text: 'Chi lo possiede: dopo che tu e il tuo avversario tirate i dadi nello space combat, puoi far ritirare tutti i dadi dell’avversario e ritirare quelli tuoi che vuoi. Torna a Letnev.' },

    // ── Saar
    'saar.scavenge': { text: 'Dopo aver ottenuto il controllo di un pianeta, guadagni 1 trade good.' },
    'saar.nomadic': {
      text: 'Puoi segnare obiettivi anche se non controlli i pianeti del tuo home system.',
      notes: { 'status.score': 'Saar può segnare public objectives senza controllare il proprio home system.' },
    },
    'saar.floating-factory': { text: 'I loro space docks stanno nello spazio, non su un pianeta, e si muovono e si ritirano come ships (move 1, capacity 4, Production 5). Se restano bloccati, vengono distrutti.' },
    'saar.chaos-mapping': { text: 'Gli altri non possono attivare asteroid fields che contengano tue ships. All’inizio del tuo turno nell’action phase, puoi produrre 1 unit in un sistema con una tua unit dotata di Production.' },
    'saar.floating-factory-2': { text: 'Upgrade dello space dock: move 2, capacity 5, Production 7.' },
    'saar.flagship': { text: 'Ha Anti-Fighter Barrage 6 (x4).' },
    'saar.mech': { text: 'DEPLOY: dopo aver ottenuto il controllo di un pianeta, puoi spendere 1 trade good per mettervi 1 mech.' },
    'saar.agent': { text: 'Quando un giocatore attiva un sistema, esaurilo: una ship di quel giocatore ottiene il movement della ship più veloce sul tabellone.' },
    'saar.commander': {
      text: 'Quando produci fighters o infantry, puoi metterli presso uno qualsiasi dei tuoi space docks non bloccati.',
      unlock: 'Avere 3 space docks sul tabellone.',
    },
    'saar.hero': { text: 'AZIONE: scegli un sistema adiacente a uno dei tuoi space docks e distruggi tutta l’infantry e i fighters degli altri giocatori lì. Poi si purga.' },
    'saar.pn': { text: 'Chi lo possiede: dopo aver sbarcato units su un pianeta, toglie le ground forces di Saar da quel pianeta e le mette su un altro pianeta di Saar. Torna a Saar.' },

    // ── Muaat
    'muaat.star-forge': { text: 'AZIONE: spendi 1 token del tuo strategy pool per mettere 2 fighters o 1 destroyer dai tuoi reinforcements in un sistema con almeno 1 tuo War Sun.' },
    'muaat.gashlai': {
      text: 'Le tue ships possono attraversare le supernovae.',
      notes: { 'concept.anomalies': 'Le ships di Muaat possono attraversare le supernovae.' },
    },
    'muaat.war-sun-2': { text: 'Upgrade del War Sun: costo 10, move 3, combattimento 3 (x3), Bombardment 3 (x3). Le units degli altri nel suo sistema perdono Planetary Shield.' },
    'muaat.magmus-reactor': { text: 'Le tue ships possono entrare nelle supernovae. Ogni supernova con tue units ha Production 5.' },
    'muaat.flagship': { text: 'AZIONE: spendi 1 token del tuo strategy pool per mettere 1 cruiser nel suo sistema.' },
    'muaat.mech': { text: 'Quando usi Star Forge nel suo sistema o in uno adiacente, puoi mettere anche 1 infantry dai tuoi reinforcements insieme a questo mech.' },
    'muaat.agent': { text: 'AZIONE: esaurilo e scegli un giocatore; può produrre fino a 2 units di costo 4 o meno in un sistema con il suo War Sun o la sua flagship.' },
    'muaat.commander': {
      text: 'Dopo aver speso un token del tuo strategy pool, guadagni 1 trade good.',
      unlock: 'Produrre un War Sun.',
    },
    'muaat.hero': { text: 'Dopo aver mosso un War Sun in un sistema non natale (che non sia Mecatol Rex), puoi distruggere tutte le units degli altri giocatori lì e sostituire il sistema con la supernova di Muaat. Poi si purga.' },
    'muaat.pn': { text: 'Chi lo possiede, AZIONE: toglie 1 token dal fleet pool di Muaat e ottiene l’upgrade del War Sun. Torna a Muaat.' },

    // ── Hacan
    'hacan.masters-of-trade': { text: 'Non devi spendere un command token per risolvere la secondaria della carta Trade.' },
    'hacan.guild-ships': { text: 'Puoi fare transactions con giocatori che non sono tuoi vicini.' },
    'hacan.arbiters': { text: 'Nelle tue transactions si possono scambiare anche action cards.' },
    'hacan.datahub': { text: 'Alla fine della strategy phase, puoi spendere 1 token dello strategy pool e dare 3 trade goods a un altro giocatore per scambiare una tua strategy card con una delle sue.' },
    'hacan.biomes': { text: 'AZIONE: esauriscila e spendi 1 token dello strategy pool: guadagni 4 trade goods e un altro giocatore a tua scelta ne guadagna 2.' },
    'hacan.flagship': { text: 'Dopo aver tirato un dado nello space combat nel suo sistema, puoi spendere 1 trade good per aggiungergli +1.' },
    'hacan.mech': { text: 'La carta del pianeta su cui si trova può essere scambiata in una transaction; se lo fai, sposti le tue units da quel pianeta a un altro tuo.' },
    'hacan.agent': { text: 'Durante l’action phase, esaurilo: guadagni 2 commodities oppure ricarichi le commodities di un altro giocatore.' },
    'hacan.commander': {
      text: 'Quando voti, puoi spendere trade goods: ognuno ti dà 2 votes in più.',
      unlock: 'Avere 10 trade goods.',
    },
    'hacan.hero': { text: 'Quando le tue units usano Production, puoi rendere 0 il costo di ogni unit in quella Production. Poi si purga.' },
    'hacan.pn': { text: 'Chi lo possiede, AZIONE: lo mette a faccia in su e può fare transactions con chi non è suo vicino. Torna a Hacan se attiva un sistema con units di Hacan.' },

    // ── Sol
    'sol.orbital-drop': { text: 'AZIONE: spendi 1 token del tuo strategy pool per mettere 2 infantry dai tuoi reinforcements su 1 pianeta che controlli.' },
    'sol.versatile': {
      text: 'Quando guadagni command tokens nella status phase, ne guadagni 1 in più.',
      notes: { 'status.gain-tokens': 'Sol guadagna 3 token invece di 2.' },
    },
    'sol.carrier-2': { text: 'Upgrade del carrier: costo 3, move 2, capacity 8 e Sustain Damage.' },
    'sol.spec-ops-2': { text: 'Upgrade dell’infantry: combattimento 6. Quando viene distrutta, tira 1 dado: con 5 o più torna nel tuo home system all’inizio del tuo prossimo turno.' },
    'sol.flagship': { text: 'Alla fine della status phase, metti 1 infantry dai tuoi reinforcements nello spazio del suo sistema.' },
    'sol.mech': { text: 'DEPLOY: dopo aver usato Orbital Drop, puoi spendere 3 resources per mettere 1 mech su quel pianeta.' },
    'sol.agent': { text: 'All’inizio di un round di ground combat, esauriscila: una ground force del sistema attivo tira 1 dado in più in quel round.' },
    'sol.commander': {
      text: 'All’inizio di un ground combat su un pianeta che controlli, puoi mettere 1 infantry dai tuoi reinforcements su quel pianeta.',
      unlock: 'Controllare pianeti per un totale di almeno 12 resources.',
    },
    'sol.hero': { text: 'AZIONE: rimuovi tutti i tuoi command tokens dal tabellone e rimettili nei tuoi reinforcements. Poi si purga.' },
    'sol.pn': { text: 'Chi lo possiede: all’inizio del turno di Sol, Sol perde 1 token del suo strategy pool e tu puoi mettere 2 infantry su un tuo pianeta. Torna a Sol.' },

    // ── Creuss
    'creuss.quantum': {
      text: 'Per te, tutti i sistemi con wormhole alfa o beta sono adiacenti tra loro. Nessun effetto può impedirti di usare questa abilità.',
      notes: { 'concept.adjacency': 'Creuss tratta alfa e beta come lo stesso tipo di wormhole.' },
    },
    'creuss.slipstream': { text: 'Durante le tue tactical actions, +1 al movement di ogni tua ship che parte dal tuo home system o da un sistema con wormhole alfa o beta.' },
    'creuss.gate': { text: 'Nel costruire la galassia, metti la Creuss Gate (sistema 17) dove andrebbe il tuo home system; non conta come home system. Il tuo vero home system (51) resta nella tua area di gioco, collegato dal wormhole delta.' },
    'creuss.wormhole-generator': { text: 'AZIONE: esauriscila per mettere o muovere un token wormhole di Creuss in un sistema con un tuo pianeta o in un sistema non natale senza ships altrui.' },
    'creuss.splicer': { text: 'All’inizio di uno space combat in un sistema con wormhole e tue ships, produci 1 hit contro una ship dell’avversario.' },
    'creuss.flagship': { text: 'Il suo sistema ha un wormhole delta. Durante il movement, può muoversi prima o dopo le tue altre ships.' },
    'creuss.mech': { text: 'Dopo che un giocatore qualsiasi attiva un sistema, puoi togliere questo mech dal tabellone per mettere o muovere un wormhole di Creuss in quel sistema.' },
    'creuss.agent': { text: 'Dopo che un giocatore attiva un sistema con un wormhole non delta, esaurilo: quel sistema è adiacente a tutti i sistemi con wormhole durante quella tactical action.' },
    'creuss.commander': {
      text: 'Dopo aver mosso le tue ships: per ogni ship con capacity che ha attraversato un wormhole, puoi metterci 1 fighter se ti avanza capacity nel sistema attivo.',
      unlock: 'Avere units in 3 sistemi con wormhole alfa o beta.',
    },
    'creuss.hero': { text: 'AZIONE: scambia la posizione di 2 sistemi che contengono wormholes o tue units (non il sistema di Creuss né il Wormhole Nexus). Poi si purga.' },
    'creuss.pn': { text: 'Chi lo possiede: all’inizio del suo turno nell’action phase, mette o muove un wormhole di Creuss in un sistema con un suo pianeta o in un sistema non natale senza ships altrui. Torna a Creuss.' },

    // ── L1Z1X
    'l1z1x.assimilate': {
      text: 'Quando ottieni il controllo di un pianeta, sostituisci ogni PDS e space dock presente con una unit equivalente dai tuoi reinforcements.',
      notes: { 'invasion.control': 'Le strutture nemiche non vengono distrutte: L1Z1X se le tiene.' },
    },
    'l1z1x.harrow': { text: 'Alla fine di ogni round di ground combat, le tue ships nel sistema attivo possono usare Bombardment contro le ground forces dell’avversario su quel pianeta.' },
    'l1z1x.super-dread': { text: 'Upgrade del dreadnought: combattimento 4, move 2, capacity 2, Bombardment 4. Non viene distrutto dalle carte "Direct Hit".' },
    'l1z1x.inheritance': { text: 'Quando ricerchi, puoi esaurirla e spendere 2 resources per ignorare tutti i prerequisiti di quella technology.' },
    'l1z1x.flagship': { text: 'Nello space combat, gli hit di questa ship e dei tuoi dreadnoughts nel suo sistema vanno assegnati a ships non fighters, se possibile.' },
    'l1z1x.mech': { text: 'Mentre non partecipa a un ground combat, può usare Bombardment contro pianeti del suo sistema come se fosse una ship.' },
    'l1z1x.agent': { text: 'Dopo che un giocatore attiva un sistema, esaurilo: quel giocatore può sostituire 1 infantry del sistema attivo con 1 mech dai suoi reinforcements.' },
    'l1z1x.commander': {
      text: 'Il Planetary Shield non ti impedisce di usare Bombardment.',
      unlock: 'Avere 4 dreadnoughts sul tabellone.',
    },
    'l1z1x.hero': { text: 'AZIONE: scegli un sistema senza ships di altri giocatori e muovici la tua flagship e qualsiasi numero di dreadnoughts da altri sistemi. Poi si purga.' },
    'l1z1x.pn': { text: 'Chi lo possiede: quando guadagna command tokens nella status phase, ne guadagna 1 in più. Torna a L1Z1X.' },

    // ── Mentak
    'mentak.ambush': { text: 'All’inizio di uno space combat, tiri 1 dado per ciascuno di al massimo 2 tuoi cruisers o destroyers nel sistema. Ogni risultato uguale o superiore al loro valore di combattimento è un hit che l’avversario assegna alle sue ships.' },
    'mentak.pillage': {
      text: 'Dopo che un vicino guadagna trade goods o risolve una transaction, se ha 3 o più trade goods, puoi togliergli 1 trade good o 1 commodity.',
      notes: { 'strategy.pick': 'I trade goods accumulati sulle carte non scelte possono far scattare Pillage quando vengono presi.' },
    },
    'mentak.mirror': { text: 'Quando spendi trade goods, ognuno vale 2 resources o 2 di influence.' },
    'mentak.salvage': { text: 'Dopo aver vinto o perso uno space combat, guadagni 1 trade good; se hai vinto, puoi anche produrre in quel sistema 1 ship di un tipo distrutto nel combattimento.' },
    'mentak.flagship': { text: 'Le ships degli altri giocatori nel suo sistema non possono usare Sustain Damage.' },
    'mentak.mech': { text: 'Le ground forces degli altri giocatori sul suo pianeta non possono usare Sustain Damage.' },
    'mentak.agent': { text: 'Dopo aver usato Pillage contro un altro giocatore, esaurilo: tu e quel giocatore pescate 1 action card ciascuno.' },
    'mentak.commander': {
      text: 'Dopo aver vinto uno space combat, puoi obbligare il tuo avversario a darti 1 promissory note dalla sua mano.',
      unlock: 'Avere 4 cruisers sul tabellone.',
    },
    'mentak.hero': { text: 'All’inizio di uno space combat a cui partecipi, puoi purgarlo: per ogni ship di un altro giocatore distrutta in quel combattimento, metti una ship di quel tipo dai tuoi reinforcements nel sistema attivo.' },
    'mentak.pn': { text: 'Chi lo possiede, AZIONE: lo mette a faccia in su e Mentak non può usare Pillage contro di lui. Torna a Mentak se attiva un sistema con units di Mentak.' },

    // ── Naalu
    'naalu.telepathic': {
      text: 'Alla fine della strategy phase, metti il token "0" dei Naalu sulla tua strategy card: sei primo nell’initiative order.',
      notes: { 'strategy.initiative': 'I Naalu giocano per primi, salvo che abbiano dato il promissory note Gift of Prescience.' },
    },
    'naalu.foresight': {
      text: 'Dopo che un altro giocatore muove ships in un sistema con tue ships, puoi mettere 1 token del tuo strategy pool in un sistema adiacente senza ships di altri giocatori e spostarci le tue ships dal sistema attivo.',
      notes: { 'tactical.movement': 'I Naalu possono scappare prima del combattimento: il tuo attacco può restare senza avversario.' },
    },
    'naalu.fighter-2': { text: 'Upgrade dei fighters: combattimento 7, move 2; si muovono senza essere trasportati. Ogni fighter oltre la tua capacity conta come mezza ship per il fleet pool.' },
    'naalu.neuroglaive': { text: 'Dopo che un altro giocatore attiva un sistema con tue ships, quel giocatore toglie 1 token dal suo fleet pool e lo rimette nei suoi reinforcements.' },
    'naalu.flagship': { text: 'Durante un’invasion nel suo sistema, puoi sbarcare fighters sui pianeti come se fossero ground forces; finito il combattimento tornano nello spazio.' },
    'naalu.mech': { text: 'Gli altri giocatori non possono usare Anti-Fighter Barrage contro le tue units nel suo sistema. (Versione Codex.)' },
    'naalu.agent': { text: 'AZIONE: esaurilo e scegli un giocatore; può fare una tactical action in un sistema non natale senza mettere command token (il sistema conta comunque come attivato).' },
    'naalu.commander': {
      text: 'Puoi guardare in qualsiasi momento i promissory notes dei tuoi vicini e la prima e l’ultima carta del mazzo delle agende.',
      unlock: 'Avere ground forces nel sistema di Mecatol Rex o in sistemi adiacenti.',
    },
    'naalu.hero': { text: 'Alla fine della status phase, puoi obbligare ogni altro giocatore a darti 1 promissory note dalla sua mano. Poi si purga.' },
    'naalu.pn': { text: 'Chi lo possiede: alla fine della strategy phase mette lo "0" sulla sua carta ed è primo nell’iniziativa; i Naalu non possono usare Telepathic in quel round. Torna ai Naalu alla fine della status phase.' },

    // ── Nekro
    'nekro.galactic-threat': {
      text: 'Non puoi votare. Una volta per agenda phase, dopo la rivelazione di un’agenda, puoi predire a voce alta l’esito. Se indovini, ottieni 1 technology da un giocatore che ha votato l’esito predetto.',
      notes: { 'agenda.vote': 'Nekro non vota.' },
    },
    'nekro.singularity': { text: 'Una volta per combattimento, dopo che una unit del tuo avversario viene distrutta, puoi ottenere 1 technology che quel giocatore possiede.' },
    'nekro.propagation': {
      text: 'Non puoi ricercare technology. Ogni volta che ne ricercheresti una, guadagni invece 3 command tokens.',
      notes: { 'card.technology': 'Per Nekro, ogni ricerca della carta diventa 3 command tokens.' },
    },
    'nekro.assimilator': { text: 'Quando otterresti una technology di un altro giocatore con le tue faction abilities, puoi mettere il token X (o Y) su una technology di fazione di quel giocatore: la tua carta ottiene il testo di quella technology.' },
    'nekro.flagship': { text: 'All’inizio di uno space combat, qualsiasi numero delle tue ground forces nel suo sistema può partecipare come se fossero ships.' },
    'nekro.mech': { text: 'In combattimento contro un avversario che ha un token X o Y su una delle sue technologies, +2 a ogni tiro di combattimento di questo mech.' },
    'nekro.agent': { text: 'Durante l’action phase, esaurilo e scegli un giocatore: può scartare 1 action card o spendere 1 command token dalla sua scheda per guadagnare 2 trade goods.' },
    'nekro.commander': {
      text: 'Dopo aver ottenuto una technology, puoi pescare 1 action card.',
      unlock: 'Avere 3 technologies (un Valefar Assimilator conta solo se ha il suo token piazzato).',
    },
    'nekro.hero': { text: 'AZIONE: scegli un pianeta con specialità tecnologica in un sistema con tue units; distruggi lì le units altrui, guadagna trade goods pari a resources + influence del pianeta e 1 technology di quel colore. Poi si purga.' },
    'nekro.pn': { text: 'Chi lo possiede: all’inizio di un combattimento lo mette a faccia in su e Nekro non può usare Technological Singularity contro di lui. Torna a Nekro se attiva un sistema con units di Nekro.' },

    // ── Sardakk
    'sardakk.unrelenting': {
      text: 'Aggiungi +1 al risultato di ogni tiro di combattimento delle tue units.',
      notes: { 'space-combat.rolls': 'Sardakk: +1 a ogni dado di combattimento.', 'ground-combat.rolls': 'Sardakk: +1 a ogni dado di combattimento.' },
    },
    'sardakk.exotrireme-2': { text: 'Upgrade del dreadnought: combattimento 5, Bombardment 4 (x2); non viene distrutto dalle carte "Direct Hit". Dopo un round di space combat, puoi distruggerlo per distruggere fino a 2 ships del sistema.' },
    'sardakk.valkyrie-weave': { text: 'Dopo i tiri di un round di ground combat, se il tuo avversario ha fatto almeno 1 hit, tu produci 1 hit in più.' },
    'sardakk.flagship': { text: '+1 ai tiri di combattimento delle tue altre ships nel suo sistema.' },
    'sardakk.mech': { text: 'Dopo aver usato Sustain Damage nel ground combat, produce 1 hit contro le ground forces dell’avversario su quel pianeta.' },
    'sardakk.agent': { text: 'Alla fine della tactical action di un giocatore, esaurilo: quel giocatore mette 2 infantry dai suoi reinforcements su un suo pianeta del sistema attivo.' },
    'sardakk.commander': {
      text: 'Nel passo di sbarco, puoi sbarcare fino a 1 ground force da ogni pianeta del sistema attivo e da ogni pianeta di sistemi adiacenti senza il tuo command token.',
      unlock: 'Controllare 5 pianeti fuori dal tuo home system.',
    },
    'sardakk.hero': { text: 'Dopo aver mosso ships nel sistema attivo, puoi saltare direttamente al passo di sbarco. Dopo lo sbarco si purga e le tue ships nel sistema attivo tornano nei reinforcements.' },
    'sardakk.pn': { text: 'Chi lo possiede: all’inizio di un combattimento di invasion, +1 ai suoi tiri in quel combattimento; se l’avversario è Sardakk, Sardakk ha −1. Torna a Sardakk.' },

    // ── Jol-Nar
    'jolnar.fragile': {
      text: 'Sottrai 1 al risultato di ogni tiro di combattimento delle tue units.',
      notes: { 'space-combat.rolls': 'Jol-Nar: −1 a ogni dado di combattimento.', 'ground-combat.rolls': 'Jol-Nar: −1 a ogni dado di combattimento.' },
    },
    'jolnar.brilliant': { text: 'Quando spendi un token per risolvere la secondaria della carta Technology, puoi risolvere invece la primaria.' },
    'jolnar.analytical': { text: 'Quando ricerchi una technology che non è una unit upgrade, puoi ignorare 1 prerequisito.' },
    'jolnar.conduit': { text: 'Dopo aver attivato un sistema con tue units, puoi esaurirla: quel sistema è adiacente a tutti i sistemi con tue units durante quell’attivazione.' },
    'jolnar.siphons': { text: 'Dopo che un altro giocatore attiva un sistema con tue ships, guadagni 4 trade goods.' },
    'jolnar.flagship': { text: 'Tirando il combattimento per questa ship, ogni 9 o 10 naturale (prima dei modificatori) produce 2 hit in più.' },
    'jolnar.mech': { text: 'La tua infantry sul suo pianeta non subisce Fragile.' },
    'jolnar.agent': { text: 'Quando un giocatore spende resources per ricercare, esaurilo: quel giocatore può togliere infantry dal tabellone e ognuna riduce il costo di 1.' },
    'jolnar.commander': {
      text: 'Dopo aver tirato dadi per una unit ability (Anti-Fighter Barrage, Space Cannon, Bombardment), puoi ritirare quelli che vuoi.',
      unlock: 'Avere 8 technologies.',
    },
    'jolnar.hero': { text: 'AZIONE: per ogni tua technology che non è una unit upgrade, puoi scambiarla con un’altra dello stesso colore dal mazzo. Poi si purga.' },
    'jolnar.pn': { text: 'Chi lo possiede: dopo che Jol-Nar ricerca una technology non di fazione, la ottiene anche lui. Torna a Jol-Nar.' },

    // ── Winnu
    'winnu.blood-ties': { text: 'Non devi spendere influence per rimuovere il custodians token da Mecatol Rex.' },
    'winnu.reclamation': { text: 'Dopo aver risolto una tactical action in cui hai ottenuto il controllo di Mecatol Rex, puoi mettere 1 PDS e 1 space dock dai tuoi reinforcements su Mecatol Rex.' },
    'winnu.gate-folding': { text: 'Nelle tue tactical actions, se non controlli Mecatol Rex, il suo sistema ha un wormhole alfa e beta. Se lo controlli, AZIONE: esauriscila per mettere 1 infantry su Mecatol Rex.' },
    'winnu.trade-policy': { text: 'Quando le tue units usano Production, puoi esaurirla per scambiare i valori di resources e influence di un tuo pianeta durante quella Production.' },
    'winnu.flagship': { text: 'A ogni tiro di combattimento tira tanti dadi (colpisce con 7) quante sono le ships non fighters dell’avversario nel sistema.' },
    'winnu.mech': { text: 'Dopo una tactical action in cui hai ottenuto il controllo del suo pianeta, puoi metterci 1 PDS o 1 space dock.' },
    'winnu.agent': { text: 'Quando le units di un giocatore usano Production, esaurilo: il costo totale di ciò che produce scende di 2.' },
    'winnu.commander': {
      text: '+2 ai tuoi tiri di combattimento nel sistema di Mecatol Rex, nel tuo home system e nei sistemi con legendary planet.',
      unlock: 'Controllare Mecatol Rex o entrare in combattimento nel suo sistema.',
    },
    'winnu.hero': { text: 'AZIONE: risolvi la primaria di una qualsiasi strategy card e i giocatori che scegli possono risolvere la secondaria. Poi si purga.' },
    'winnu.pn': { text: 'Chi lo possiede: quando Winnu risolve una strategic action, non deve spendere token per risolvere la secondaria. Torna a Winnu.' },

    // ── Xxcha
    'xxcha.peace-accords': { text: 'Dopo aver risolto la primaria o la secondaria di Diplomacy, puoi ottenere il controllo di 1 pianeta (non Mecatol Rex) senza units, in un sistema adiacente a un tuo pianeta.' },
    'xxcha.quash': { text: 'Quando viene rivelata un’agenda, puoi spendere 1 token del tuo strategy pool per scartarla e rivelare la successiva del mazzo; si vota quella al suo posto.' },
    'xxcha.instinct-training': { text: 'Quando un altro giocatore gioca una action card, puoi esaurirla e spendere 1 token dello strategy pool per annullare quella carta.' },
    'xxcha.nullification': {
      text: 'Dopo che un altro giocatore attiva un sistema con tue ships, puoi esaurirla e spendere 1 token dello strategy pool: il turno di quel giocatore finisce immediatamente.',
      notes: { 'tactical.activation': 'Se Xxcha ce l’ha pronta, il tuo attacco può finire qui: il tuo token resta piazzato e non muovi nulla.' },
    },
    'xxcha.flagship': {
      text: 'Ha Space Cannon 5 (x3) e può spararlo contro ships in sistemi adiacenti.',
      notes: { 'tactical.space-cannon-offense': 'Attenzione: spara anche se il combattimento è in un sistema vicino.' },
    },
    'xxcha.mech': { text: 'Ha Space Cannon 8 e può spararlo contro ships in sistemi adiacenti.' },
    'xxcha.agent': { text: 'AZIONE: esaurilo per preparare un pianeta qualsiasi; se è in un sistema adiacente a un tuo pianeta, puoi togliere 1 infantry da quel pianeta.' },
    'xxcha.commander': {
      text: 'Ogni pianeta che esaurisci per votare dà 1 vote in più. Nessun effetto può impedirti di votare.',
      unlock: 'Controllare pianeti per un totale di almeno 12 di influence.',
    },
    'xxcha.hero': { text: 'Quando esaurisci pianeti, sommi resources e influence e usi il totale come entrambi.' },
    'xxcha.pn': { text: 'Chi lo possiede: quando viene rivelata un’agenda, Xxcha perde 1 token dello strategy pool, l’agenda si scarta e si vota la successiva. Torna a Xxcha.' },

    // ── Yin
    'yin.indoctrination': { text: 'All’inizio di un ground combat, puoi spendere 2 di influence per sostituire 1 infantry partecipante dell’avversario con 1 infantry dai tuoi reinforcements.' },
    'yin.devotion': { text: 'Dopo ogni round di space combat, puoi distruggere 1 tuo cruiser o destroyer nel sistema attivo per produrre 1 hit e assegnarlo a una ship dell’avversario.' },
    'yin.spinner': { text: 'Dopo aver prodotto units, metti fino a 2 infantry dai tuoi reinforcements su un tuo pianeta o in uno spazio con tue ships.' },
    'yin.impulse-core': { text: 'All’inizio di uno space combat, puoi distruggere 1 tuo cruiser o destroyer per produrre 1 hit che l’avversario assegna a una ship non fighter, se può.' },
    'yin.flagship': { text: 'Quando viene distrutta, vengono distrutte tutte le ships del suo sistema.' },
    'yin.mech': { text: 'DEPLOY: quando usi Indoctrination, puoi spendere 1 influence in più per sostituire la unit dell’avversario con 1 mech invece di 1 infantry.' },
    'yin.agent': { text: 'Dopo che una unit di un giocatore viene distrutta in combattimento, esaurilo: quel giocatore mette 2 fighters nel sistema (se era una ship) o 2 infantry sul pianeta (se era una ground force).' },
    'yin.commander': {
      text: 'Conta come prerequisito verde. Quando ricerchi una technology che ha un altro giocatore, puoi restituire 1 infantry per ignorarne i prerequisiti.',
      unlock: 'Usare una delle tue faction abilities.',
    },
    'yin.hero': { text: 'AZIONE: sbarca fino a 3 infantry dai tuoi reinforcements su pianeti non natali e risolvi i ground combat; nessuno può usare Space Cannon contro di esse. Poi si purga.' },
    'yin.pn': { text: 'Chi lo possiede: all’inizio di un ground combat contro 2 o più ground forces non Yin, sostituisce 1 infantry dell’avversario con 1 sua. Torna agli Yin.' },

    // ── Yssaril
    'yssaril.stall-tactics': {
      text: 'AZIONE: scarta 1 action card dalla tua mano.',
      notes: { 'action.pass': 'Gli Yssaril possono consumare turni scartando carte invece di passare.' },
    },
    'yssaril.scheming': { text: 'Quando peschi 1 o più action cards, ne peschi 1 in più e poi ne scarti 1 dalla mano.' },
    'yssaril.crafty': {
      text: 'Puoi avere qualsiasi numero di action cards in mano. Nessun effetto può impedirti di usare questa abilità.',
      notes: { 'concept.action-cards': 'Gli Yssaril non hanno limite di mano.' },
    },
    'yssaril.mageon': { text: 'AZIONE: esauriscila per guardare la mano di action cards di un altro giocatore e prenderne una.' },
    'yssaril.transparasteel': { text: 'Durante il tuo turno nell’action phase, i giocatori che hanno già passato non possono giocare action cards.' },
    'yssaril.flagship': { text: 'Può attraversare sistemi con ships di altri giocatori.' },
    'yssaril.mech': { text: 'DEPLOY: dopo aver usato Stall Tactics, puoi mettere 1 mech su un tuo pianeta.' },
    'yssaril.agent': { text: 'Ha il testo dell’agent di ogni altro giocatore, anche se quell’agent è esaurito.' },
    'yssaril.commander': {
      text: 'Dopo che un altro giocatore attiva un sistema con tue units, puoi guardare le sue action cards, i suoi promissory notes o i suoi secret objectives.',
      unlock: 'Avere 7 action cards.',
    },
    'yssaril.hero': { text: 'AZIONE: ogni altro giocatore ti mostra 1 action card; per ciascuno, la prendi oppure lo obblighi a scartare 3 carte a caso. Poi si purga.' },
    'yssaril.pn': { text: 'Chi lo possiede: all’inizio del suo turno, guarda le action cards degli Yssaril e ne prende una. Torna agli Yssaril.' },

    // ── Argent
    'argent.zeal': {
      text: 'Voti sempre per primo nell’agenda phase. Quando esprimi almeno 1 vote, ne esprimi 1 in più per ogni giocatore in partita, te compreso.',
      notes: { 'agenda.vote': 'Argent vota prima di tutti, anche se non è alla sinistra dello speaker.' },
    },
    'argent.raid-formation': { text: 'Quando usi Anti-Fighter Barrage, per ogni hit avanzato dopo aver distrutto i fighters dell’avversario, scegli una sua ship con Sustain Damage che diventa danneggiata.' },
    'argent.strike-wing-2': { text: 'Upgrade del destroyer: Anti-Fighter Barrage 6 (x3); ogni 9 o 10 nell’Anti-Fighter Barrage distrugge anche 1 infantry dell’avversario nello spazio del sistema attivo.' },
    'argent.hololattice': { text: 'Gli altri non possono attraversare sistemi con tue strutture. Ogni pianeta con tue strutture ha Production 1.' },
    'argent.flagship': { text: 'Gli altri giocatori non possono usare Space Cannon contro le tue ships nel suo sistema.' },
    'argent.mech': { text: 'Non occupa capacity quando viene trasportato né quando si trova in uno spazio con tue ships dotate di capacity.' },
    'argent.agent': { text: 'Quando un giocatore produce ground forces in un sistema, esaurilo: può metterle su suoi pianeti di quel sistema o di sistemi adiacenti.' },
    'argent.commander': {
      text: 'Quando le tue units tirano per una unit ability, una di esse tira 1 dado in più.',
      unlock: 'Avere sul tabellone 6 units con Anti-Fighter Barrage, Space Cannon o Bombardment.',
    },
    'argent.hero': { text: 'AZIONE: muovi qualsiasi numero di tue ships in sistemi che hanno un tuo token e nessuna ship altrui. Poi si purga.' },
    'argent.pn': { text: 'Chi lo possiede: quando le sue units tirano per una unit ability, una di esse tira 1 dado in più. Torna ad Argent.' },

    // ── Empyrean
    'empyrean.voidborn': { text: 'Le nebulae non influenzano il movement delle tue ships.' },
    'empyrean.aetherpassage': { text: 'Dopo che un giocatore attiva un sistema, puoi permettergli di muovere le sue ships attraverso sistemi che contengono tue ships.' },
    'empyrean.dark-whispers': { text: 'Durante la preparazione prendi il promissory note di fazione aggiuntivo dell’Empyrean: hai 2 promissory notes di fazione.' },
    'empyrean.aetherstream': { text: 'Dopo che tu o un vicino attivate un sistema adiacente a un’anomaly, puoi dare +1 di movement a tutte le ships di quel giocatore in quella tactical action.' },
    'empyrean.voidwatch': { text: 'Dopo che un giocatore muove ships in un sistema con tue units, deve darti 1 promissory note dalla sua mano, se può.' },
    'empyrean.flagship': { text: 'Dopo che una unit di un giocatore qualsiasi nel suo sistema o in uno adiacente usa Sustain Damage, puoi spendere 2 di influence per ripararla.' },
    'empyrean.mech': { text: 'Puoi toglierlo da un sistema che contiene units di un altro giocatore (o adiacente a esse) per annullare una action card giocata da quel giocatore.' },
    'empyrean.agent': { text: 'Dopo che un giocatore muove ships in un sistema senza pianeti, esaurilo: quel giocatore guadagna 1 command token.' },
    'empyrean.commander': {
      text: 'Dopo che un altro giocatore muove ships in un sistema con un tuo command token, puoi rimettere quel token nei tuoi reinforcements.',
      unlock: 'Essere vicino di tutti gli altri giocatori.',
    },
    'empyrean.hero': { text: 'AZIONE: metti un token frontier in ogni sistema senza pianeti che non ne abbia uno ed esplori quelli con tue ships. Poi si purga.' },
    'empyrean.pn-blood': { text: 'Chi lo possiede, AZIONE: lo mette a faccia in su; quando lui e l’Empyrean votano lo stesso esito, aggiungono 4 votes. Torna se attiva un sistema con units dell’Empyrean.' },
    'empyrean.pn-dark': { text: 'Chi lo possiede, AZIONE: lo mette a faccia in su; quando dà all’Empyrean tante commodities quanto il suo massimo, entrambi guadagnano 1 trade good. Torna se attiva un sistema con units dell’Empyrean.' },

    // ── Mahact
    'mahact.edict': { text: 'Quando vinci un combattimento, metti 1 command token dei reinforcements del tuo avversario nel tuo fleet pool, se non ne hai già uno di quel giocatore. Quei token alzano il tuo limite di ships per sistema ma non si ridistribuiscono.' },
    'mahact.imperia': { text: 'Finché hai un token di un altro giocatore nel tuo fleet pool, puoi usare l’abilità del suo commander se è sbloccato.' },
    'mahact.hubris': { text: 'Nella preparazione purghi il tuo promissory note "Alliance". Gli altri non possono darti il loro.' },
    'mahact.legionnaire-2': { text: 'Upgrade dell’infantry: combattimento 7. Quando viene distrutta, guadagni 1 commodity o ne converti 1 in trade good, e torna nel tuo home system all’inizio del tuo prossimo turno.' },
    'mahact.recombination': { text: 'Prima che un giocatore voti, puoi esaurirla: deve mettere almeno 1 vote sull’esito che scegli tu o togliere 1 token dal suo fleet pool.' },
    'mahact.flagship': { text: 'In combattimento contro un avversario il cui token non è nel tuo fleet pool, +2 ai suoi tiri.' },
    'mahact.mech': { text: 'Dopo che un giocatore con il suo token nel tuo fleet pool attiva questo sistema, puoi spendere quel token per terminare il suo turno; lui recupera il token.' },
    'mahact.agent': { text: 'Quando spenderesti un token per una secondaria, esaurilo: usi invece un token del giocatore attivo, preso dal tabellone.' },
    'mahact.commander': {
      text: 'Nelle tue tactical actions puoi attivare sistemi che hanno già il tuo token; se lo fai, restituisci entrambi i token e il tuo turno finisce.',
      unlock: 'Avere nel tuo fleet pool token di 2 fazioni diverse.',
    },
    'mahact.hero': { text: 'AZIONE: muovi tutte le units nello spazio di un sistema in uno adiacente con ships di un altro giocatore; si risolve lo space combat e nessuno può ritirarsi. Poi si purga.' },
    'mahact.pn': { text: 'Chi lo possiede: all’inizio della strategy phase sceglie un sistema non natale con sue units; ogni giocatore con un token sulla scheda dei Mahact ci mette un proprio token. Torna ai Mahact.' },

    // ── Naaz-Rokha
    'naaz.distant-suns': { text: 'Quando esplori un pianeta che ha 1 tuo mech, puoi pescare 1 carta in più; ne scegli 1 da risolvere e scarti le altre.' },
    'naaz.fabrication': { text: 'AZIONE: purga 2 frammenti di relic dello stesso tipo per ottenere 1 relic, oppure purga 1 frammento per ottenere 1 command token.' },
    'naaz.arcologies': { text: 'Dopo aver esplorato un pianeta, lo prepari.' },
    'naaz.supercharge': { text: 'All’inizio di un round di combattimento, puoi esaurirla: +1 ai tiri delle tue units in quel round.' },
    'naaz.flagship': { text: 'I tuoi mechs nel suo sistema tirano 1 dado in più in combattimento.' },
    'naaz.mech': { text: 'Se è nello spazio del sistema attivo all’inizio di uno space combat, si gira e conta come ship; alla fine dello space combat torna sul lato normale.' },
    'naaz.agent': { text: 'Alla fine del turno di un giocatore, esaurilo: quel giocatore esplora uno dei suoi pianeti.' },
    'naaz.commander': {
      text: 'Dopo aver ottenuto il controllo di un pianeta che era di un altro giocatore, puoi esplorarlo.',
      unlock: 'Avere mechs in 3 sistemi.',
    },
    'naaz.hero': { text: 'AZIONE: ottieni 1 relic e risolvi la secondaria di fino a 2 strategy cards preparate o non scelte, pagando con token dei tuoi reinforcements. Poi si purga.' },
    'naaz.pn': { text: 'Chi lo possiede, AZIONE: purga 2 frammenti di relic dello stesso tipo per ottenere 1 relic. Torna ai Naaz-Rokha.' },

    // ── Nomad
    'nomad.company': { text: 'Nella preparazione prendi i 2 agents aggiuntivi del Nomad: hai 3 agents.' },
    'nomad.future-sight': { text: 'Nell’agenda phase, dopo che si risolve un esito che hai votato o predetto, guadagni 1 trade good.' },
    'nomad.memoria-2': { text: 'Upgrade della flagship: combattimento 5 (x2), move 2, capacity 6, Anti-Fighter Barrage 5 (x3). Conta come adiacente ai sistemi con tuoi mechs.' },
    'nomad.temporal-suite': { text: 'Dopo che l’agent di un giocatore qualsiasi si esaurisce, puoi esaurirla per prepararlo; se è di un altro giocatore, puoi fare una transaction con lui.' },
    'nomad.flagship': { text: 'Conta come adiacente ai sistemi con tuoi mechs. Ha Anti-Fighter Barrage 8 (x3).' },
    'nomad.mech': { text: 'Mentre è nello spazio durante un combattimento, può usare Sustain Damage per annullare un hit contro le tue ships di quel sistema.' },
    'nomad.agent-artuno': { text: 'Quando guadagni trade goods dal supply, puoi esaurirlo per mettere la stessa quantità sulla carta; li guadagni quando si prepara.' },
    'nomad.agent-mercer': { text: 'Alla fine del turno di un giocatore, esaurilo: quel giocatore muove fino a 2 sue ground forces su suoi pianeti del sistema attivo.' },
    'nomad.agent-thundarian': { text: 'Dopo il passo di tiro dei dadi in un combattimento, esaurilo: non si assegnano hit e quel round si ritira.' },
    'nomad.commander': {
      text: 'Puoi produrre la tua flagship senza pagare resources.',
      unlock: 'Avere 1 secret objective segnato.',
    },
    'nomad.hero': { text: 'AZIONE: durante questo round, la tua flagship e ciò che trasporta possono uscire da sistemi con il tuo command token. Alla fine del round si purga.' },
    'nomad.pn': { text: 'Chi lo possiede: all’inizio di uno space combat contro qualcuno che non sia il Nomad, una sua ship (non fighter) usa il Sustain Damage, il combattimento e l’Anti-Fighter Barrage della flagship del Nomad. Torna alla fine del combattimento.' },

    // ── Titans
    'titans.terragenesis': { text: 'Dopo aver esplorato un pianeta senza sleeper token, puoi mettere o muovere 1 sleeper token su quel pianeta.' },
    'titans.awaken': { text: 'Dopo aver attivato un sistema con 1 o più tuoi sleeper tokens, puoi sostituire ciascuno con 1 PDS dai tuoi reinforcements.' },
    'titans.coalescence': { text: 'Se la tua flagship o Awaken mettono tue units nello stesso spazio o pianeta di units di un altro giocatore, le tue units devono combattere nei passi di space combat o ground combat.' },
    'titans.saturn-2': { text: 'Upgrade del cruiser: combattimento 6, move 3, capacity 2 e Sustain Damage.' },
    'titans.hel-titan-2': { text: 'Upgrade del PDS: è anche ground force (combattimento 6), Space Cannon 5 che può sparare in sistemi adiacenti, Planetary Shield, Sustain Damage e Production 1.' },
    'titans.flagship': { text: 'DEPLOY: dopo aver attivato un sistema con tuoi PDS, puoi sostituirne uno con questa ship.' },
    'titans.mech': { text: 'DEPLOY: quando metteresti un PDS su un pianeta, puoi mettere invece 1 mech e 1 infantry.' },
    'titans.agent': { text: 'Prima che un hit venga assegnato, esaurilo per annullarlo.' },
    'titans.commander': {
      text: 'Quando le tue units usano Production, guadagni 1 trade good.',
      unlock: 'Avere 5 strutture sul tabellone.',
    },
    'titans.hero': { text: 'AZIONE: prepara Elysium e attaccagli questa carta: le sue resources e influence aumentano di 3 e ottiene Space Cannon 5 (x3).' },
    'titans.pn': { text: 'Chi lo possiede, AZIONE: lo attacca a un suo pianeta non natale (non Mecatol Rex): +1 resources, +1 influence e ha tutti e 3 i tratti.' },

    // ── Cabal
    'cabal.devour': {
      text: 'Catturi le non-structure units dell’avversario distrutte in combattimento.',
      notes: { 'combat.end': 'Quello che l’avversario perde contro i Cabal non torna nei suoi reinforcements: viene catturato.' },
    },
    'cabal.amalgamation': { text: 'Quando produci una unit, puoi restituire 1 unit catturata di quel tipo per produrla senza pagare resources.' },
    'cabal.riftmeld': { text: 'Quando ricerchi una unit upgrade, puoi restituire 1 unit catturata di quel tipo per ignorarne tutti i prerequisiti.' },
    'cabal.dimensional-tear': { text: 'Il sistema con uno space dock dei Cabal è una gravity rift; le ships dei Cabal non tirano per essa. Fino a 6 fighters in quel sistema non occupano capacity.' },
    'cabal.dimensional-tear-2': { text: 'Upgrade dello space dock: Production 7 e fino a 12 fighters nel suo sistema non occupano capacity.' },
    'cabal.vortex': { text: 'AZIONE: esauriscila e scegli una non-structure unit di un altro giocatore in un sistema adiacente ai tuoi space docks; catturi 1 unit di quel tipo dai suoi reinforcements.' },
    'cabal.flagship': { text: 'Cattura tutte le non-structure units distrutte nel suo sistema, comprese le tue.' },
    'cabal.mech': { text: 'Quando la tua infantry sul suo pianeta viene distrutta, la catturi tu.' },
    'cabal.agent': { text: 'Dopo che un altro giocatore ricarica le commodities, esaurilo: diventano trade goods e catturi 1 unit dai suoi reinforcements con costo pari o inferiore al suo valore di commodities.' },
    'cabal.commander': {
      text: 'Quando produci fighters o infantry, fino a 2 di essi non contano per il tuo limite di Production.',
      unlock: 'Avere units in 3 gravity rifts.',
    },
    'cabal.hero': { text: 'AZIONE: ogni altro giocatore tira 1 dado per ogni ship (non fighter) dentro o adiacente a un sistema con Dimensional Tear; con 1-3 la catturi. Poi si purga.' },
    'cabal.pn': { text: 'Chi lo possiede: dopo aver attivato un sistema, le sue ships non tirano per le gravity rifts in quel movement e ottengono +1 extra uscendone o attraversandole. Torna ai Cabal.' },

    // ── Keleres
    'keleres.tribunii': { text: 'Nella preparazione scegli un hero Keleres di una fazione non in gioco (Mentak, Xxcha o Argent) e prendi l’home system, i command tokens e i segnalini di controllo di quella fazione.' },
    'keleres.council-patronage': { text: 'All’inizio della strategy phase ricarichi le tue commodities e guadagni 1 trade good.' },
    'keleres.laws-order': { text: 'All’inizio del turno di un giocatore qualsiasi, puoi spendere 1 trade good o 1 commodity perché tutte le laws contino come vuote fino alla fine di quel turno.' },
    'keleres.iihq': { text: 'Sei vicino di tutti i giocatori con units o pianeti nel sistema di Mecatol Rex o in sistemi adiacenti. Ottieni la carta pianeta Custodia Vigilia.' },
    'keleres.supply-network': { text: 'Quando risolvi la Production di una unit, puoi risolvere quella di un’altra tua unit in un sistema qualsiasi (una volta per azione).' },
    'keleres.flagship': { text: 'Gli altri giocatori devono spendere 2 di influence per attivare il suo sistema.' },
    'keleres.mech': { text: 'Gli altri giocatori devono spendere 1 di influence per sbarcare sul suo pianeta.' },
    'keleres.agent': { text: 'In qualsiasi momento, esaurilo: un giocatore qualsiasi può spendere commodities come se fossero trade goods.' },
    'keleres.commander': {
      text: 'Dopo aver fatto una component action, puoi fare un’azione in più.',
      unlock: 'Spendere 1 trade good dopo aver giocato una action card con component action.',
    },
    'keleres.hero-argent': {
      name: 'Kuuasi Aun Jalatai (se hai scelto Argent)',
      text: 'All’inizio di un round di space combat in un sistema con un tuo pianeta, metti la tua flagship e fino a 2 cruisers o destroyers dai tuoi reinforcements nel sistema attivo. Poi si purga.',
    },
    'keleres.hero-xxcha': {
      name: 'Odlynn Myrr (se hai scelto Xxcha)',
      text: 'Dopo la rivelazione di un’agenda, puoi esprimere fino a 6 votes in più e predire un esito; per ogni giocatore che si astiene o vota altro, guadagni 1 trade good e 1 command token. Poi si purga.',
    },
    'keleres.hero-mentak': {
      name: 'Harka Leeds (se hai scelto Mentak)',
      text: 'AZIONE: rivela carte dal mazzo delle action cards finché non ne trovi 3 con component action; le tieni e rimescoli le altre. Poi si purga.',
    },
    'keleres.pn': { text: 'Chi lo possiede: dopo la rivelazione di un’agenda, non vota e predice un esito; se indovina, pesca 1 action card e guadagna 2 trade goods. Torna ai Keleres.' },
    'keleres.executive-order': {
      text: "AZIONE: esauriscila e pesca la carta in cima o in fondo al mazzo delle agende. Si vota subito come se fossi lo speaker, e puoi spendere trade goods e resources come se fossero votes.",
    },

    // ── Last Bastion
    'bastion.liberate': { text: 'Quando ottieni il controllo di un pianeta, lo prepari se ha almeno tanta tua infantry quanto il suo valore di resources; altrimenti ci metti 1 infantry.' },
    'bastion.galvanize': { text: 'Quando un effetto ti dice di galvanizzare una unit, le si mette sotto un galvanize token (se non ne aveva). Le units galvanizzate tirano 1 dado extra nei tiri di combattimento e di unit abilities.' },
    'bastion.phoenix-standard': { text: 'Alla fine di un combattimento, puoi galvanizzare 1 tua unit che vi ha partecipato.' },
    'bastion.helios': { text: 'Space dock proprio: Production pari alle resources del pianeta + 2, e il pianeta ha +1 di resources. Fino a 3 fighters nel sistema non contano per la capacity.' },
    'bastion.helios-2': { text: 'Potenziamento dello space dock: Production pari alle resources del pianeta + 4, e il pianeta ha +2 di resources. Fino a 3 fighters nel sistema non contano per la capacity.' },
    'bastion.proxima': { text: "Annulli 1 hit di Bombardment contro le tue ground forces per ogni tua unit galvanizzata presente. All'inizio di un round di ground combat puoi risolvere Bombardment 8 (x3) contro le ground forces avversarie; se lo fai, fai lo stesso tiro contro le tue." },
    'bastion.flagship': { text: 'Aggiunge +1 a ciascuno dei suoi tiri di combattimento per ogni sistema non home con un pianeta che controlli.' },
    'bastion.mech': { text: 'Se viene distrutto mentre è galvanizzato, galvanizzi fino a 3 tue infantry nel suo sistema.' },
    'bastion.agent': { text: "Quando viene distrutta una unit di un giocatore qualsiasi, puoi esaurirla per galvanizzare un'altra unit di quel giocatore in quel sistema." },
    'bastion.commander': {
      text: 'Le tue action cards non possono essere annullate da Sabotage, e i Nekro non possono mettere assimilator tokens sui tuoi componenti.',
      unlock: 'Ci sono 3 units galvanizzate sul tabellone.',
    },
    'bastion.hero': { text: 'Quando una tua unit galvanizzata viene distrutta, puoi purgarla: tiri 1 dado per ogni unit di altri giocatori in quel sistema e distruggi ciascuna il cui dado eguaglia o supera il combat della galvanizzata.' },
    'bastion.pn': { text: 'Chi lo possiede: alla fine di un combattimento, galvanizza 1 sua unit che vi ha partecipato. Poi torna a Last Bastion.' },
    'bastion.breakthrough': { text: 'Quando produci ships, puoi esaurirla per metterle in un sistema con un tuo command token, almeno 1 tua ground force e senza ships di altri giocatori.' },

    // ── Crimson Rebellion
    'crimson.sorrow': { text: "Quando costruisci il tabellone metti The Sorrow (tessera 94) dove andrebbe il tuo home system, con un breach inattivo; The Sorrow non è un home system. Il tuo home system (tessera 118) resta nella tua area di gioco. Inizi con il tuo breakthrough, quindi nella preparazione si tira per The Fracture." },
    'crimson.sundered': { text: 'Puoi usare solo wormholes epsilon. Le units di altri giocatori che si muovono o vengono piazzate nel tuo home system sono distrutte.' },
    'crimson.incursion': { text: 'Quando attivi un sistema con un breach, puoi girarlo. I sistemi con breach attivi sono adiacenti tra loro. Alla fine della status phase, chiunque abbia ships in un sistema con breach attivo può toglierlo.' },
    'crimson.exile': { text: 'Destroyer proprio con Anti-Fighter Barrage 9 (x2). Alla fine di qualsiasi combattimento nel suo sistema o in uno adiacente, puoi mettere 1 breach inattivo in quel sistema.' },
    'crimson.exile-2': { text: 'Potenziamento del destroyer: combat 7, move 2 e Anti-Fighter Barrage 6 (x3). Alla fine di qualsiasi combattimento nel suo sistema o fino a 2 sistemi di distanza, puoi mettere lì 1 breach attivo o inattivo.' },
    'crimson.subatomic': { text: 'Quando una tua ship viene distrutta, puoi produrne (pagandola) una dello stesso tipo in uno space dock del tuo home system. Non funziona finché ci sono ships di un altro giocatore nel tuo home system.' },
    'crimson.flagship': { text: 'Finché è in un sistema con breach attivo, le units degli altri giocatori in sistemi con breach attivi perdono tutte le loro unit abilities.' },
    'crimson.mech': { text: 'DEPLOY: nel passo di sbarco della tua tactical action in un sistema con breach attivo, puoi sbarcare 1 mech anche se non hai units nel sistema.' },
    'crimson.agent': { text: "AZIONE: esauriscila e scegli un giocatore: può scambiare la posizione di 2 sue ships in sistemi qualsiasi, con ciò che trasportano. È uno scambio, non un movimento (non si tira per i gravity rifts)." },
    'crimson.commander': {
      text: 'Alla fine di un combattimento tra giocatori qualsiasi, ottieni 1 commodity o converti 1 commodity in trade good.',
      unlock: 'Mettere un breach in un sistema con una unit di un altro giocatore.',
    },
    'crimson.hero': { text: "Quando produci ships, puoi metterle su questa carta. All'inizio di uno space combat puoi purgarla per mettere tutte quelle ships nel sistema attivo." },
    'crimson.pn': { text: 'Chi lo possiede: AZIONE: mette la carta scoperta e il sever token in un sistema con sue units; i wormholes di quel sistema non hanno effetto sul movimento. Il token e la carta tornano alla fine della status phase.' },
    'crimson.breakthrough': { text: 'Nelle tue tactical actions, ogni tua ship che inizia a muoversi nel tuo home system o in un sistema con breach attivo ha +1 di move. AZIONE: esauriscila per girare un breach qualsiasi o metterne uno attivo in un sistema non home con tue units.' },

    // ── Deepwrought Scholarate
    'deepwrought.research-team': { text: "Quando vengono sbarcate ground forces su un pianeta dove sei (le tue o quelle di un altro), se le tue units non coesistono già, puoi scegliere che coesistano." },
    'deepwrought.oceanbound': { text: "Quando le tue units iniziano a coesistere su un pianeta, ottieni una ocean card e la prepari. Se hai più ocean cards che pianeti dove coesisti, scarti l'eccesso." },
    'deepwrought.hydrothermal': { text: "All'inizio della status phase ottieni 1 trade good per ogni ocean card in gioco." },
    'deepwrought.radical': { text: "All'inizio della status phase puoi sostituire una tua technology (non unit upgrade) con un'altra dello stesso colore con esattamente 1 prerequisito in più." },
    'deepwrought.flagship': { text: 'Può attraversare sistemi con tue units anche se ci sono units di altri giocatori, e ha +1 di move per ciascuno di quei sistemi.' },
    'deepwrought.mech': { text: 'Quando un altro giocatore attiva il suo sistema, se sta coesistendo, puoi spostarlo insieme alla tua infantry di quel pianeta su un tuo pianeta del home system.' },
    'deepwrought.agent': { text: 'Quando un altro giocatore ricerca una technology, puoi esaurirla perché ignori 1 prerequisito; se lo fa, puoi mettere 1 tua infantry a coesistere su un suo pianeta non home.' },
    'deepwrought.commander': {
      text: 'Quando un altro giocatore spende resources per ricercare, può ridurre il costo di 1; se lo fa, ottieni 1 commodity o converti 1 commodity in trade good.',
      unlock: 'Avere una ocean card in gioco.',
    },
    'deepwrought.hero': { text: 'AZIONE: purghi questa carta e una technology tua o del tuo mazzo (non unit upgrade); le carte con quel nome vengono purgate dagli altri giocatori e dai loro mazzi. Ogni giocatore che ha perso una technology che possedeva ne ricerca un’altra.' },
    'deepwrought.pn': { text: 'Chi lo possiede: AZIONE: mette la carta scoperta e ottiene 1 technology dei Deepwrought (non di fazione né unit upgrade), che resta sulla carta. Alla fine della status phase la technology torna al mazzo e la carta ai Deepwrought.' },
    'deepwrought.breakthrough': { text: 'AZIONE: esauriscila; ogni altro giocatore può spendere 3 trade goods e darti 1 promissory note per ricercare una technology (non di fazione né unit upgrade). Anche tu ottieni ogni technology ricercata così.' },

    // ── Firmament / Obsidian
    'firmament.plots': { text: "Puoi segnare secret objectives già segnati da altri se ne soddisfi i requisiti (non conta per il tuo limite né per quello del round). In quel caso non ottieni VP: metti un plot card coperto nella tua area con il control token di quel giocatore." },
    'firmament.puppets': { text: 'Se hai almeno 1 plot card: AZIONE: purghi la scheda di fazione, i leader, le planet cards e il promissory note di The Firmament, e ottieni tutti i componenti di The Obsidian.' },
    'firmament.orchestra': { text: 'The Obsidian non si sceglie nella preparazione: entra quando The Firmament si gira. Quando entra, giri il home system, i componenti a doppia faccia e i tuoi plot cards in gioco, e prepari Cronos Hollow e Tallin Hollow se li controlli. I giocatori con il loro control token su un plot sono i "puppeted" di quel plot.' },
    'firmament.planesplitter': { text: 'Quando la ottieni, The Fracture entra in gioco. Si gira se The Obsidian è in gioco.' },
    'firmament.planesplitter-obs': { text: "All'inizio delle tue strategic actions, puoi spostare un ingress token in un sistema che contiene tue units o è adiacente a loro. Non si può ricercare." },
    'firmament.parasite': { text: "All'inizio della status phase puoi mettere 1 infantry dai tuoi reinforcements su un tuo pianeta del home system. Si gira se The Obsidian è in gioco." },
    'firmament.parasite-obs': { text: "All'inizio del tuo turno distruggi 1 infantry di un altro giocatore in un sistema con tua infantry o adiacente. Non si può ricercare." },
    'firmament.flagship': { text: "Se il sistema attivo ha units di un giocatore con il suo control token su uno dei tuoi plot, ha +1 di move e si ripara alla fine di ogni round di combattimento. Sul lato Obsidian (Heaven's Hollow) tira 3 dadi e non ha questa abilità." },
    'firmament.mech': { text: "Quando vengono sbarcate ground forces sul suo pianeta, puoi scegliere che le tue units coesistano. Sul lato Obsidian (Viper Hollow): se coesisteva quando si è girato, ottieni il controllo del pianeta e le units dell'altro passano a coesistere." },
    'firmament.agent': { text: 'Quando un giocatore muove ships, puoi esaurirla: non si può usare Space Cannon contro quelle ships e, se non trasportano units, possono anche attraversare ships di altri giocatori.' },
    'firmament.agent-obs': { text: 'Quando la ship di un giocatore viene distrutta in un combattimento qualsiasi, puoi esaurirla: il suo avversario distrugge 1 propria ship dello stesso tipo nel sistema attivo.' },
    'firmament.commander': {
      text: 'Per segnare secret objectives, i pianeti nei sistemi con tue ships contano come se li controllassi.',
      unlock: 'Avere un plot card in gioco.',
    },
    'firmament.commander-obs': {
      text: 'Le tue units aggiungono +1 ai loro tiri di combattimento in The Fracture.',
      unlock: 'Avere units in The Fracture.',
    },
    'firmament.hero': { text: 'AZIONE: metti in gioco 1 dei tuoi plot cards con il control token di un altro giocatore; poi puoi mettere il control token di qualsiasi giocatore su uno dei tuoi plot in gioco (senza ripetere il giocatore sullo stesso plot). Poi si purga.' },
    'firmament.hero-obs': { text: 'AZIONE: prepari tutti i tuoi pianeti. Poi si purga.' },
    'firmament.pn': { text: 'Chi lo riceve (se non è il Firmament): il Firmament può mettere un plot card coperto con il suo control token; poi chi l’ha ricevuto ottiene 2 command tokens e 2 trade goods e lo purga.' },
    'firmament.pn-obs': { text: 'Chi lo possiede: alla fine di una sua tactical action, può spendere 1 influence per darlo a un vicino. Alla fine della status phase, se non è l’Obsidian, restituisce 1 token del suo fleet pool ai suoi reinforcements.' },
    'firmament.breakthrough': { text: "Quando la ottieni e all'inizio di ogni status phase, puoi mettere fino a 3 tuoi trade goods su questa carta. Si gira se diventi The Obsidian." },
    'firmament.breakthrough-obs': { text: "Ogni volta che vinci un combattimento contro un giocatore puppeted, metti 1 trade good dalla riserva su questa carta. All'inizio della status phase ottieni quei trade goods più altrettanti dalla riserva." },

    // ── Ral Nel Consortium
    'ralnel.survival-instinct': { text: 'Dopo che un altro giocatore attiva un sistema con tue ships, puoi spostare fino a 2 tue ships nel sistema attivo da sistemi adiacenti senza tuoi command tokens.' },
    'ralnel.miniaturization': { text: 'Le tue structures possono viaggiare su qualsiasi ship senza usare capacity; nello spazio non usano le loro unit abilities. Alla fine delle tue tactical actions puoi sbarcarle su tuoi pianeti del loro sistema.' },
    'ralnel.linkship': { text: 'Destroyer proprio con move 3 e Anti-Fighter Barrage 9 (x2). Può usare lo Space Cannon di una tua structure nel suo spazio (ogni structure una sola volta).' },
    'ralnel.linkship-2': { text: "Potenziamento del destroyer: combat 8, move 4 e Anti-Fighter Barrage 6 (x3). Ogni linkship può usare lo Space Cannon di una tua structure nel suo spazio, anche se un'altra linkship l'ha già usato." },
    'ralnel.nanomachines': { text: 'AZIONE, esaurendola, una tra tre: mettere 1 PDS su un tuo pianeta; riparare tutte le tue units danneggiate; o scartare 1 action card per pescarne 1.' },
    'ralnel.flagship': { text: 'Quando si ritira, puoi distruggere 1 ship senza Sustain Damage nel sistema attivo.' },
    'ralnel.mech': { text: 'Alla fine di un round di combattimento sul suo pianeta, puoi portare fino a 2 tue ground forces da pianeti di sistemi adiacenti.' },
    'ralnel.agent': { text: 'AZIONE: esauriscila per pescare 2 action cards e darne 1 a un altro giocatore.' },
    'ralnel.commander': {
      text: 'Quando dichiari una ritirata, ritiri subito fino a 2 ships in un sistema adiacente senza ships di altri giocatori e ci metti un command token dai tuoi reinforcements.',
      unlock: "Essere l'ultimo a passare nella action phase.",
    },
    'ralnel.hero': { text: "Dopo che passa l'ultimo giocatore, puoi smettere di essere passato: ottieni 2 command tokens, peschi 1 action card e si purga." },
    'ralnel.pn': { text: 'Chi lo possiede: dopo aver attivato un sistema, può spostare le sue structures da sistemi adiacenti senza suoi command tokens su suoi pianeti del sistema attivo. Poi torna ai Ral Nel.' },
    'ralnel.breakthrough': { text: 'Durante la action phase, finché non hai passato, le action cards che gli altri scartano vanno su questa carta. Quando passi, ne tieni 1 e scarti il resto.' },

    // ── Breakthroughs delle fazioni precedenti (Thunder's Edge)
    'arborec.breakthrough': { text: 'AZIONE: esauriscila per togliere un command token da un sistema con tua infantry (torna ai tuoi reinforcements) e mettere 1 infantry in quel sistema.' },
    'letnev.breakthrough': { text: 'Prima di tirare in uno space combat, un tiro di una tua ship ha +X, dove X è il numero di tipi di ship che hai nel combattimento. Muovendo, le tue ships che non sono fighters usano il move più alto tra le ships che partono dal loro stesso sistema.' },
    'saar.breakthrough': { text: 'AZIONE: esauriscila e spendi le resources che vuoi; scegli un pianeta fino a 2 sistemi da un asteroid field con tue ships e tira un dado per resource spesa: ogni 4 o più è un hit a una ground force di quel pianeta.' },
    'muaat.breakthrough': { text: 'Quando la ottieni, metti il planet token Avernus in un sistema non home adiacente a un tuo pianeta, e lo controlli preparato. Quando un tuo war sun esce dal sistema di Avernus o lo attraversa verso un sistema non home, puoi portare Avernus con sé.' },
    'hacan.breakthrough': { text: 'Quando produci 3 o più ships che non sono fighters, metti 1 command token dai tuoi reinforcements nel tuo fleet pool.' },
    'sol.breakthrough': { text: 'Quando produci una ship con capacity, puoi anche produrre ground forces o fighters fino alla sua capacity, senza che contino per il limite di Production.' },
    'creuss.breakthrough': { text: 'Ogni wormhole in un sistema con tue ships ha Production 1, come se fosse una tua unit. Producendo in un sistema con wormholes, il costo totale cala di 1 per ogni wormhole.' },
    'l1z1x.breakthrough': { text: 'Quando ottieni il controllo di un pianeta, ci metti tanta infantry dai tuoi reinforcements quanto la sua influence.' },
    'mentak.breakthrough': { text: 'Se hai la unit upgrade Cruiser II, giri questa carta e la metti sopra: diventa il tuo cruiser potenziato proprio (vedi il retro).' },
    'naalu.breakthrough': { text: "Quando stai per risolvere la secondaria della strategy card di un altro giocatore, puoi dargli un promissory note per risolverla senza spendere command token." },
    'nekro.breakthrough': { text: 'Senza synergy. Quando otterresti una technology di un altro giocatore con un’abilità di fazione, puoi invece mettere il tuo assimilator "Z" sulla sua scheda di fazione: la tua flagship ottiene le abilità di testo della flagship di quella fazione.' },
    'sardakk.breakthrough': { text: 'Dopo aver vinto un combattimento, ottieni 1 command token o ricerchi una unit upgrade.' },
    'jolnar.breakthrough': { text: 'Ricercando con la strategy card Technology, puoi esaurire un pianeta con specialità tecnologica invece di spendere resources; se lo fai, la technology deve essere di quel colore.' },
    'winnu.breakthrough': { text: "Le tue units aggiungono +1 ai tiri di combattimento per ogni Support for the Throne nell'area di gioco dell'avversario. Dopo aver attivato un sistema con un legendary planet, 1 tua ship ha +1 di move in quella tactical action." },
    'xxcha.breakthrough': { text: 'Puoi spendere influence come se fossero resources, e resources come se fossero influence.' },
    'yin.breakthrough': { text: 'Quando la ottieni e ogni volta che segni un public objective, ottieni la alliance ability di una fazione a caso non in gioco.' },
    'yssaril.breakthrough': { text: 'Puoi permettere ad altri giocatori di usare le tue abilità Stall Tactics o Scheming; se lo fai, puoi fare una transaction con quel giocatore che, nella action phase, non conta per il limite di una per giocatore in quel turno.' },
    'argent.breakthrough': { text: "Quando attivi un sistema con solo tue units, puoi mettere command tokens dai tuoi reinforcements in sistemi adiacenti con solo tue units; alla fine dell'azione puoi muovere ships tra il sistema attivo e quei sistemi." },
    'empyrean.breakthrough': { text: "Quando attivi un sistema che contiene o è adiacente a una tua unit o pianeta, puoi mettere o spostare uno dei tuoi void tether tokens su un bordo tra quel sistema e un altro: gli altri giocatori non considerano adiacenti quei due sistemi, salvo tuo permesso." },
    'mahact.breakthrough': { text: 'AZIONE: esauriscila e purga una tua technology per ottenere 1 relic.' },
    'naazrokha.breakthrough': { text: 'Quando hai 4 mechs nello stesso sistema, puoi restituirne 3 ai tuoi reinforcements per girare questa carta e metterla sulla tua carta del mech.' },
    'nomad.breakthrough': { text: "All'inizio del turno di qualsiasi giocatore, puoi esaurire 1 tuo agent per preparare qualsiasi altro agent." },
    'titans.breakthrough': { text: 'Se Coalescence provoca un ground combat e non sbarchi altre units, puoi coesistere invece di combattere. Nella status phase, per ogni giocatore con cui coesisti, entrambi pescate 1 action card extra. Altri giocatori possono lasciarti mettere uno sleeper token su un loro pianeta.' },
    'cabal.breakthrough': { text: 'The Fracture entra in gioco senza tirare, se non c’era già. Quando questa carta entra in gioco, sposti fino a 2 ingress tokens in sistemi con gravity rift. Le tue ships che iniziano a muoversi in The Fracture hanno +1 di move.' },
    'keleres.breakthrough': { text: 'Quando la ottieni, ottieni la planet card di Custodia Vigilia e la sua legendary ability. Sei vicino di tutti i giocatori con units o pianeti nel sistema di Mecatol Rex o adiacenti.' },
  },
};
