import type { RulesTranslation } from './types.js';

// Versione italiana di rules.ts. Riassunti nostri, non il testo ufficiale.
// I termini di gioco restano in inglese, come sui componenti.

export const itRules: RulesTranslation = {
  chapters: {
    setup: { title: 'Preparazione', intro: 'Prima del primo round si costruisce la galassia e ogni giocatore riceve i componenti della propria fazione.' },
    strategy: { title: 'Strategy phase', intro: 'Ogni round inizia con la scelta delle strategy cards, che fissano l’initiative order e danno una strategic action.' },
    action: { title: 'Action phase', intro: 'In initiative order, ogni giocatore fa un’azione per turno finché tutti hanno passato.' },
    cards: { title: 'Strategy cards', intro: 'Riassunto dell’abilità primaria e secondaria di ogni carta. La secondaria costa 1 token dello strategy pool, salvo diversa indicazione.' },
    tactical: { title: 'Tactical action', intro: 'L’azione principale del gioco: attivare un sistema e risolvere, in ordine, movement, space combat, invasion e Production.' },
    concepts: { title: 'Concetti generali', intro: 'Regole che si consultano in vari momenti della partita.' },
    status: { title: 'Status phase', intro: 'Manutenzione tra un round e l’altro, in questo ordine.' },
    agenda: { title: 'Agenda phase', intro: 'Si gioca dal round successivo alla rimozione del custodians token. Si risolvono due agende.' },
  },
  steps: {
    'setup.board': {
      title: 'Costruire la galassia',
      text: [
        'Mecatol Rex va al centro, con sopra il custodians token. Ogni giocatore mette il proprio home system nella posizione prevista per il numero di giocatori.',
        'Poi, a turno, i giocatori piazzano i sistemi rimanenti in anelli intorno a Mecatol Rex. Due sistemi con wormhole dello stesso tipo non dovrebbero essere adiacenti, e lo stesso vale per due anomalies.',
      ],
    },
    'setup.components': {
      title: 'Componenti di fazione',
      text: [
        'Ogni giocatore prende la propria scheda fazione, le technologies iniziali, le units iniziali, i command tokens (3 nel tactic pool, 3 nel fleet pool e 2 nello strategy pool), i segnalini di controllo, i promissory notes di fazione e, con Prophecy of Kings, i leader (agent, commander e hero).',
        'Inoltre ogni giocatore riceve una copia dei promissory notes generici del proprio colore e pesca secret objectives, tenendone uno.',
      ],
    },
    'strategy.start': {
      title: 'Inizio della fase',
      text: ['Qualsiasi effetto "all’inizio della strategy phase" si risolve prima che lo speaker scelga.'],
    },
    'strategy.pick': {
      title: 'Scegliere le strategy cards',
      text: [
        'A partire dallo speaker e in senso orario, ogni giocatore sceglie una strategy card. Con 3 o 4 giocatori si fa un secondo giro e ognuno finisce con due carte.',
        'Alla fine si mette 1 trade good su ogni carta che nessuno ha scelto; chi la prende in un round futuro prende anche quei trade goods.',
      ],
    },
    'strategy.initiative': {
      title: 'Initiative order',
      text: [
        'Il numero della strategy card definisce l’initiative order: gioca per primo chi ha il numero più basso. Con due carte conta quella col numero minore.',
        'Questo ordine si usa durante l’action phase e la status phase.',
      ],
    },
    'action.turn': {
      title: 'Turni e tipi di azione',
      text: [
        'Nel suo turno il giocatore attivo fa una sola azione: tattica, strategica o di componente. Se non vuole o non può, passa.',
        'Non si può passare finché si ha una strategy card non usata: prima bisogna fare la sua strategic action.',
      ],
    },
    'action.strategic': {
      title: 'Strategic action',
      text: [
        'Il giocatore attivo risolve l’abilità primaria di una delle sue strategy cards e la gira. Poi, in senso orario, gli altri possono risolvere l’abilità secondaria spendendo 1 token del proprio strategy pool (salvo che la carta dica altro).',
      ],
    },
    'action.component': {
      title: 'Component action',
      text: [
        'È un’abilità segnata "AZIONE:" su una action card, una technology, un promissory note, un leader, una relic, una scheda fazione o un altro componente. Usarla consuma il turno.',
      ],
    },
    'action.pass': {
      title: 'Passare',
      text: [
        'Chi passa non fa più azioni in questo round, ma può ancora risolvere abilità secondarie delle strategy cards e giocare effetti che non sono azioni.',
        'Quando tutti hanno passato, l’action phase finisce.',
      ],
    },
    'card.leadership': {
      title: '1 · Leadership',
      text: [
        'Primaria: guadagni 3 command tokens e puoi anche spendere influence per guadagnarne altri (1 token ogni 3 di influence).',
        'Secondaria: spendere influence per guadagnare token (1 ogni 3). Questa secondaria non costa token dello strategy pool.',
      ],
    },
    'card.diplomacy': {
      title: '2 · Diplomacy',
      text: [
        'Primaria: scegli un sistema (non Mecatol Rex) che contenga un tuo pianeta; ogni altro giocatore mette un command token dai propri reinforcements in quel sistema. Poi prepari fino a 2 pianeti esausti.',
        'Secondaria: preparare fino a 2 pianeti esausti.',
      ],
    },
    'card.politics': {
      title: '3 · Politics',
      text: [
        'Primaria: scegli un nuovo speaker, peschi 2 action cards e guardi le prime 2 carte del mazzo delle agende, rimettendo ognuna in cima o in fondo.',
        'Secondaria: pescare 2 action cards.',
      ],
    },
    'card.construction': {
      title: '4 · Construction',
      text: [
        'Primaria: piazzi 1 PDS o 1 space dock su un tuo pianeta, e puoi piazzare 1 PDS in più su un tuo pianeta.',
        'Secondaria: piazzare 1 PDS o 1 space dock su un tuo pianeta; inoltre metti un command token dai tuoi reinforcements in quel sistema.',
      ],
      variant: [
        'Primaria (Thunder\'s Edge): piazzi 1 structure su un tuo pianeta o usi la Production di 1 tuo space dock; poi piazzi 1 structure in più su un tuo pianeta.',
        'Secondaria (Thunder\'s Edge): spendi 1 token dallo strategy pool per piazzare 1 structure su un tuo pianeta. Non si mette più un command token in quel sistema.',
      ],
    },
    'card.trade': {
      title: '5 · Trade',
      text: [
        'Primaria: guadagni 3 trade goods, ricarichi le tue commodities e puoi scegliere giocatori che ricarichino le loro senza pagare la secondaria.',
        'Secondaria: ricaricare le commodities.',
      ],
    },
    'card.warfare': {
      title: '6 · Warfare',
      text: [
        'Primaria: rimuovi 1 dei tuoi command tokens dal tabellone e lo metti in un pool qualsiasi; poi puoi ridistribuire i tuoi token.',
        'Secondaria: risolvere l’abilità Production di 1 space dock nel tuo home system (non serve attivarlo).',
      ],
      variant: [
        'Primaria (Thunder\'s Edge): fai una tactical action in un sistema qualsiasi senza mettere un command token, anche se ne ha già uno tuo; il sistema conta comunque come attivato. Puoi ridistribuire i tuoi command tokens prima e dopo.',
        'Secondaria (Thunder\'s Edge): spendi 1 token dallo strategy pool per usare la Production di tutte le tue units nel tuo home system.',
      ],
    },
    'card.technology': {
      title: '7 · Technology',
      text: [
        'Primaria: ricerchi 1 technology, e puoi spendere 6 resources per ricercarne un’altra.',
        'Secondaria: spendere 4 resources per ricercare 1 technology.',
      ],
    },
    'card.imperial': {
      title: '8 · Imperial',
      text: [
        'Primaria: puoi segnare subito un public objective se ne soddisfi i requisiti. Poi guadagni 1 punto se controlli Mecatol Rex; altrimenti peschi 1 secret objective.',
        'Secondaria: pescare 1 secret objective.',
      ],
    },
    'tactical.activation': {
      title: '1 · Activation',
      text: [
        'Metti un token del tuo tactic pool in un sistema che non abbia già un tuo token. Quello è il sistema attivo.',
        'Non puoi attivare un sistema che ha già il tuo token, nemmeno per produrre.',
      ],
    },
    'tactical.movement': {
      title: '2 · Movement',
      text: [
        'Puoi muovere nel sistema attivo qualsiasi numero di ships che si trovino in sistemi senza il tuo command token, purché il loro valore di movement basti per arrivarci.',
        'Una ship non può attraversare sistemi con ships nemiche (può però terminarci il movement). Le ships con capacity possono trasportare fighters e ground forces; le ground forces possono salire nel sistema attivo, in quello di partenza o in sistemi senza il tuo token attraversati dalla ship.',
      ],
    },
    'tactical.space-cannon-offense': {
      title: '2b · Space Cannon Offense',
      text: [
        'Dopo il movement, i giocatori con units dotate di Space Cannon (come i PDS) nel sistema attivo, o in sistemi adiacenti se hanno la portata, possono sparare contro le ships dell’altro giocatore nel sistema attivo.',
      ],
    },
    'space-combat.start': {
      title: '3 · Space combat: inizio',
      text: [
        'Se nel sistema attivo ci sono ships di due giocatori, c’è space combat. Gli effetti "all’inizio dello space combat" si risolvono prima del primo round.',
      ],
    },
    'space-combat.afb': {
      title: '3a · Anti-Fighter Barrage',
      text: [
        'Solo nel primo round: le units con Anti-Fighter Barrage tirano contro i fighters nemici. Ogni hit distrugge un fighter; gli hit in eccesso si perdono.',
      ],
    },
    'space-combat.round-start': {
      title: '3b · Inizio di ogni round e annuncio di ritirata',
      text: [
        'Si risolvono gli effetti "all’inizio di un round di combattimento". Poi il difensore, e dopo l’attaccante, possono annunciare una ritirata, che avviene alla fine del round.',
      ],
    },
    'space-combat.rolls': {
      title: '3c · Tirare i dadi',
      text: [
        'Ogni giocatore tira un dado per ogni ship (alcune ne tirano più di uno). Ogni risultato uguale o superiore al valore di combattimento della ship è un hit.',
      ],
    },
    'space-combat.hits': {
      title: '3d · Assegnare gli hit',
      text: [
        'Ogni giocatore assegna gli hit ricevuti alle proprie ships. Una ship con Sustain Damage può annullare un hit girandosi sul lato danneggiato; altrimenti è distrutta.',
      ],
    },
    'space-combat.round-end': {
      title: '3e · Fine del round e ritirata',
      text: [
        'Se qualcuno ha annunciato la ritirata, muove tutte le sue ships in un sistema adiacente che abbia sue units o un suo pianeta (e senza ships nemiche), e ci mette un command token dai propri reinforcements.',
        'Se entrambi i giocatori hanno ancora ships, si gioca un altro round.',
      ],
    },
    'combat.end': {
      title: 'Fine di un combattimento (spaziale o terrestre)',
      text: [
        'Il combattimento finisce quando uno o entrambi i giocatori non hanno più units partecipanti. Vince chi conserva units; se nessuno, non c’è vincitore.',
        'Le units distrutte tornano ai reinforcements del proprietario.',
      ],
    },
    'invasion.bombardment': {
      title: '4a · Bombardment',
      text: [
        'Le units con Bombardment nel sistema attivo possono tirare contro un pianeta e distruggere ground forces. Non si possono bombardare pianeti con Planetary Shield (salvo con il War Sun).',
      ],
    },
    'invasion.commit': {
      title: '4b · Sbarcare ground forces',
      text: ['Puoi sbarcare ground forces dalle tue ships nel sistema attivo su uno o più pianeti di quel sistema.'],
    },
    'invasion.space-cannon-defense': {
      title: '4c · Space Cannon Defense',
      text: ['Le units con Space Cannon su un pianeta invaso possono sparare contro le ground forces appena sbarcate.'],
    },
    'ground-combat.start': {
      title: '4d · Ground combat: inizio',
      text: [
        'Se su un pianeta ci sono ground forces di due giocatori, si risolve un ground combat. Gli effetti "all’inizio del ground combat" vengono prima del primo round.',
      ],
    },
    'ground-combat.round-start': {
      title: '4e · Inizio di ogni round terrestre',
      text: ['Si risolvono gli effetti "all’inizio di un round di ground combat", prima di tirare i dadi.'],
    },
    'ground-combat.rolls': {
      title: '4f · Tiri e hit terrestri',
      text: [
        'Come nello spazio: ogni giocatore tira un dado per ogni ground force, conta gli hit e li assegna alle proprie units. Non c’è ritirata.',
      ],
    },
    'ground-combat.round-end': {
      title: '4g · Fine di ogni round terrestre',
      text: ['Si risolvono gli effetti "alla fine di un round di ground combat". Se entrambi hanno ancora forze, un altro round.'],
    },
    'invasion.control': {
      title: '4h · Prendere il controllo del pianeta',
      text: [
        'Se alla fine dell’invasion hai ground forces su un pianeta che non controllavi, ne prendi il controllo: metti il tuo segnalino e lo prendi esausto. Le structures (PDS, space docks) di un altro giocatore rimaste sul pianeta vengono distrutte.',
        'Con Prophecy of Kings, la prima volta che ottieni un pianeta che nessuno controllava, lo esplori.',
      ],
    },
    'tactical.production': {
      title: '5 · Production',
      text: [
        'Puoi usare l’abilità Production di ogni tua unit nel sistema attivo. Il valore di Production indica quante units si possono costruire; bisogna pagarne il costo in resources.',
        'Le ships compaiono nello spazio del sistema attivo e le ground forces sul pianeta dello space dock. Non puoi produrre ships in un sistema con ships nemiche.',
      ],
    },
    'tactical.end': {
      title: 'Fine della tactical action',
      text: ['Si risolvono gli effetti "dopo aver risolto una tactical action".'],
    },
    'concept.adjacency': {
      title: 'Adiacenza e wormholes',
      text: [
        'Due sistemi sono adiacenti se i loro esagoni condividono un lato. Inoltre, tutti i sistemi con wormhole dello stesso tipo (alfa con alfa, beta con beta) sono adiacenti tra loro.',
      ],
    },
    'concept.anomalies': {
      title: 'Anomalies',
      text: [
        'Campo di asteroidi: le ships non possono entrarci né attraversarlo. Supernova: lo stesso, non si può entrare né attraversare.',
        'Nebula: una ship può entrarci solo se è il sistema attivo, e quelle che partono da lì hanno move 1. Il difensore in una nebula aggiunge +1 ai tiri di combattimento.',
        'Gravity rift: le ships che ne escono o lo attraversano ottengono +1 di movement (una sola volta anche attraversandone diversi), ma ciascuna tira un dado e con 1-3 viene rimossa dal tabellone insieme a ciò che trasporta. Si tira anche ritirandosi attraverso uno.',
      ],
    },
    'concept.entropic-scar': {
      title: 'Entropic Scar (Thunder\'s Edge)',
      text: [
        'Nuova anomaly. Nessuna unit ability (Sustain Damage, Production, Planetary Shield, Space Cannon, Bombardment, Deploy, Anti-Fighter Barrage) può essere usata dalle units al suo interno né contro di loro. Le abilità di testo delle carte funzionano.',
        'Un wormhole che verrebbe piazzato in una Entropic Scar viene scartato. All\'inizio della status phase, chi ha ships in una Entropic Scar può spendere 1 token dal proprio strategy pool per ottenere una delle sue technologies di fazione.',
      ],
    },
    'concept.fleet-pool': {
      title: 'Fleet pool e limite di ships',
      text: [
        'Il numero di ships (non fighters) che puoi avere in uno stesso sistema è pari al numero di token nel tuo fleet pool. Se lo superi, scegli e rimuovi l’eccesso.',
      ],
    },
    'concept.capacity': {
      title: 'Capacity',
      text: [
        'Ogni ship con capacity può trasportare quel numero di fighters e ground forces. I fighters e le ground forces nello spazio che superano la capacity di un sistema vengono rimossi.',
      ],
    },
    'concept.transactions': {
      title: 'Transactions e vicini',
      text: [
        'Durante il tuo turno puoi fare una transaction con ogni vicino: scambiare trade goods, commodities, promissory notes e, con Prophecy of Kings, frammenti di relic. Gli accordi verbali non sono vincolanti.',
        'Sono vicini i giocatori con units o pianeti nello stesso sistema o in sistemi adiacenti tra loro. Le commodities ricevute diventano trade goods.',
      ],
    },
    'concept.action-cards': {
      title: 'Action cards e limite di mano',
      text: [
        'Il limite di mano è 7 action cards; se ne hai di più, scarti fino a 7. Si pescano soprattutto nella status phase e con la carta Politics.',
      ],
    },
    'concept.technology': {
      title: 'Ricercare technology',
      text: [
        'Per ricercare una technology ti serve una technology dello stesso colore per ogni simbolo di prerequisito che ha. I pianeti con specialità tecnologica possono servire a ignorare un prerequisito di quel colore.',
        'Le unit upgrades sostituiscono la unit base sulla tua scheda fazione.',
      ],
    },
    'concept.custodians': {
      title: 'Custodians token e Mecatol Rex',
      text: [
        'Per sbarcare ground forces su Mecatol Rex finché c’è il custodians token, devi spendere 6 di influence. Chi rimuove il token guadagna 1 victory point e dal round successivo si gioca l’agenda phase.',
      ],
    },
    'concept.exploration': {
      title: 'Exploration (PoK)',
      text: [
        'Quando ottieni il controllo di un pianeta che nessuno aveva controllato, peschi una carta dal mazzo exploration del suo tipo (culturale, pericoloso o industriale) e la risolvi. I sistemi frontier si esplorano con un token quando una tua ship ci entra.',
        'I frammenti di relic si raccolgono per scambiarli con relics.',
      ],
    },
    'concept.coexist': {
      title: 'Coesistere (Thunder\'s Edge)',
      text: [
        'Alcuni effetti permettono alle tue units di coesistere con quelle di un altro giocatore su un pianeta: non c\'è ground combat e non ne ottieni il controllo. Se lo controllavi già, il controllo passa all\'altro giocatore, esaurito. Le structures che coesistono sono sempre bloccate.',
        'Ciò che aggiungi dopo su quel pianeta coesiste anch\'esso. Le units che coesistono possono essere bombardate e si può iniziare un combattimento contro di loro sbarcando lì. Se le tue units restano sole sul pianeta, ne ottieni il controllo.',
      ],
    },
    'concept.expeditions': {
      title: 'Expedition a Thunder\'s Edge (Thunder\'s Edge)',
      text: [
        'Thunder\'s Edge inizia fuori dal tabellone con il lato expedition diviso in 6 porzioni. Alla fine del tuo turno puoi reclamare una porzione libera pagandone il costo: 5 resources, 5 influence, 3 trade goods, scartare 2 action cards, scartare 1 secret objective non segnato o esaurire 1 pianeta con specialità tecnologica.',
        'Metti un tuo control token su quella porzione; nessun altro può reclamarla. La prima volta che reclami una porzione ottieni il breakthrough della tua fazione. Puoi reclamarne diverse nella partita, sempre diverse. Quando sono reclamate tutte e 6, Thunder\'s Edge entra nel tabellone.',
      ],
    },
    'concept.breakthroughs': {
      title: 'Breakthroughs e synergy (Thunder\'s Edge)',
      text: [
        'Ogni fazione ha un breakthrough: una nuova abilità che si ottiene, quasi sempre, con la expedition. Dà inoltre synergy tra due colori di technology: una technology o specialità di uno di quei colori può contare come dell\'altro per ricercare e per gli obiettivi (come l\'uno o l\'altro, mai entrambi insieme).',
        'Ogni volta che qualcuno ottiene il suo breakthrough, se The Fracture non è in gioco, tira 1 dado: con 1 o 10 entra in gioco.',
      ],
    },
    'concept.fracture': {
      title: 'The Fracture (Thunder\'s Edge)',
      text: [
        'Gruppo di sistemi non collegato al resto della galassia: chi lo mette in gioco lo piazza lungo un bordo del tabellone con le neutral units indicate sulle sue tessere. Si raggiunge solo tramite gli ingress tokens, piazzati in sistemi con specialità tecnologica (secondo i colori di synergy di chi l\'ha portato in gioco) e in Thunder\'s Edge o Mecatol Rex.',
        'Le neutral units combattono sempre con chi condivide il loro spazio e contano come units di "un altro giocatore" per gli effetti; se bisogna decidere qualcosa per loro, decide lo speaker. La prima volta che ottieni un pianeta di The Fracture con icona di relic, peschi una relic.',
      ],
    },
    'concept.leaders': {
      title: 'Leader (PoK)',
      text: [
        'Ogni fazione ha un agent (si esaurisce quando lo usi e si prepara nella status phase), un commander (si sblocca soddisfacendo una condizione e resta sempre attivo) e un hero (si sblocca con 3 obiettivi segnati e si purga quando lo usi).',
      ],
    },
    'concept.capture': {
      title: 'Catturare units (PoK)',
      text: [
        'Una unit catturata si mette sulla scheda fazione di chi la cattura. Non può essere usata; ships e ground forces tornano al proprietario quando chi le ha catturate le libera.',
      ],
    },
    'concept.victory': {
      title: 'Vincere la partita',
      text: [
        'Vince il primo giocatore che arriva a 10 victory points (14 nella variante lunga). Se più giocatori ci arrivano insieme nella status phase, vince chi è prima nell’initiative order.',
      ],
    },
    'status.start': {
      title: 'Inizio della fase',
      text: ['Si risolvono gli effetti "all’inizio della status phase".'],
    },
    'status.entropic-scar': {
      title: 'Entropic Scar (Thunder\'s Edge)',
      text: [
        'Sempre all\'inizio: chi ha ships in una Entropic Scar può spendere 1 token dallo strategy pool per ottenere una delle sue technologies di fazione.',
      ],
    },
    'status.score': {
      title: '1 · Segnare obiettivi',
      text: [
        'In initiative order, ogni giocatore può segnare 1 public objective e 1 secret objective di cui soddisfa i requisiti. Per segnare public objectives devi controllare tutti i pianeti del tuo home system.',
      ],
    },
    'status.reveal': {
      title: '2 · Rivelare un public objective',
      text: ['Lo speaker rivela il public objective successivo.'],
    },
    'status.draw-action-cards': {
      title: '3 · Pescare action cards',
      text: ['Ogni giocatore pesca 1 action card.'],
    },
    'status.remove-tokens': {
      title: '4 · Rimuovere i command tokens',
      text: ['Ogni giocatore rimuove i propri command tokens dal tabellone e li rimette nei reinforcements.'],
    },
    'status.gain-tokens': {
      title: '5 · Guadagnare e ridistribuire token',
      text: ['Ogni giocatore guadagna 2 command tokens e può ridistribuire tutti i suoi token tra tactic pool, fleet pool e strategy pool.'],
    },
    'status.ready': {
      title: '6-8 · Preparare, riparare e restituire le carte',
      text: [
        'Si preparano le carte esauste (pianeti, technologies, agents), si riparano le units danneggiate e le strategy cards tornano nell’area comune.',
      ],
    },
    'status.end': {
      title: 'Fine della fase',
      text: [
        'Si risolvono gli effetti "alla fine della status phase". Se il custodians token non è più su Mecatol Rex, segue l’agenda phase; altrimenti inizia un nuovo round.',
      ],
    },
    'agenda.reveal': {
      title: '1 · Rivelare l’agenda',
      text: ['Lo speaker rivela la prima carta del mazzo delle agende e la legge ad alta voce, con i possibili esiti.'],
    },
    'agenda.vote': {
      title: '2 · Votare',
      text: [
        'A partire dal giocatore alla sinistra dello speaker e finendo con lo speaker, ognuno vota un esito esaurendo pianeti: ogni pianeta dà votes pari alla sua influence. Ci si può anche astenere.',
      ],
    },
    'agenda.resolve': {
      title: '3 · Risolvere l’esito',
      text: [
        'Vince l’esito con più votes; in caso di parità decide lo speaker. Le laws restano in gioco; le directives si risolvono e si scartano.',
        'Dopo le due agende, si preparano tutti i pianeti.',
      ],
    },
  },
};
