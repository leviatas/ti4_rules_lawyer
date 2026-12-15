import type { RulesTranslation } from './types.js';

// English version of rules.ts. Our own summaries, not the official rules text.

export const enRules: RulesTranslation = {
  chapters: {
    setup: { title: 'Setup', intro: 'Before the first round the galaxy is built and every player gets their faction components.' },
    strategy: { title: 'Strategy phase', intro: 'Every round starts by picking strategy cards, which set the initiative order and grant a strategic action.' },
    action: { title: 'Action phase', intro: 'In initiative order, each player takes one action per turn until everyone has passed.' },
    cards: { title: 'Strategy cards', intro: 'Summary of the primary and secondary ability of each card. The secondary costs 1 token from the strategy pool unless stated otherwise.' },
    tactical: { title: 'Tactical action', intro: 'The core action of the game: activate a system and resolve, in order, movement, space combat, invasion and Production.' },
    concepts: { title: 'General concepts', intro: 'Rules you look up at several points during the game.' },
    status: { title: 'Status phase', intro: 'Upkeep between rounds, in this order.' },
    agenda: { title: 'Agenda phase', intro: 'Played from the round after the custodians token is removed. Two agendas are resolved.' },
  },
  steps: {
    'setup.board': {
      title: 'Build the galaxy',
      text: [
        'Mecatol Rex goes in the center with the custodians token on top. Each player places their home system in the spot that matches the player count.',
        'Then, taking turns, players place the remaining systems in rings around Mecatol Rex. Two systems with the same type of wormhole should not end up adjacent, and the same goes for two anomalies.',
      ],
    },
    'setup.components': {
      title: 'Faction components',
      text: [
        'Each player takes their faction sheet, starting technologies, starting units, command tokens (3 in the tactic pool, 3 in the fleet pool and 2 in the strategy pool), control markers, faction promissory notes and, with Prophecy of Kings, leaders (agent, commander and hero).',
        'Each player also gets a set of the generic promissory notes in their color and draws secret objectives, keeping one.',
      ],
    },
    'strategy.start': {
      title: 'Start of the phase',
      text: ['Any "at the start of the strategy phase" effect is resolved before the speaker picks.'],
    },
    'strategy.pick': {
      title: 'Pick strategy cards',
      text: [
        'Starting with the speaker and going clockwise, each player picks a strategy card. With 3 or 4 players there is a second pass and everyone ends up with two cards.',
        'Afterwards, 1 trade good is placed on each card nobody picked; whoever takes it in a later round also takes those trade goods.',
      ],
    },
    'strategy.initiative': {
      title: 'Initiative order',
      text: [
        'The strategy card number sets the initiative order: the lowest number goes first. With two cards, the lower number counts.',
        'That order is used during the action phase and the status phase.',
      ],
    },
    'action.turn': {
      title: 'Turns and action types',
      text: [
        'On their turn, the active player takes exactly one action: tactical, strategic or component. If they will not or cannot, they pass.',
        'You cannot pass while holding an unused strategy card: you have to take its strategic action first.',
      ],
    },
    'action.strategic': {
      title: 'Strategic action',
      text: [
        'The active player resolves the primary ability of one of their strategy cards and flips it. Then, clockwise, the others may resolve the secondary ability by spending 1 token from their strategy pool (unless the card says otherwise).',
      ],
    },
    'action.component': {
      title: 'Component action',
      text: [
        'An ability marked "ACTION:" found on an action card, technology, promissory note, leader, relic, faction sheet or another component. Using it takes up your turn.',
      ],
    },
    'action.pass': {
      title: 'Passing',
      text: [
        'A player who passes takes no more actions this round, but can still resolve strategy card secondaries and play effects that are not actions.',
        'Once everyone has passed, the action phase ends.',
      ],
    },
    'card.leadership': {
      title: '1 · Leadership',
      text: [
        'Primary: gain 3 command tokens, and you may also spend influence to gain more (1 token per 3 influence).',
        'Secondary: spend influence to gain tokens (1 per 3). This secondary does not cost a strategy pool token.',
      ],
    },
    'card.diplomacy': {
      title: '2 · Diplomacy',
      text: [
        'Primary: choose a system (other than Mecatol Rex) containing a planet you control; every other player places a command token from their reinforcements in that system. Then ready up to 2 exhausted planets.',
        'Secondary: ready up to 2 exhausted planets.',
      ],
    },
    'card.politics': {
      title: '3 · Politics',
      text: [
        'Primary: choose a new speaker, draw 2 action cards and look at the top 2 cards of the agenda deck, putting each one back on the top or the bottom.',
        'Secondary: draw 2 action cards.',
      ],
    },
    'card.construction': {
      title: '4 · Construction',
      text: [
        'Primary: place 1 PDS or 1 space dock on a planet you control, and you may place 1 more PDS on a planet you control.',
        'Secondary: place 1 PDS or 1 space dock on a planet you control; you also place a command token from your reinforcements in that system.',
      ],
      variant: [
        'Primary (Thunder\'s Edge): place 1 structure on a planet you control or use the Production of 1 of your space docks; then place 1 more structure on a planet you control.',
        'Secondary (Thunder\'s Edge): spend 1 token from your strategy pool to place 1 structure on a planet you control. You no longer place a command token in that system.',
      ],
    },
    'card.trade': {
      title: '5 · Trade',
      text: [
        'Primary: gain 3 trade goods, replenish your commodities and choose any players who also replenish theirs without paying for the secondary.',
        'Secondary: replenish commodities.',
      ],
    },
    'card.warfare': {
      title: '6 · Warfare',
      text: [
        'Primary: remove 1 of your command tokens from the board and put it in any pool; then you may redistribute your tokens.',
        'Secondary: resolve the Production ability of 1 space dock in your home system (no activation needed).',
      ],
      variant: [
        'Primary (Thunder\'s Edge): take a tactical action in any system without placing a command token, even if it already has one of yours; the system still counts as activated. You may redistribute your command tokens before and after.',
        'Secondary (Thunder\'s Edge): spend 1 token from your strategy pool to use the Production of all your units in your home system.',
      ],
    },
    'card.technology': {
      title: '7 · Technology',
      text: [
        'Primary: research 1 technology, and you may spend 6 resources to research another one.',
        'Secondary: spend 4 resources to research 1 technology.',
      ],
    },
    'card.imperial': {
      title: '8 · Imperial',
      text: [
        'Primary: you may immediately score a public objective if you meet its requirements. Then gain 1 point if you control Mecatol Rex; otherwise draw 1 secret objective.',
        'Secondary: draw 1 secret objective.',
      ],
    },
    'tactical.activation': {
      title: '1 · Activation',
      text: [
        'Place a token from your tactic pool in a system that does not already have one of your tokens. That is the active system.',
        'You cannot activate a system that already has your token, not even to produce.',
      ],
    },
    'tactical.movement': {
      title: '2 · Movement',
      text: [
        'You may move any number of ships into the active system from systems without your command token, as long as their move value is enough to get there.',
        'A ship cannot pass through systems with enemy ships (it can end its movement there). Ships with capacity can carry fighters and ground forces; ground forces can board in the active system, the starting system or systems without your token that the ship passes through.',
      ],
    },
    'tactical.space-cannon-offense': {
      title: '2b · Space Cannon Offense',
      text: [
        'After movement, players with Space Cannon units (such as PDS) in the active system, or in adjacent systems if they have the range, may fire at the other player’s ships in the active system.',
      ],
    },
    'space-combat.start': {
      title: '3 · Space combat: start',
      text: [
        'If the active system has ships of two players, there is a space combat. "At the start of space combat" effects are resolved before the first round.',
      ],
    },
    'space-combat.afb': {
      title: '3a · Anti-Fighter Barrage',
      text: [
        'First round only: units with Anti-Fighter Barrage roll against enemy fighters. Each hit destroys one fighter; extra hits are lost.',
      ],
    },
    'space-combat.round-start': {
      title: '3b · Start of each round and retreat announcement',
      text: [
        '"At the start of a combat round" effects are resolved. Then the defender, and after them the attacker, may announce a retreat, which happens at the end of the round.',
      ],
    },
    'space-combat.rolls': {
      title: '3c · Roll dice',
      text: [
        'Each player rolls one die per ship (some roll more than one). Every result equal to or higher than the ship’s combat value is a hit.',
      ],
    },
    'space-combat.hits': {
      title: '3d · Assign hits',
      text: [
        'Each player assigns the hits they took to their own ships. A ship with Sustain Damage can cancel a hit by flipping to its damaged side; otherwise it is destroyed.',
      ],
    },
    'space-combat.round-end': {
      title: '3e · End of the round and retreat',
      text: [
        'If someone announced a retreat, they move all their ships to an adjacent system that has their units or a planet they control (and no enemy ships), and place a command token from their reinforcements there.',
        'If both players still have ships, another round is played.',
      ],
    },
    'combat.end': {
      title: 'End of a combat (space or ground)',
      text: [
        'Combat ends when one or both players have no participating units left. Whoever still has units wins; if nobody does, there is no winner.',
        'Destroyed units go back to their owner’s reinforcements.',
      ],
    },
    'invasion.bombardment': {
      title: '4a · Bombardment',
      text: [
        'Units with Bombardment in the active system may roll against a planet and destroy ground forces. Planets with Planetary Shield cannot be bombarded (except by a War Sun).',
      ],
    },
    'invasion.commit': {
      title: '4b · Commit ground forces',
      text: ['You may land ground forces from your ships in the active system on one or more planets in that system.'],
    },
    'invasion.space-cannon-defense': {
      title: '4c · Space Cannon Defense',
      text: ['Units with Space Cannon on an invaded planet may fire at the ground forces that just landed there.'],
    },
    'ground-combat.start': {
      title: '4d · Ground combat: start',
      text: [
        'If a planet has ground forces of two players, a ground combat is resolved. "At the start of ground combat" effects come before the first round.',
      ],
    },
    'ground-combat.round-start': {
      title: '4e · Start of each ground round',
      text: ['"At the start of a ground combat round" effects are resolved before rolling dice.'],
    },
    'ground-combat.rolls': {
      title: '4f · Ground rolls and hits',
      text: [
        'Same as in space: each player rolls one die per ground force, counts hits and assigns them to their own units. There is no retreat.',
      ],
    },
    'ground-combat.round-end': {
      title: '4g · End of each ground round',
      text: ['"At the end of a ground combat round" effects are resolved. If both sides still have forces, another round.'],
    },
    'invasion.control': {
      title: '4h · Take control of the planet',
      text: [
        'If at the end of the invasion you have ground forces on a planet you did not control, you gain control of it: place your marker and take it exhausted. Another player’s structures (PDS, space docks) left on the planet are destroyed.',
        'With Prophecy of Kings, the first time you gain a planet nobody controlled, you explore it.',
      ],
    },
    'tactical.production': {
      title: '5 · Production',
      text: [
        'You may use the Production ability of each of your units in the active system. The Production value is how many units can be built; you pay their cost in resources.',
        'Ships appear in the space area of the active system and ground forces on the space dock’s planet. You cannot produce ships in a system with enemy ships.',
      ],
    },
    'tactical.end': {
      title: 'End of the tactical action',
      text: ['"After you resolve a tactical action" effects are resolved.'],
    },
    'concept.adjacency': {
      title: 'Adjacency and wormholes',
      text: [
        'Two systems are adjacent if their hexes share a side. Also, all systems with the same type of wormhole (alpha with alpha, beta with beta) are adjacent to each other.',
      ],
    },
    'concept.anomalies': {
      title: 'Anomalies',
      text: [
        'Asteroid field: ships cannot enter or move through it. Supernova: same, no entering or moving through.',
        'Nebula: a ship can only enter if it is the active system, and ships starting there have move 1. The defender in a nebula gets +1 on combat rolls.',
        'Gravity rift: ships leaving or passing through one get +1 movement (only once, even through several), but each rolls a die and on 1-3 is removed from the board along with what it transports. You also roll when retreating through one.',
      ],
    },
    'concept.entropic-scar': {
      title: 'Entropic Scar (Thunder\'s Edge)',
      text: [
        'A new anomaly. No unit ability (Sustain Damage, Production, Planetary Shield, Space Cannon, Bombardment, Deploy, Anti-Fighter Barrage) can be used by units inside it or against them. Text abilities on cards still work.',
        'A wormhole that would be placed in an Entropic Scar is discarded. At the start of the status phase, whoever has ships in an Entropic Scar may spend 1 token from their strategy pool to gain one of their faction technologies.',
      ],
    },
    'concept.fleet-pool': {
      title: 'Fleet pool and ship limit',
      text: [
        'The number of non-fighter ships you can have in a single system equals the number of tokens in your fleet pool. If you go over, choose and remove the excess.',
      ],
    },
    'concept.capacity': {
      title: 'Capacity',
      text: [
        'Each ship with capacity can carry that many fighters and ground forces. Fighters and ground forces in space beyond a system’s capacity are removed.',
      ],
    },
    'concept.transactions': {
      title: 'Transactions and neighbors',
      text: [
        'During your turn you can make one transaction with each neighbor: trade goods, commodities, promissory notes and, with Prophecy of Kings, relic fragments. Verbal agreements are not binding.',
        'Neighbors are players with units or planets in the same system or in systems adjacent to each other. Commodities you receive turn into trade goods.',
      ],
    },
    'concept.action-cards': {
      title: 'Action cards and hand limit',
      text: [
        'The hand limit is 7 action cards; if you have more, discard down to 7. They are drawn mainly in the status phase and with the Politics card.',
      ],
    },
    'concept.technology': {
      title: 'Researching technology',
      text: [
        'To research a technology you need one technology of the same color for each prerequisite symbol it has. Planets with a technology specialty can be used to ignore one prerequisite of that color.',
        'Unit upgrades replace the base unit on your faction sheet.',
      ],
    },
    'concept.custodians': {
      title: 'Custodians token and Mecatol Rex',
      text: [
        'To land ground forces on Mecatol Rex while the custodians token is there, you have to spend 6 influence. Whoever removes the token gains 1 victory point, and from the next round on the agenda phase is played.',
      ],
    },
    'concept.exploration': {
      title: 'Exploration (PoK)',
      text: [
        'When you gain control of a planet nobody had controlled, draw a card from the exploration deck of its type (cultural, hazardous or industrial) and resolve it. Frontier systems are explored with a token when one of your ships enters them.',
        'Relic fragments are collected to trade them in for relics.',
      ],
    },
    'concept.coexist': {
      title: 'Coexisting (Thunder\'s Edge)',
      text: [
        'Some effects let your units coexist with another player\'s units on a planet: there is no ground combat and you don\'t gain control. If you already controlled it, control passes to the other player, exhausted. Coexisting structures are always blockaded.',
        'Anything you add to that planet later also coexists. Coexisting units can be bombarded, and combat can be started against them by committing there. If your units end up alone on the planet, you gain control of it.',
      ],
    },
    'concept.expeditions': {
      title: 'Thunder\'s Edge expedition (Thunder\'s Edge)',
      text: [
        'Thunder\'s Edge starts off the board with its expedition side, split into 6 slices. At the end of your turn you may claim a free slice by paying its cost: 5 resources, 5 influence, 3 trade goods, discard 2 action cards, discard 1 unscored secret objective or exhaust 1 planet with a technology specialty.',
        'You put one of your control tokens on that slice; nobody else can claim it. The first time you claim a slice you gain your faction\'s breakthrough. You can claim several during the game, always different ones. Once all 6 are claimed, Thunder\'s Edge enters the board.',
      ],
    },
    'concept.breakthroughs': {
      title: 'Breakthroughs and synergy (Thunder\'s Edge)',
      text: [
        'Each faction has a breakthrough: a new ability gained, almost always, through the expedition. It also grants synergy between two technology colors: a technology or specialty of one of those colors can count as the other for researching and for objectives (as one or the other, never both at once).',
        'Each time someone gains their breakthrough, if The Fracture isn\'t in play, they roll 1 die: on 1 or 10 it comes into play.',
      ],
    },
    'concept.fracture': {
      title: 'The Fracture (Thunder\'s Edge)',
      text: [
        'A group of systems not connected to the rest of the galaxy: whoever brings it into play places it along an edge of the board with the neutral units shown on its tiles. It is only reached through ingress tokens, placed in systems with a technology specialty (matching the synergy colors of whoever brought it in) and in Thunder\'s Edge or Mecatol Rex.',
        'Neutral units always fight whoever shares their space and count as "another player\'s" units for effects; if a decision must be made for them, the speaker makes it. The first time you gain a Fracture planet with a relic icon, you draw a relic.',
      ],
    },
    'concept.leaders': {
      title: 'Leaders (PoK)',
      text: [
        'Each faction has an agent (exhausted when used, readied in the status phase), a commander (unlocked by meeting a condition, then always active) and a hero (unlocked with 3 scored objectives and purged when used).',
      ],
    },
    'concept.capture': {
      title: 'Capturing units (PoK)',
      text: [
        'A captured unit is placed on the capturing player’s faction sheet. It cannot be used; ships and ground forces return to their owner when the captor releases them.',
      ],
    },
    'concept.victory': {
      title: 'Winning the game',
      text: [
        'The first player to reach 10 victory points wins (14 in the long variant). If several reach it at the same time in the status phase, the one earliest in initiative order wins.',
      ],
    },
    'status.start': {
      title: 'Start of the phase',
      text: ['"At the start of the status phase" effects are resolved.'],
    },
    'status.entropic-scar': {
      title: 'Entropic Scar (Thunder\'s Edge)',
      text: [
        'Also at the start: whoever has ships in an Entropic Scar may spend 1 token from their strategy pool to gain one of their faction technologies.',
      ],
    },
    'status.score': {
      title: '1 · Score objectives',
      text: [
        'In initiative order, each player may score 1 public objective and 1 secret objective whose requirements they meet. To score public objectives you have to control every planet in your home system.',
      ],
    },
    'status.reveal': {
      title: '2 · Reveal public objective',
      text: ['The speaker reveals the next public objective.'],
    },
    'status.draw-action-cards': {
      title: '3 · Draw action cards',
      text: ['Each player draws 1 action card.'],
    },
    'status.remove-tokens': {
      title: '4 · Remove command tokens',
      text: ['Each player removes their command tokens from the board and returns them to their reinforcements.'],
    },
    'status.gain-tokens': {
      title: '5 · Gain and redistribute tokens',
      text: ['Each player gains 2 command tokens and may redistribute all their tokens among tactic pool, fleet pool and strategy pool.'],
    },
    'status.ready': {
      title: '6-8 · Ready, repair and return cards',
      text: [
        'Exhausted cards are readied (planets, technologies, agents), damaged units are repaired and strategy cards go back to the common area.',
      ],
    },
    'status.end': {
      title: 'End of the phase',
      text: [
        '"At the end of the status phase" effects are resolved. If the custodians token is no longer on Mecatol Rex, the agenda phase follows; otherwise a new round starts.',
      ],
    },
    'agenda.reveal': {
      title: '1 · Reveal agenda',
      text: ['The speaker reveals the top card of the agenda deck and reads it aloud, with its possible outcomes.'],
    },
    'agenda.vote': {
      title: '2 · Vote',
      text: [
        'Starting with the player to the left of the speaker and ending with the speaker, each player votes for an outcome by exhausting planets: each planet gives votes equal to its influence. Abstaining is allowed.',
      ],
    },
    'agenda.resolve': {
      title: '3 · Resolve the outcome',
      text: [
        'The outcome with the most votes wins; ties are broken by the speaker. Laws stay in play; directives are resolved and discarded.',
        'After both agendas, all planets are readied.',
      ],
    },
  },
};
