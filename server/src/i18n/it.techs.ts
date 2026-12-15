import type { TechsTranslation } from './types.js';

// Versione italiana di technologies.ts. Riassunti nostri, non il testo delle carte.

export const itTechs: TechsTranslation = {
  'neural-motivator': { text: 'Nella status phase peschi 2 action cards invece di 1.' },
  psychoarchaeology: {
    text: 'Puoi usare la specialità tecnologica dei tuoi pianeti senza esaurirli, anche se sono già esauriti. Durante la action phase puoi esaurire i tuoi pianeti con specialità tecnologica per ottenere 1 trade good ciascuno.',
  },
  'dacxive-animators': { text: 'Dopo aver vinto un ground combat, puoi mettere 1 infantry dai tuoi reinforcements su quel pianeta.' },
  'bio-stims': { text: 'Alla fine del tuo turno puoi esaurirla per preparare 1 tuo pianeta con specialità tecnologica o 1 delle tue altre technologies.' },
  'hyper-metabolism': { text: 'Nella status phase ottieni 3 command tokens invece di 2.' },
  x89: {
    text: 'AZIONE: esauriscila e scegli un pianeta in un sistema dove hai ships con Bombardment; tutta la infantry su quel pianeta viene distrutta.',
    variantText: 'I hit prodotti dai tuoi tiri di Bombardment e di ground combat sono raddoppiati. Ogni pianeta contro cui usi Bombardment viene esaurito.',
  },
  'antimass-deflectors': {
    text: 'Le tue ships possono entrare negli asteroid fields e attraversarli. Quando un altro giocatore usa Space Cannon contro le tue units, ogni dado ha -1.',
  },
  'dark-energy-tap': {
    text: 'Dopo una tactical action in un sistema con frontier token, se hai ships lì, lo esplori. Le tue ships possono ritirarsi in sistemi adiacenti senza units di altri giocatori anche se lì non hai nulla.',
  },
  'gravity-drive': { text: 'Dopo aver attivato un sistema, 1 delle tue ships ha +1 di move durante quella tactical action.' },
  'sling-relay': { text: 'AZIONE: esauriscila per produrre 1 ship in qualsiasi sistema con uno dei tuoi space docks.' },
  'fleet-logistics': { text: 'In ciascuno dei tuoi turni della action phase puoi fare 2 azioni invece di 1.' },
  'light-wave-deflector': { text: 'Le tue ships possono attraversare sistemi con ships di altri giocatori.' },
  'sarween-tools': { text: 'Quando usi Production, il costo totale di ciò che produci cala di 1.' },
  'scanlink-drone-network': { text: 'Quando attivi un sistema, puoi esplorare 1 pianeta di quel sistema dove hai units.' },
  'graviton-laser-system': {
    text: 'Prima che le tue units usino Space Cannon puoi esaurirla: i hit che producono vanno a ships che non siano fighters, se possibile.',
  },
  'predictive-intelligence': {
    text: "Alla fine del tuo turno puoi esaurirla per ridistribuire i tuoi command tokens. Nella agenda phase puoi esprimere 3 votes extra; se lo fai e l'esito che hai votato non viene risolto, si esaurisce.",
  },
  'transit-diodes': {
    text: 'All’inizio del tuo turno nella action phase puoi esaurirla: togli fino a 4 tue ground forces dal tabellone e mettile su pianeti che controlli.',
  },
  'integrated-economy': {
    text: 'Dopo aver ottenuto il controllo di un pianeta, puoi produrre lì units il cui costo totale non superi le resources di quel pianeta.',
  },
  'plasma-scoring': { text: 'Quando le tue units usano Bombardment o Space Cannon, una di loro tira 1 dado extra.' },
  'ai-development-algorithm': {
    text: 'Quando ricerchi una unit upgrade puoi esaurirla per ignorare 1 prerequisito. Quando usi Production puoi esaurirla per ridurre il costo totale di tante unità quante unit upgrades possiedi.',
  },
  'magen-defense-grid': {
    text: 'All’inizio di un round di ground combat su un pianeta con tue units dotate di Planetary Shield, puoi esaurirla: il tuo avversario non tira in quel round.',
    variantText:
      "Quando un giocatore qualsiasi attiva un sistema con tue structures, metti 1 infantry dai tuoi reinforcements accanto a ciascuna. All'inizio di un ground combat su un pianeta con tue structures, produci 1 hit e lo assegni a una ground force avversaria.",
  },
  'self-assembly-routines': {
    text: 'Dopo aver usato Production puoi esaurirla per mettere 1 mech su un tuo pianeta di quel sistema. Quando un tuo mech viene distrutto, ottieni 1 trade good.',
  },
  'duranium-armor': {
    text: 'In ogni round di combattimento, dopo aver assegnato i hit, ripari 1 unit danneggiata che non abbia usato Sustain Damage in quel round.',
  },
  'assault-cannon': {
    text: "All'inizio di uno space combat in cui hai 3 o più ships che non sono fighters, il tuo avversario distrugge 1 delle sue ships che non sia un fighter.",
  },
  'carrier-2': { text: 'Carrier potenziato: move 2 e capacity 6.' },
  'cruiser-2': { text: 'Cruiser potenziato: combat 6, move 3 e capacity 1.' },
  'destroyer-2': { text: 'Destroyer potenziato: combat 8 e Anti-Fighter Barrage 6 (x3).' },
  'dreadnought-2': { text: 'Dreadnought potenziato: move 2. Inoltre, la action card Direct Hit non può distruggerlo.' },
  'fighter-2': {
    text: 'Fighter potenziato: combat 8 e move 2; può muoversi senza essere trasportato. I fighters oltre la capacity contano contro il tuo fleet pool.',
  },
  'infantry-2': {
    text: 'Infantry potenziata: combat 7. Quando viene distrutta, tira 1 dado: con 6 o più va su questa carta, e all’inizio del tuo prossimo turno torna su un pianeta del tuo home system.',
  },
  'pds-2': { text: 'PDS potenziato: Space Cannon 5 e può sparare a ships di sistemi adiacenti.' },
  'space-dock-2': {
    text: 'Space dock potenziato: Production pari alle resources del pianeta + 4. Fino a 3 fighters nel sistema non contano per la capacity.',
  },
  'war-sun': {
    text: 'Permette di costruire war suns: combat 3 (x3), move 2, capacity 6, Sustain Damage e Bombardment 3 (x3). Le units degli altri giocatori nel suo sistema perdono Planetary Shield.',
  },
};
