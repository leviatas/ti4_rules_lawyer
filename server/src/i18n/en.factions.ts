import type { FactionsTranslation } from './types.js';

// English version of factions.ts. Our own summaries: when in doubt, the
// component text wins.

export const enFactions: FactionsTranslation = {
  heroUnlock: 'Have 3 scored objectives.',
  abilities: {
    // ── Arborec
    'arborec.mitosis': {
      text: 'Your space docks cannot produce infantry. At the start of the status phase, place 1 infantry from your reinforcements on any planet you control.',
      notes: { 'tactical.production': 'Arborec space docks do not produce infantry: it comes from the Production of their own infantry.' },
    },
    'arborec.letani-warrior': { text: 'Arborec infantry has Production 1: a planet with infantry can produce even without a space dock.' },
    'arborec.letani-warrior-2': { text: 'Infantry upgrade: Production 2. When destroyed, roll 1 die: on 6 or more it returns to a planet in your home system at the start of your next turn.' },
    'arborec.bioplasmosis': { text: 'At the end of the status phase you may move any number of infantry between your planets in the same system or in adjacent systems.' },
    'arborec.flagship': { text: 'After you activate the system it is in, you may produce up to 5 units in that system.' },
    'arborec.mech': { text: 'DEPLOY: when you use Mitosis, you may place 1 mech instead of the infantry. It has Production 2 and Planetary Shield.' },
    'arborec.agent': { text: 'ACTION: exhaust it and choose a player’s ship (not a fighter); that player may replace it with one from their reinforcements that costs up to 2 more.' },
    'arborec.commander': {
      text: 'After another player activates a system containing your units that have Production, you may produce 1 unit in that system.',
      unlock: 'Have 12 ground forces on planets you control.',
    },
    'arborec.hero': { text: 'ACTION: produce any number of units in any number of systems that contain your ground forces. Then purge it.' },
    'arborec.pn': { text: 'Holder: after another player moves ships into a system with your units, place 1 command token from that player’s reinforcements in any non-home system. Returns to the Arborec.' },

    // ── Letnev
    'letnev.munitions': { text: 'At the start of each space combat round, you may spend 2 trade goods to reroll any number of your dice during that round.' },
    'letnev.armada': {
      text: 'Your limit of non-fighter ships per system is the number of tokens in your fleet pool plus 2.',
      notes: { 'concept.fleet-pool': 'For Letnev the limit is fleet pool + 2.' },
    },
    'letnev.l4': { text: 'During an invasion, nobody can use Space Cannon against your units.' },
    'letnev.shielding': { text: 'When one of your units uses Sustain Damage, it cancels 2 hits instead of 1.' },
    'letnev.flagship': { text: 'Other players’ units in its system lose Planetary Shield. At the start of each space combat round, it is repaired. It has Bombardment 5 (x3).' },
    'letnev.mech': { text: 'DEPLOY: at the start of a ground combat round, you may spend 2 resources to replace 1 of your infantry in that combat with 1 mech.' },
    'letnev.agent': { text: 'At the start of a space combat round, exhaust it: one ship in the active system rolls 1 extra die that round.' },
    'letnev.commander': {
      text: 'After one of your units uses Sustain Damage, gain 1 trade good.',
      unlock: 'Have 5 non-fighter ships in a single system.',
    },
    'letnev.hero': { text: 'ACTION: during this round, the number of non-fighter ships you can have per system is not limited by laws or by your fleet pool. Purge it at the end of the round.' },
    'letnev.pn': { text: 'Holder: after you and your opponent roll dice in space combat, you may make your opponent reroll all their dice and reroll any of yours. Returns to Letnev.' },

    // ── Saar
    'saar.scavenge': { text: 'After you gain control of a planet, gain 1 trade good.' },
    'saar.nomadic': {
      text: 'You can score objectives even if you do not control the planets in your home system.',
      notes: { 'status.score': 'Saar can score public objectives without controlling their home system.' },
    },
    'saar.floating-factory': { text: 'Their space docks sit in space, not on a planet, and move and retreat like ships (move 1, capacity 4, Production 5). If blockaded, they are destroyed.' },
    'saar.chaos-mapping': { text: 'Other players cannot activate asteroid fields containing your ships. At the start of your turn in the action phase, you may produce 1 unit in a system with one of your units that has Production.' },
    'saar.floating-factory-2': { text: 'Space dock upgrade: move 2, capacity 5, Production 7.' },
    'saar.flagship': { text: 'It has Anti-Fighter Barrage 6 (x4).' },
    'saar.mech': { text: 'DEPLOY: after you gain control of a planet, you may spend 1 trade good to place 1 mech on it.' },
    'saar.agent': { text: 'When a player activates a system, exhaust it: one of that player’s ships gets the movement of the fastest ship on the board.' },
    'saar.commander': {
      text: 'When you produce fighters or infantry, you may place them at any of your space docks that are not blockaded.',
      unlock: 'Have 3 space docks on the board.',
    },
    'saar.hero': { text: 'ACTION: choose a system adjacent to one of your space docks and destroy all other players’ infantry and fighters there. Then purge it.' },
    'saar.pn': { text: 'Holder: after committing units to a planet, remove Saar’s ground forces from that planet and place them on another Saar planet. Returns to Saar.' },

    // ── Muaat
    'muaat.star-forge': { text: 'ACTION: spend 1 token from your strategy pool to place 2 fighters or 1 destroyer from your reinforcements in a system with at least 1 of your War Suns.' },
    'muaat.gashlai': {
      text: 'Your ships can move through supernovas.',
      notes: { 'concept.anomalies': 'Muaat ships can move through supernovas.' },
    },
    'muaat.war-sun-2': { text: 'War Sun upgrade: cost 10, move 3, combat 3 (x3), Bombardment 3 (x3). Other players’ units in its system lose Planetary Shield.' },
    'muaat.magmus-reactor': { text: 'Your ships can enter supernovas. Each supernova containing your units has Production 5.' },
    'muaat.flagship': { text: 'ACTION: spend 1 token from your strategy pool to place 1 cruiser in its system.' },
    'muaat.mech': { text: 'When you use Star Forge in its system or an adjacent one, you may also place 1 infantry from your reinforcements with this mech.' },
    'muaat.agent': { text: 'ACTION: exhaust it and choose a player; they may produce up to 2 units costing 4 or less in a system with their War Sun or flagship.' },
    'muaat.commander': {
      text: 'After you spend a token from your strategy pool, gain 1 trade good.',
      unlock: 'Produce a War Sun.',
    },
    'muaat.hero': { text: 'After you move a War Sun into a non-home system (other than Mecatol Rex), you may destroy all other players’ units there and replace the system with the Muaat supernova. Then purge it.' },
    'muaat.pn': { text: 'Holder, ACTION: remove 1 token from Muaat’s fleet pool and gain the War Sun upgrade. Returns to Muaat.' },

    // ── Hacan
    'hacan.masters-of-trade': { text: 'You do not have to spend a command token to resolve the secondary of the Trade card.' },
    'hacan.guild-ships': { text: 'You can make transactions with players who are not your neighbors.' },
    'hacan.arbiters': { text: 'Action cards can also be exchanged in your transactions.' },
    'hacan.datahub': { text: 'At the end of the strategy phase, you may spend 1 strategy pool token and give 3 trade goods to another player to swap one of your strategy cards for one of theirs.' },
    'hacan.biomes': { text: 'ACTION: exhaust it and spend 1 strategy pool token: gain 4 trade goods and another player of your choice gains 2.' },
    'hacan.flagship': { text: 'After you roll a die in space combat in its system, you may spend 1 trade good to add +1 to it.' },
    'hacan.mech': { text: 'The card of the planet it is on can be traded in a transaction; if you do, move your units from that planet to another one of yours.' },
    'hacan.agent': { text: 'During the action phase, exhaust it: gain 2 commodities or replenish another player’s commodities.' },
    'hacan.commander': {
      text: 'When you vote, you may spend trade goods: each one gives you 2 extra votes.',
      unlock: 'Have 10 trade goods.',
    },
    'hacan.hero': { text: 'When your units use Production, you may make the cost of each unit 0 for that Production. Then purge it.' },
    'hacan.pn': { text: 'Holder, ACTION: place it face up and make transactions with players who are not neighbors. Returns to Hacan if the holder activates a system with Hacan units.' },

    // ── Sol
    'sol.orbital-drop': { text: 'ACTION: spend 1 token from your strategy pool to place 2 infantry from your reinforcements on 1 planet you control.' },
    'sol.versatile': {
      text: 'When you gain command tokens in the status phase, gain 1 extra.',
      notes: { 'status.gain-tokens': 'Sol gains 3 tokens instead of 2.' },
    },
    'sol.carrier-2': { text: 'Carrier upgrade: cost 3, move 2, capacity 8 and Sustain Damage.' },
    'sol.spec-ops-2': { text: 'Infantry upgrade: combat 6. When destroyed, roll 1 die: on 5 or more it returns to your home system at the start of your next turn.' },
    'sol.flagship': { text: 'At the end of the status phase, place 1 infantry from your reinforcements in the space area of its system.' },
    'sol.mech': { text: 'DEPLOY: after you use Orbital Drop, you may spend 3 resources to place 1 mech on that planet.' },
    'sol.agent': { text: 'At the start of a ground combat round, exhaust her: one ground force in the active system rolls 1 extra die that round.' },
    'sol.commander': {
      text: 'At the start of a ground combat on a planet you control, you may place 1 infantry from your reinforcements on that planet.',
      unlock: 'Control planets with a combined total of at least 12 resources.',
    },
    'sol.hero': { text: 'ACTION: remove all your command tokens from the board and return them to your reinforcements. Then purge it.' },
    'sol.pn': { text: 'Holder: at the start of Sol’s turn, Sol loses 1 token from their strategy pool and you may place 2 infantry on a planet you control. Returns to Sol.' },

    // ── Creuss
    'creuss.quantum': {
      text: 'For you, all systems with an alpha or beta wormhole are adjacent to each other. No effect can stop you from using this ability.',
      notes: { 'concept.adjacency': 'Creuss treats alpha and beta as the same type of wormhole.' },
    },
    'creuss.slipstream': { text: 'During your tactical actions, +1 movement for each of your ships that starts in your home system or in a system with an alpha or beta wormhole.' },
    'creuss.gate': { text: 'When building the galaxy, place the Creuss Gate (system 17) where your home system would go; it does not count as a home system. Your real home system (51) stays in your play area, connected by the delta wormhole.' },
    'creuss.wormhole-generator': { text: 'ACTION: exhaust it to place or move a Creuss wormhole token into a system with a planet you control or a non-home system without other players’ ships.' },
    'creuss.splicer': { text: 'At the start of a space combat in a system with a wormhole and your ships, produce 1 hit against an opponent’s ship.' },
    'creuss.flagship': { text: 'Its system has a delta wormhole. During movement, it can move before or after your other ships.' },
    'creuss.mech': { text: 'After any player activates a system, you may remove this mech from the board to place or move a Creuss wormhole into that system.' },
    'creuss.agent': { text: 'After a player activates a system with a non-delta wormhole, exhaust it: that system is adjacent to every system with a wormhole during that tactical action.' },
    'creuss.commander': {
      text: 'After you move your ships: for each ship with capacity that passed through a wormhole, you may place 1 fighter with it if you have spare capacity in the active system.',
      unlock: 'Have units in 3 systems with alpha or beta wormholes.',
    },
    'creuss.hero': { text: 'ACTION: swap the position of 2 systems containing wormholes or your units (not the Creuss system or the Wormhole Nexus). Then purge it.' },
    'creuss.pn': { text: 'Holder: at the start of their turn in the action phase, place or move a Creuss wormhole into a system with a planet they control or a non-home system without other players’ ships. Returns to Creuss.' },

    // ── L1Z1X
    'l1z1x.assimilate': {
      text: 'When you gain control of a planet, replace each PDS and space dock on it with a matching unit from your reinforcements.',
      notes: { 'invasion.control': 'Enemy structures are not destroyed: L1Z1X keeps them.' },
    },
    'l1z1x.harrow': { text: 'At the end of each ground combat round, your ships in the active system may use Bombardment against the opponent’s ground forces on that planet.' },
    'l1z1x.super-dread': { text: 'Dreadnought upgrade: combat 4, move 2, capacity 2, Bombardment 4. It cannot be destroyed by "Direct Hit" cards.' },
    'l1z1x.inheritance': { text: 'When researching, you may exhaust it and spend 2 resources to ignore all prerequisites of that technology.' },
    'l1z1x.flagship': { text: 'In space combat, hits from this ship and your dreadnoughts in its system must be assigned to non-fighter ships, if possible.' },
    'l1z1x.mech': { text: 'While not taking part in a ground combat, it can use Bombardment against planets in its system as if it were a ship.' },
    'l1z1x.agent': { text: 'After a player activates a system, exhaust it: that player may replace 1 infantry in the active system with 1 mech from their reinforcements.' },
    'l1z1x.commander': {
      text: 'Planetary Shield does not stop you from using Bombardment.',
      unlock: 'Have 4 dreadnoughts on the board.',
    },
    'l1z1x.hero': { text: 'ACTION: choose a system without other players’ ships and move your flagship and any number of dreadnoughts there from other systems. Then purge it.' },
    'l1z1x.pn': { text: 'Holder: when they gain command tokens in the status phase, they gain 1 extra. Returns to L1Z1X.' },

    // ── Mentak
    'mentak.ambush': { text: 'At the start of a space combat, roll 1 die for each of up to 2 of your cruisers or destroyers in the system. Each result equal to or higher than its combat value is a hit the opponent assigns to their ships.' },
    'mentak.pillage': {
      text: 'After a neighbor gains trade goods or resolves a transaction, if they have 3 or more trade goods, you may take 1 trade good or 1 commodity from them.',
      notes: { 'strategy.pick': 'The trade goods that pile up on unpicked cards can trigger Pillage when taken.' },
    },
    'mentak.mirror': { text: 'When you spend trade goods, each one is worth 2 resources or 2 influence.' },
    'mentak.salvage': { text: 'After you win or lose a space combat, gain 1 trade good; if you won, you may also produce in that system 1 ship of a type that was destroyed in the combat.' },
    'mentak.flagship': { text: 'Other players’ ships in its system cannot use Sustain Damage.' },
    'mentak.mech': { text: 'Other players’ ground forces on its planet cannot use Sustain Damage.' },
    'mentak.agent': { text: 'After you use Pillage against another player, exhaust it: you and that player each draw 1 action card.' },
    'mentak.commander': {
      text: 'After you win a space combat, you may force your opponent to give you 1 promissory note from their hand.',
      unlock: 'Have 4 cruisers on the board.',
    },
    'mentak.hero': { text: 'At the start of a space combat you take part in, you may purge it: for each other player’s ship destroyed in that combat, place a ship of that type from your reinforcements in the active system.' },
    'mentak.pn': { text: 'Holder, ACTION: place it face up and Mentak cannot use Pillage against them. Returns to Mentak if the holder activates a system with Mentak units.' },

    // ── Naalu
    'naalu.telepathic': {
      text: 'At the end of the strategy phase, place the Naalu "0" token on your strategy card: you are first in initiative order.',
      notes: { 'strategy.initiative': 'Naalu goes first unless they gave away their Gift of Prescience promissory note.' },
    },
    'naalu.foresight': {
      text: 'After another player moves ships into a system with your ships, you may place 1 token from your strategy pool in an adjacent system without another player’s ships and move your ships from the active system there.',
      notes: { 'tactical.movement': 'Naalu can slip away before combat: your attack may end up without an opponent.' },
    },
    'naalu.fighter-2': { text: 'Fighter upgrade: combat 7, move 2; they move without being transported. Each fighter beyond your capacity counts as half a ship against the fleet pool.' },
    'naalu.neuroglaive': { text: 'After another player activates a system with your ships, that player removes 1 token from their fleet pool and returns it to their reinforcements.' },
    'naalu.flagship': { text: 'During an invasion in its system, you may commit fighters to planets as if they were ground forces; after combat they return to space.' },
    'naalu.mech': { text: 'Other players cannot use Anti-Fighter Barrage against your units in its system. (Codex version.)' },
    'naalu.agent': { text: 'ACTION: exhaust it and choose a player; they may take a tactical action in a non-home system without placing a command token (the system still counts as activated).' },
    'naalu.commander': {
      text: 'At any time you may look at your neighbors’ promissory notes and at the top and bottom cards of the agenda deck.',
      unlock: 'Have ground forces in the Mecatol Rex system or adjacent systems.',
    },
    'naalu.hero': { text: 'At the end of the status phase, you may force each other player to give you 1 promissory note from their hand. Then purge it.' },
    'naalu.pn': { text: 'Holder: at the end of the strategy phase, place the "0" on their card and go first in initiative; Naalu cannot use Telepathic that round. Returns to Naalu at the end of the status phase.' },

    // ── Nekro
    'nekro.galactic-threat': {
      text: 'You cannot vote. Once per agenda phase, after an agenda is revealed, you may predict the outcome aloud. If you are right, gain 1 technology from a player who voted for the outcome you predicted.',
      notes: { 'agenda.vote': 'Nekro does not vote.' },
    },
    'nekro.singularity': { text: 'Once per combat, after one of your opponent’s units is destroyed, you may gain 1 technology that player has.' },
    'nekro.propagation': {
      text: 'You cannot research technology. Each time you would research one, gain 3 command tokens instead.',
      notes: { 'card.technology': 'For Nekro, each research from the card becomes 3 command tokens.' },
    },
    'nekro.assimilator': { text: 'When you would gain another player’s technology with your faction abilities, you may place the X (or Y) token on one of that player’s faction technologies: your card gains that technology’s text.' },
    'nekro.flagship': { text: 'At the start of a space combat, any number of your ground forces in its system can take part as if they were ships.' },
    'nekro.mech': { text: 'In combat against an opponent with an X or Y token on one of their technologies, +2 to each combat roll of this mech.' },
    'nekro.agent': { text: 'During the action phase, exhaust it and choose a player: they may discard 1 action card or spend 1 command token from their sheet to gain 2 trade goods.' },
    'nekro.commander': {
      text: 'After you gain a technology, you may draw 1 action card.',
      unlock: 'Have 3 technologies (a Valefar Assimilator only counts if its token is placed).',
    },
    'nekro.hero': { text: 'ACTION: choose a planet with a technology specialty in a system with your units; destroy other players’ units there, gain trade goods equal to its resources + influence and 1 technology of that color. Then purge it.' },
    'nekro.pn': { text: 'Holder: at the start of a combat, place it face up and Nekro cannot use Technological Singularity against them. Returns to Nekro if the holder activates a system with Nekro units.' },

    // ── Sardakk
    'sardakk.unrelenting': {
      text: 'Add +1 to the result of each combat roll of your units.',
      notes: { 'space-combat.rolls': 'Sardakk: +1 on each combat die.', 'ground-combat.rolls': 'Sardakk: +1 on each combat die.' },
    },
    'sardakk.exotrireme-2': { text: 'Dreadnought upgrade: combat 5, Bombardment 4 (x2); it cannot be destroyed by "Direct Hit" cards. After a space combat round, you may destroy it to destroy up to 2 ships in the system.' },
    'sardakk.valkyrie-weave': { text: 'After the rolls of a ground combat round, if your opponent scored at least 1 hit, you produce 1 extra hit.' },
    'sardakk.flagship': { text: '+1 to the combat rolls of your other ships in its system.' },
    'sardakk.mech': { text: 'After it uses Sustain Damage in ground combat, it produces 1 hit against the opponent’s ground forces on that planet.' },
    'sardakk.agent': { text: 'At the end of a player’s tactical action, exhaust it: that player places 2 infantry from their reinforcements on a planet they control in the active system.' },
    'sardakk.commander': {
      text: 'During the commit step, you may commit up to 1 ground force from each planet in the active system and from each planet in adjacent systems without your command token.',
      unlock: 'Control 5 planets outside your home system.',
    },
    'sardakk.hero': { text: 'After you move ships into the active system, you may skip straight to the commit step. After committing, purge it and your ships in the active system return to reinforcements.' },
    'sardakk.pn': { text: 'Holder: at the start of an invasion combat, +1 to their rolls in that combat; if the opponent is Sardakk, Sardakk gets −1. Returns to Sardakk.' },

    // ── Jol-Nar
    'jolnar.fragile': {
      text: 'Subtract 1 from the result of each combat roll of your units.',
      notes: { 'space-combat.rolls': 'Jol-Nar: −1 on each combat die.', 'ground-combat.rolls': 'Jol-Nar: −1 on each combat die.' },
    },
    'jolnar.brilliant': { text: 'When you spend a token to resolve the secondary of the Technology card, you may resolve the primary instead.' },
    'jolnar.analytical': { text: 'When you research a technology that is not a unit upgrade, you may ignore 1 prerequisite.' },
    'jolnar.conduit': { text: 'After you activate a system with your units, you may exhaust it: that system is adjacent to every system with your units during that activation.' },
    'jolnar.siphons': { text: 'After another player activates a system with your ships, gain 4 trade goods.' },
    'jolnar.flagship': { text: 'When rolling combat for this ship, each natural 9 or 10 (before modifiers) produces 2 extra hits.' },
    'jolnar.mech': { text: 'Your infantry on its planet is not affected by Fragile.' },
    'jolnar.agent': { text: 'When a player spends resources to research, exhaust it: that player may remove infantry from the board, each one lowering the cost by 1.' },
    'jolnar.commander': {
      text: 'After you roll dice for a unit ability (Anti-Fighter Barrage, Space Cannon, Bombardment), you may reroll any of them.',
      unlock: 'Have 8 technologies.',
    },
    'jolnar.hero': { text: 'ACTION: for each of your technologies that is not a unit upgrade, you may swap it for another of the same color from the deck. Then purge it.' },
    'jolnar.pn': { text: 'Holder: after Jol-Nar researches a non-faction technology, they gain it too. Returns to Jol-Nar.' },

    // ── Winnu
    'winnu.blood-ties': { text: 'You do not have to spend influence to remove the custodians token from Mecatol Rex.' },
    'winnu.reclamation': { text: 'After you resolve a tactical action in which you gained control of Mecatol Rex, you may place 1 PDS and 1 space dock from your reinforcements on Mecatol Rex.' },
    'winnu.gate-folding': { text: 'During your tactical actions, if you do not control Mecatol Rex, its system has an alpha and a beta wormhole. If you control it, ACTION: exhaust it to place 1 infantry on Mecatol Rex.' },
    'winnu.trade-policy': { text: 'When your units use Production, you may exhaust it to swap the resource and influence values of a planet you control during that Production.' },
    'winnu.flagship': { text: 'On each combat roll it rolls as many dice (hitting on 7) as the opponent has non-fighter ships in the system.' },
    'winnu.mech': { text: 'After a tactical action in which you gained control of its planet, you may place 1 PDS or 1 space dock there.' },
    'winnu.agent': { text: 'When a player’s units use Production, exhaust it: the total cost of what is produced goes down by 2.' },
    'winnu.commander': {
      text: '+2 to your combat rolls in the Mecatol Rex system, in your home system and in systems with a legendary planet.',
      unlock: 'Control Mecatol Rex or enter combat in its system.',
    },
    'winnu.hero': { text: 'ACTION: resolve the primary of any strategy card, and the players you choose may resolve the secondary. Then purge it.' },
    'winnu.pn': { text: 'Holder: when Winnu resolves a strategic action, the holder does not have to spend a token to resolve the secondary. Returns to Winnu.' },

    // ── Xxcha
    'xxcha.peace-accords': { text: 'After you resolve the primary or the secondary of Diplomacy, you may gain control of 1 planet (not Mecatol Rex) without units, in a system adjacent to a planet you control.' },
    'xxcha.quash': { text: 'When an agenda is revealed, you may spend 1 token from your strategy pool to discard it and reveal the next one from the deck; that one is voted on instead.' },
    'xxcha.instinct-training': { text: 'When another player plays an action card, you may exhaust it and spend 1 strategy pool token to cancel that card.' },
    'xxcha.nullification': {
      text: 'After another player activates a system with your ships, you may exhaust it and spend 1 strategy pool token: that player’s turn ends immediately.',
      notes: { 'tactical.activation': 'If Xxcha has it ready, your attack can end right here: your token stays placed and you move nothing.' },
    },
    'xxcha.flagship': {
      text: 'It has Space Cannon 5 (x3) and can fire it at ships in adjacent systems.',
      notes: { 'tactical.space-cannon-offense': 'Watch out: it fires even when the combat is in a neighboring system.' },
    },
    'xxcha.mech': { text: 'It has Space Cannon 8 and can fire it at ships in adjacent systems.' },
    'xxcha.agent': { text: 'ACTION: exhaust it to ready any planet; if it is in a system adjacent to a planet you control, you may remove 1 infantry from that planet.' },
    'xxcha.commander': {
      text: 'Each planet you exhaust to vote gives 1 extra vote. No effect can stop you from voting.',
      unlock: 'Control planets with a combined total of at least 12 influence.',
    },
    'xxcha.hero': { text: 'When you exhaust planets, add up their resources and influence and use the total as both.' },
    'xxcha.pn': { text: 'Holder: when an agenda is revealed, Xxcha loses 1 strategy pool token, the agenda is discarded and the next one is voted on. Returns to Xxcha.' },

    // ── Yin
    'yin.indoctrination': { text: 'At the start of a ground combat, you may spend 2 influence to replace 1 of the opponent’s participating infantry with 1 infantry from your reinforcements.' },
    'yin.devotion': { text: 'After each space combat round, you may destroy 1 of your cruisers or destroyers in the active system to produce 1 hit and assign it to an opponent’s ship.' },
    'yin.spinner': { text: 'After you produce units, place up to 2 infantry from your reinforcements on a planet you control or in a space area with your ships.' },
    'yin.impulse-core': { text: 'At the start of a space combat, you may destroy 1 of your cruisers or destroyers to produce 1 hit that the opponent assigns to a non-fighter ship, if they can.' },
    'yin.flagship': { text: 'When it is destroyed, all ships in its system are destroyed.' },
    'yin.mech': { text: 'DEPLOY: when you use Indoctrination, you may spend 1 more influence to replace the opponent’s unit with 1 mech instead of 1 infantry.' },
    'yin.agent': { text: 'After a player’s unit is destroyed in combat, exhaust it: that player places 2 fighters in the system (if it was a ship) or 2 infantry on the planet (if it was a ground force).' },
    'yin.commander': {
      text: 'It counts as a green prerequisite. When researching a technology another player has, you may return 1 infantry to ignore its prerequisites.',
      unlock: 'Use one of your faction abilities.',
    },
    'yin.hero': { text: 'ACTION: commit up to 3 infantry from your reinforcements to non-home planets and resolve the ground combats; nobody can use Space Cannon against them. Then purge it.' },
    'yin.pn': { text: 'Holder: at the start of a ground combat against 2 or more non-Yin ground forces, replace 1 of the opponent’s infantry with 1 of their own. Returns to Yin.' },

    // ── Yssaril
    'yssaril.stall-tactics': {
      text: 'ACTION: discard 1 action card from your hand.',
      notes: { 'action.pass': 'Yssaril can burn turns discarding cards instead of passing.' },
    },
    'yssaril.scheming': { text: 'When you draw 1 or more action cards, draw 1 extra and then discard 1 from your hand.' },
    'yssaril.crafty': {
      text: 'You can have any number of action cards in your hand. No effect can stop you from using this ability.',
      notes: { 'concept.action-cards': 'Yssaril has no hand limit.' },
    },
    'yssaril.mageon': { text: 'ACTION: exhaust it to look at another player’s hand of action cards and take one.' },
    'yssaril.transparasteel': { text: 'During your turn in the action phase, players who have already passed cannot play action cards.' },
    'yssaril.flagship': { text: 'It can move through systems with other players’ ships.' },
    'yssaril.mech': { text: 'DEPLOY: after you use Stall Tactics, you may place 1 mech on a planet you control.' },
    'yssaril.agent': { text: 'It has the text of every other player’s agent, even if that agent is exhausted.' },
    'yssaril.commander': {
      text: 'After another player activates a system with your units, you may look at their action cards, promissory notes or secret objectives.',
      unlock: 'Have 7 action cards.',
    },
    'yssaril.hero': { text: 'ACTION: each other player shows you 1 action card; for each, you either take it or force them to discard 3 random cards. Then purge it.' },
    'yssaril.pn': { text: 'Holder: at the start of their turn, look at Yssaril’s action cards and take one. Returns to Yssaril.' },

    // ── Argent
    'argent.zeal': {
      text: 'You always vote first in the agenda phase. When you cast at least 1 vote, cast 1 extra vote for each player in the game, including you.',
      notes: { 'agenda.vote': 'Argent votes before everyone, even when not to the left of the speaker.' },
    },
    'argent.raid-formation': { text: 'When you use Anti-Fighter Barrage, for each hit left over after destroying the opponent’s fighters, choose one of their ships with Sustain Damage and it becomes damaged.' },
    'argent.strike-wing-2': { text: 'Destroyer upgrade: Anti-Fighter Barrage 6 (x3); each 9 or 10 on the Anti-Fighter Barrage also destroys 1 of the opponent’s infantry in the space area of the active system.' },
    'argent.hololattice': { text: 'Other players cannot move through systems with your structures. Each planet with your structures has Production 1.' },
    'argent.flagship': { text: 'Other players cannot use Space Cannon against your ships in its system.' },
    'argent.mech': { text: 'It does not take up capacity when transported or when it is in a space area with your ships that have capacity.' },
    'argent.agent': { text: 'When a player produces ground forces in a system, exhaust it: they may place them on their planets in that system or in adjacent systems.' },
    'argent.commander': {
      text: 'When your units roll for a unit ability, one of them rolls 1 extra die.',
      unlock: 'Have 6 units with Anti-Fighter Barrage, Space Cannon or Bombardment on the board.',
    },
    'argent.hero': { text: 'ACTION: move any number of your ships into systems that have one of your tokens and no other players’ ships. Then purge it.' },
    'argent.pn': { text: 'Holder: when their units roll for a unit ability, one of them rolls 1 extra die. Returns to Argent.' },

    // ── Empyrean
    'empyrean.voidborn': { text: 'Nebulae do not affect the movement of your ships.' },
    'empyrean.aetherpassage': { text: 'After a player activates a system, you may allow them to move their ships through systems containing your ships.' },
    'empyrean.dark-whispers': { text: 'During setup, take the Empyrean’s extra faction promissory note: you have 2 faction promissory notes.' },
    'empyrean.aetherstream': { text: 'After you or a neighbor activates a system adjacent to an anomaly, you may give +1 movement to all of that player’s ships for that tactical action.' },
    'empyrean.voidwatch': { text: 'After a player moves ships into a system with your units, they must give you 1 promissory note from their hand, if they can.' },
    'empyrean.flagship': { text: 'After any player’s unit in its system or an adjacent one uses Sustain Damage, you may spend 2 influence to repair it.' },
    'empyrean.mech': { text: 'You may remove it from a system containing (or adjacent to) another player’s units to cancel an action card that player plays.' },
    'empyrean.agent': { text: 'After a player moves ships into a system without planets, exhaust it: that player gains 1 command token.' },
    'empyrean.commander': {
      text: 'After another player moves ships into a system with one of your command tokens, you may return that token to your reinforcements.',
      unlock: 'Be neighbors with every other player.',
    },
    'empyrean.hero': { text: 'ACTION: place a frontier token in each system without planets that lacks one, and explore those containing your ships. Then purge it.' },
    'empyrean.pn-blood': { text: 'Holder, ACTION: place it face up; when the holder and the Empyrean vote for the same outcome, they add 4 more votes. Returns if the holder activates a system with Empyrean units.' },
    'empyrean.pn-dark': { text: 'Holder, ACTION: place it face up; when the holder gives the Empyrean commodities equal to their maximum, both gain 1 trade good. Returns if the holder activates a system with Empyrean units.' },

    // ── Mahact
    'mahact.edict': { text: 'When you win a combat, place 1 command token from your opponent’s reinforcements in your fleet pool, if you do not already have one of that player’s. Those tokens raise your per-system ship limit but cannot be redistributed.' },
    'mahact.imperia': { text: 'While you have another player’s token in your fleet pool, you may use their commander’s ability if it is unlocked.' },
    'mahact.hubris': { text: 'During setup, purge your "Alliance" promissory note. Other players cannot give you theirs.' },
    'mahact.legionnaire-2': { text: 'Infantry upgrade: combat 7. When destroyed, gain 1 commodity or convert 1 into a trade good, and it returns to your home system at the start of your next turn.' },
    'mahact.recombination': { text: 'Before a player votes, you may exhaust it: they must cast at least 1 vote for the outcome you choose or remove 1 token from their fleet pool.' },
    'mahact.flagship': { text: 'In combat against an opponent whose token is not in your fleet pool, +2 to its rolls.' },
    'mahact.mech': { text: 'After a player whose token is in your fleet pool activates this system, you may spend that token to end their turn; they get the token back.' },
    'mahact.agent': { text: 'When you would spend a token for a secondary, exhaust it: instead use a token of the active player, taken from the board.' },
    'mahact.commander': {
      text: 'During your tactical actions you may activate systems that already contain your token; if you do, return both tokens and your turn ends.',
      unlock: 'Have tokens of 2 different factions in your fleet pool.',
    },
    'mahact.hero': { text: 'ACTION: move all units in the space area of a system to an adjacent one with another player’s ships; resolve space combat and nobody can retreat. Then purge it.' },
    'mahact.pn': { text: 'Holder: at the start of the strategy phase, choose a non-home system with their units; each player with a token on Mahact’s sheet places one of their tokens there. Returns to Mahact.' },

    // ── Naaz-Rokha
    'naaz.distant-suns': { text: 'When you explore a planet that has 1 of your mechs, you may draw 1 extra card; choose 1 to resolve and discard the rest.' },
    'naaz.fabrication': { text: 'ACTION: purge 2 relic fragments of the same type to gain 1 relic, or purge 1 fragment to gain 1 command token.' },
    'naaz.arcologies': { text: 'After you explore a planet, ready it.' },
    'naaz.supercharge': { text: 'At the start of a combat round, you may exhaust it: +1 to your units’ rolls that round.' },
    'naaz.flagship': { text: 'Your mechs in its system roll 1 extra die in combat.' },
    'naaz.mech': { text: 'If it is in the space area of the active system at the start of a space combat, it flips and counts as a ship; at the end of the space combat it flips back.' },
    'naaz.agent': { text: 'At the end of a player’s turn, exhaust it: that player explores one of their planets.' },
    'naaz.commander': {
      text: 'After you gain control of a planet that belonged to another player, you may explore it.',
      unlock: 'Have mechs in 3 systems.',
    },
    'naaz.hero': { text: 'ACTION: gain 1 relic and resolve the secondary of up to 2 readied or unpicked strategy cards, paying with tokens from your reinforcements. Then purge it.' },
    'naaz.pn': { text: 'Holder, ACTION: purge 2 relic fragments of the same type to gain 1 relic. Returns to Naaz-Rokha.' },

    // ── Nomad
    'nomad.company': { text: 'During setup, take the 2 extra Nomad agents: you have 3 agents.' },
    'nomad.future-sight': { text: 'In the agenda phase, after an outcome you voted for or predicted is resolved, gain 1 trade good.' },
    'nomad.memoria-2': { text: 'Flagship upgrade: combat 5 (x2), move 2, capacity 6, Anti-Fighter Barrage 5 (x3). It counts as adjacent to systems with your mechs.' },
    'nomad.temporal-suite': { text: 'After any player’s agent is exhausted, you may exhaust it to ready that agent; if it belongs to another player, you may make a transaction with them.' },
    'nomad.flagship': { text: 'It counts as adjacent to systems with your mechs. It has Anti-Fighter Barrage 8 (x3).' },
    'nomad.mech': { text: 'While in space during a combat, it can use Sustain Damage to cancel a hit against your ships in that system.' },
    'nomad.agent-artuno': { text: 'When you gain trade goods from the supply, you may exhaust it to place the same amount on the card; you gain them when it is readied.' },
    'nomad.agent-mercer': { text: 'At the end of a player’s turn, exhaust it: that player moves up to 2 of their ground forces to their planets in the active system.' },
    'nomad.agent-thundarian': { text: 'After the roll dice step of a combat, exhaust it: no hits are assigned and that round is rerolled.' },
    'nomad.commander': {
      text: 'You may produce your flagship without paying resources.',
      unlock: 'Have 1 scored secret objective.',
    },
    'nomad.hero': { text: 'ACTION: during this round, your flagship and what it carries can leave systems with your command token. Purge it at the end of the round.' },
    'nomad.pn': { text: 'Holder: at the start of a space combat against someone other than Nomad, one of their non-fighter ships uses the Sustain Damage, combat and Anti-Fighter Barrage of the Nomad flagship. Returns when the combat ends.' },

    // ── Titans
    'titans.terragenesis': { text: 'After you explore a planet without a sleeper token, you may place or move 1 sleeper token onto that planet.' },
    'titans.awaken': { text: 'After you activate a system with 1 or more of your sleeper tokens, you may replace each one with 1 PDS from your reinforcements.' },
    'titans.coalescence': { text: 'If your flagship or Awaken place your units in the same space area or planet as another player’s units, your units must fight in the space combat or ground combat steps.' },
    'titans.saturn-2': { text: 'Cruiser upgrade: combat 6, move 3, capacity 2 and Sustain Damage.' },
    'titans.hel-titan-2': { text: 'PDS upgrade: it is also a ground force (combat 6), Space Cannon 5 that can fire into adjacent systems, Planetary Shield, Sustain Damage and Production 1.' },
    'titans.flagship': { text: 'DEPLOY: after you activate a system with your PDS, you may replace one of them with this ship.' },
    'titans.mech': { text: 'DEPLOY: when you would place a PDS on a planet, you may place 1 mech and 1 infantry instead.' },
    'titans.agent': { text: 'Before a hit is assigned, exhaust it to cancel it.' },
    'titans.commander': {
      text: 'When your units use Production, gain 1 trade good.',
      unlock: 'Have 5 structures on the board.',
    },
    'titans.hero': { text: 'ACTION: ready Elysium and attach this card to it: its resources and influence go up by 3 and it gains Space Cannon 5 (x3).' },
    'titans.pn': { text: 'Holder, ACTION: attach it to a non-home planet they control (not Mecatol Rex): +1 resources, +1 influence and it has all 3 traits.' },

    // ── Cabal
    'cabal.devour': {
      text: 'Capture the opponent’s non-structure units that are destroyed in combat.',
      notes: { 'combat.end': 'What the opponent loses against the Cabal does not go back to their reinforcements: it is captured.' },
    },
    'cabal.amalgamation': { text: 'When you produce a unit, you may return 1 captured unit of that type to produce it without paying resources.' },
    'cabal.riftmeld': { text: 'When you research a unit upgrade, you may return 1 captured unit of that type to ignore all of its prerequisites.' },
    'cabal.dimensional-tear': { text: 'A system with a Cabal space dock is a gravity rift; Cabal ships do not roll for it. Up to 6 fighters in that system do not take up capacity.' },
    'cabal.dimensional-tear-2': { text: 'Space dock upgrade: Production 7 and up to 12 fighters in its system do not take up capacity.' },
    'cabal.vortex': { text: 'ACTION: exhaust it and choose another player’s non-structure unit in a system adjacent to your space docks; capture 1 unit of that type from their reinforcements.' },
    'cabal.flagship': { text: 'It captures all non-structure units destroyed in its system, including yours.' },
    'cabal.mech': { text: 'When your infantry on its planet is destroyed, you capture it yourself.' },
    'cabal.agent': { text: 'After another player replenishes commodities, exhaust it: they turn into trade goods and you capture 1 unit from their reinforcements with a cost equal to or lower than their commodity value.' },
    'cabal.commander': {
      text: 'When you produce fighters or infantry, up to 2 of them do not count toward your Production limit.',
      unlock: 'Have units in 3 gravity rifts.',
    },
    'cabal.hero': { text: 'ACTION: each other player rolls 1 die for each non-fighter ship in or adjacent to a system with a Dimensional Tear; on 1 to 3 you capture it. Then purge it.' },
    'cabal.pn': { text: 'Holder: after activating a system, their ships do not roll for gravity rifts during that movement and get an extra +1 when leaving or passing through them. Returns to the Cabal.' },

    // ── Keleres
    'keleres.tribunii': { text: 'During setup, choose a Keleres hero of a faction not in play (Mentak, Xxcha or Argent) and take that faction’s home system, command tokens and control markers.' },
    'keleres.council-patronage': { text: 'At the start of the strategy phase, replenish your commodities and gain 1 trade good.' },
    'keleres.laws-order': { text: 'At the start of any player’s turn, you may spend 1 trade good or 1 commodity to make all laws count as blank until the end of that turn.' },
    'keleres.iihq': { text: 'You are neighbors with every player with units or planets in the Mecatol Rex system or adjacent systems. Gain the Custodia Vigilia planet card.' },
    'keleres.supply-network': { text: 'When you resolve a unit’s Production, you may resolve another of your units’ Production in any system (once per action).' },
    'keleres.flagship': { text: 'Other players must spend 2 influence to activate its system.' },
    'keleres.mech': { text: 'Other players must spend 1 influence to commit to its planet.' },
    'keleres.agent': { text: 'At any time, exhaust it: any player may spend commodities as if they were trade goods.' },
    'keleres.commander': {
      text: 'After you take a component action, you may take an extra action.',
      unlock: 'Spend 1 trade good after playing an action card with a component action.',
    },
    'keleres.hero-argent': {
      name: 'Kuuasi Aun Jalatai (if you chose Argent)',
      text: 'At the start of a space combat round in a system with a planet you control, place your flagship and up to 2 cruisers or destroyers from your reinforcements in the active system. Then purge it.',
    },
    'keleres.hero-xxcha': {
      name: 'Odlynn Myrr (if you chose Xxcha)',
      text: 'After an agenda is revealed, you may cast up to 6 extra votes and predict an outcome; for each player who abstains or votes otherwise, gain 1 trade good and 1 command token. Then purge it.',
    },
    'keleres.hero-mentak': {
      name: 'Harka Leeds (if you chose Mentak)',
      text: 'ACTION: reveal cards from the action card deck until you find 3 with a component action; keep them and shuffle the rest. Then purge it.',
    },
    'keleres.pn': { text: 'Holder: after an agenda is revealed, they do not vote on it and predict an outcome; if right, they draw 1 action card and gain 2 trade goods. Returns to the Keleres.' },
    'keleres.executive-order': {
      text: 'ACTION: exhaust it and draw the top or bottom card of the agenda deck. It is voted on right away as if you were the speaker, and you can spend trade goods and resources as if they were votes.',
    },

    // ── Last Bastion
    'bastion.liberate': { text: "When you gain control of a planet, you ready it if it has at least as many of your infantry as its resource value; otherwise you place 1 infantry there." },
    'bastion.galvanize': { text: 'When an effect tells you to galvanize a unit, a galvanize token is placed under it (if it had none). Galvanized units roll 1 extra die on their combat and unit ability rolls.' },
    'bastion.phoenix-standard': { text: 'At the end of a combat, you may galvanize 1 of your units that took part.' },
    'bastion.helios': { text: "Own space dock: Production equal to the planet's resources + 2, and the planet gets +1 resource. Up to 3 fighters in the system don't count against capacity." },
    'bastion.helios-2': { text: "Space dock upgrade: Production equal to the planet's resources + 4, and the planet gets +2 resources. Up to 3 fighters in the system don't count against capacity." },
    'bastion.proxima': { text: "Cancel 1 Bombardment hit against your ground forces for each of your galvanized units present. At the start of a ground combat round you may resolve Bombardment 8 (x3) against your opponent's ground forces; if you do, make the same roll against your own." },
    'bastion.flagship': { text: 'Adds +1 to each of its combat rolls for each non-home system containing a planet you control.' },
    'bastion.mech': { text: 'If it is destroyed while galvanized, you galvanize up to 3 of your infantry in its system.' },
    'bastion.agent': { text: "When any player's unit is destroyed, you may exhaust it to galvanize another of that player's units in that system." },
    'bastion.commander': {
      text: "Your action cards can't be canceled by Sabotage, and the Nekro can't place assimilator tokens on your components.",
      unlock: 'There are 3 galvanized units on the board.',
    },
    'bastion.hero': { text: "When one of your galvanized units is destroyed, you may purge it: roll 1 die for each other player's unit in that system and destroy each one whose die equals or beats the galvanized unit's combat value." },
    'bastion.pn': { text: 'Holder: at the end of a combat, they galvanize 1 of their units that took part. Then it returns to Last Bastion.' },
    'bastion.breakthrough': { text: "When you produce ships, you may exhaust it to place them in a system with one of your command tokens, at least 1 of your ground forces and no other player's ships." },

    // ── Crimson Rebellion
    'crimson.sorrow': { text: "When building the board you place The Sorrow (tile 94) where your home system would go, with an inactive breach; The Sorrow isn't a home system. Your home system (tile 118) stays in your play area. You start with your breakthrough, so you roll for The Fracture during setup." },
    'crimson.sundered': { text: "You can only use epsilon wormholes. Other players' units that move or are placed into your home system are destroyed." },
    'crimson.incursion': { text: 'When you activate a system with a breach, you may flip it. Systems with active breaches are adjacent to each other. At the end of the status phase, anyone with ships in a system with an active breach may remove it.' },
    'crimson.exile': { text: 'Own destroyer with Anti-Fighter Barrage 9 (x2). At the end of any combat in its system or an adjacent one, you may place 1 inactive breach in that system.' },
    'crimson.exile-2': { text: 'Destroyer upgrade: combat 7, move 2 and Anti-Fighter Barrage 6 (x3). At the end of any combat in its system or up to 2 systems away, you may place 1 active or inactive breach there.' },
    'crimson.subatomic': { text: "When one of your ships is destroyed, you may produce (paying for it) one of the same type at a space dock in your home system. It doesn't work while another player's ships are in your home system." },
    'crimson.flagship': { text: "While it is in a system with an active breach, other players' units in systems with active breaches lose all their unit abilities." },
    'crimson.mech': { text: 'DEPLOY: during the commit ground forces step of your tactical action in a system with an active breach, you may commit 1 mech even if you have no units in the system.' },
    'crimson.agent': { text: "ACTION: exhaust it and choose a player: they may swap the positions of 2 of their ships in any systems, along with what they transport. It's a swap, not a move (no gravity rift rolls)." },
    'crimson.commander': {
      text: 'At the end of a combat between any players, gain 1 commodity or convert 1 commodity into a trade good.',
      unlock: "Place a breach in a system with another player's unit.",
    },
    'crimson.hero': { text: 'When you produce ships, you may place them on this card. At the start of a space combat you may purge it to place all those ships in the active system.' },
    'crimson.pn': { text: 'Holder: ACTION: place the card faceup and the sever token in a system with their units; wormholes in that system have no effect on movement. The token and the card return at the end of the status phase.' },
    'crimson.breakthrough': { text: 'During your tactical actions, each of your ships that starts moving in your home system or in a system with an active breach gets +1 move. ACTION: exhaust it to flip any breach or place an active one in a non-home system with your units.' },

    // ── Deepwrought Scholarate
    'deepwrought.research-team': { text: "When ground forces are committed to a planet where you are (yours or someone else's), if your units aren't already coexisting, you may choose for them to coexist." },
    'deepwrought.oceanbound': { text: 'When your units start coexisting on a planet, you gain an ocean card and ready it. If you have more ocean cards than planets where you coexist, discard the excess.' },
    'deepwrought.hydrothermal': { text: 'At the start of the status phase you gain 1 trade good for each ocean card in play.' },
    'deepwrought.radical': { text: 'At the start of the status phase you may swap one of your technologies (not a unit upgrade) for another of the same color with exactly 1 more prerequisite.' },
    'deepwrought.flagship': { text: "It can move through systems with your units even if other players' units are there, and gets +1 move for each of those systems." },
    'deepwrought.mech': { text: 'When another player activates its system, if it is coexisting, you may move it and your infantry on that planet to a planet you control in your home system.' },
    'deepwrought.agent': { text: 'When another player researches a technology, you may exhaust it so they ignore 1 prerequisite; if they do, you may place 1 of your infantry coexisting on one of their non-home planets.' },
    'deepwrought.commander': {
      text: 'When another player spends resources to research, they may lower the cost by 1; if they do, you gain 1 commodity or convert 1 commodity into a trade good.',
      unlock: 'Have an ocean card in play.',
    },
    'deepwrought.hero': { text: "ACTION: purge this card and one technology you own or from your deck (not a unit upgrade); cards with that name are purged from the other players and their decks. Each player who lost a technology they owned researches another." },
    'deepwrought.pn': { text: "Holder: ACTION: place the card faceup and gain 1 of the Deepwrought's technologies (not a faction tech or unit upgrade), placed on the card. At the end of the status phase, the technology returns to the deck and the card to the Deepwrought." },
    'deepwrought.breakthrough': { text: 'ACTION: exhaust it; each other player may spend 3 trade goods and give you 1 promissory note to research a technology (not a faction tech or unit upgrade). You also gain each technology researched this way.' },

    // ── Firmament / Obsidian
    'firmament.plots': { text: "You may score secret objectives other players already scored if you meet their requirements (it doesn't count against your limit or the round's). When you do, you don't gain VP: you place a facedown plot card in your area with that player's control token." },
    'firmament.puppets': { text: "If you have at least 1 plot card: ACTION: purge The Firmament's faction sheet, leaders, planet cards and promissory note, and gain all of The Obsidian's components." },
    'firmament.orchestra': { text: "The Obsidian isn't chosen at setup: it comes in when The Firmament flips. When it does, flip your home system, double-sided components and in-play plot cards, and ready Cronos Hollow and Tallin Hollow if you control them. Players with their control token on a plot are that plot's \"puppeted\" players." },
    'firmament.planesplitter': { text: 'When you gain it, The Fracture comes into play. It flips if The Obsidian is in play.' },
    'firmament.planesplitter-obs': { text: "At the start of your strategic actions, you may move an ingress token to a system that contains or is adjacent to your units. It can't be researched." },
    'firmament.parasite': { text: 'At the start of the status phase you may place 1 infantry from your reinforcements on a planet you control in your home system. It flips if The Obsidian is in play.' },
    'firmament.parasite-obs': { text: "At the start of your turn you destroy 1 of another player's infantry in or adjacent to a system with your infantry. It can't be researched." },
    'firmament.flagship': { text: "If the active system has units of a player with their control token on one of your plots, it gets +1 move and is repaired at the end of each combat round. On the Obsidian side (Heaven's Hollow) it rolls 3 dice and lacks this ability." },
    'firmament.mech': { text: "When ground forces are committed to its planet, you may choose for your units to coexist. On the Obsidian side (Viper Hollow): if it was coexisting when flipped, you gain control of the planet and the other player's units now coexist." },
    'firmament.agent': { text: "When a player moves ships, you may exhaust it: Space Cannon can't be used against those ships and, if they aren't transporting units, they can also move through other players' ships." },
    'firmament.agent-obs': { text: "When a player's ship is destroyed in any combat, you may exhaust it: their opponent destroys 1 of their own ships of the same type in the active system." },
    'firmament.commander': {
      text: 'For scoring secret objectives, planets in systems with your ships count as if you controlled them.',
      unlock: 'Have a plot card in play.',
    },
    'firmament.commander-obs': {
      text: 'Your units add +1 to their combat rolls in The Fracture.',
      unlock: 'Have units in The Fracture.',
    },
    'firmament.hero': { text: "ACTION: put 1 of your plot cards into play with another player's control token; then you may place any player's control token on one of your in-play plots (no player twice on the same plot). Then purge it." },
    'firmament.hero-obs': { text: 'ACTION: ready all your planets. Then purge it.' },
    'firmament.pn': { text: 'Whoever receives it (if not the Firmament): the Firmament may place a facedown plot card with their control token; then the receiver gains 2 command tokens and 2 trade goods and purges it.' },
    'firmament.pn-obs': { text: "Holder: at the end of one of their tactical actions, they may spend 1 influence to give it to a neighbor. At the end of the status phase, if they aren't the Obsidian, they return 1 token from their fleet pool to their reinforcements." },
    'firmament.breakthrough': { text: 'When you gain it and at the start of each status phase, you may place up to 3 of your trade goods on this card. It flips if you become The Obsidian.' },
    'firmament.breakthrough-obs': { text: 'Each time you win a combat against a puppeted player, place 1 trade good from the supply on this card. At the start of the status phase you gain those trade goods plus the same amount from the supply.' },

    // ── Ral Nel Consortium
    'ralnel.survival-instinct': { text: "After another player activates a system with your ships, you may move up to 2 of your ships into the active system from adjacent systems without your command tokens." },
    'ralnel.miniaturization': { text: "Your structures can travel on any ship without using capacity; in space they don't use their unit abilities. At the end of your tactical actions you may land them on your planets in their system." },
    'ralnel.linkship': { text: 'Own destroyer with move 3 and Anti-Fighter Barrage 9 (x2). It can use the Space Cannon of one of your structures in its space area (each structure only once).' },
    'ralnel.linkship-2': { text: 'Destroyer upgrade: combat 8, move 4 and Anti-Fighter Barrage 6 (x3). Each linkship can use the Space Cannon of one of your structures in its space area, even if another linkship already used it.' },
    'ralnel.nanomachines': { text: 'ACTION, by exhausting it, one of three: place 1 PDS on a planet you control; repair all your damaged units; or discard 1 action card to draw 1.' },
    'ralnel.flagship': { text: "When it retreats, you may destroy 1 ship without Sustain Damage in the active system." },
    'ralnel.mech': { text: 'At the end of a combat round on its planet, you may bring up to 2 of your ground forces from planets in adjacent systems.' },
    'ralnel.agent': { text: 'ACTION: exhaust it to draw 2 action cards and give 1 of them to another player.' },
    'ralnel.commander': {
      text: "When you announce a retreat, immediately retreat up to 2 ships to an adjacent system without other players' ships and place a command token from your reinforcements there.",
      unlock: 'Be the last player to pass in the action phase.',
    },
    'ralnel.hero': { text: 'After the last player passes, you may stop being passed: gain 2 command tokens, draw 1 action card and purge it.' },
    'ralnel.pn': { text: 'Holder: after activating a system, they may move their structures from adjacent systems without their command tokens onto their planets in the active system. Then it returns to the Ral Nel.' },
    'ralnel.breakthrough': { text: "During the action phase, while you haven't passed, action cards other players discard go on this card. When you pass, keep 1 and discard the rest." },

    // ── Breakthroughs of the earlier factions (Thunder's Edge)
    'arborec.breakthrough': { text: 'ACTION: exhaust it to remove a command token from a system with your infantry (it returns to your reinforcements) and place 1 infantry in that system.' },
    'letnev.breakthrough': { text: 'Before rolling in a space combat, one roll of one of your ships gets +X, where X is the number of ship types you have in the combat. When moving, your non-fighter ships use the highest move among the ships leaving their same system.' },
    'saar.breakthrough': { text: 'ACTION: exhaust it and spend any amount of resources; choose a planet up to 2 systems away from an asteroid field with your ships and roll one die per resource spent: each 4 or more is a hit on a ground force on that planet.' },
    'muaat.breakthrough': { text: "When you gain it, place the Avernus planet token in a non-home system adjacent to a planet you control, and control it readied. When one of your war suns leaves or moves through Avernus's system toward a non-home system, you may take Avernus with it." },
    'hacan.breakthrough': { text: 'When you produce 3 or more non-fighter ships, place 1 command token from your reinforcements in your fleet pool.' },
    'sol.breakthrough': { text: "When you produce a ship with capacity, you may also produce ground forces or fighters up to its capacity, which don't count against your Production limit." },
    'creuss.breakthrough': { text: 'Each wormhole in a system with your ships has Production 1, as if it were your unit. When producing in a system with wormholes, the combined cost is reduced by 1 per wormhole.' },
    'l1z1x.breakthrough': { text: "When you gain control of a planet, place as many infantry from your reinforcements on it as its influence." },
    'mentak.breakthrough': { text: "If you have the Cruiser II unit upgrade, flip this card and place it on top: it becomes your own upgraded cruiser (see the back)." },
    'naalu.breakthrough': { text: "When you are about to resolve the secondary of another player's strategy card, you may give them a promissory note to resolve it without spending a command token." },
    'nekro.breakthrough': { text: 'No synergy. When you would gain another player\'s technology with a faction ability, you may instead place your "Z" assimilator on their faction sheet: your flagship gains the text abilities of that faction\'s flagship.' },
    'sardakk.breakthrough': { text: 'After you win a combat, gain 1 command token or research a unit upgrade.' },
    'jolnar.breakthrough': { text: 'When researching with the Technology strategy card, you may exhaust a planet with a technology specialty instead of spending resources; if you do, the technology must be of that color.' },
    'winnu.breakthrough': { text: "Your units add +1 to their combat rolls for each Support for the Throne in your opponent's play area. After you activate a system with a legendary planet, 1 of your ships gets +1 move during that tactical action." },
    'xxcha.breakthrough': { text: 'You can spend influence as if it were resources, and resources as if they were influence.' },
    'yin.breakthrough': { text: 'When you gain it and each time you score a public objective, you gain the alliance ability of a random faction not in play.' },
    'yssaril.breakthrough': { text: "You may let other players use your Stall Tactics or Scheming abilities; if you do, you may make a transaction with that player, which during the action phase doesn't count against the one-per-player limit for that turn." },
    'argent.breakthrough': { text: 'When you activate a system containing only your units, you may place command tokens from your reinforcements in adjacent systems containing only your units; at the end of the action you may move ships among the active system and those systems.' },
    'empyrean.breakthrough': { text: "When you activate a system that contains or is adjacent to your unit or planet, you may place or move one of your void tether tokens onto a border between that system and another: other players don't treat those two systems as adjacent unless you let them." },
    'mahact.breakthrough': { text: 'ACTION: exhaust it and purge one of your technologies to gain 1 relic.' },
    'naazrokha.breakthrough': { text: 'When you have 4 mechs in the same system, you may return 3 to your reinforcements to flip this card and place it on top of your mech card.' },
    'nomad.breakthrough': { text: "At the start of any player's turn, you may exhaust 1 of your agents to ready any other agent." },
    'titans.breakthrough': { text: 'If Coalescence causes a ground combat and you commit no other units, you may coexist instead of fighting. In the status phase, for each player you coexist with, both of you draw 1 extra action card. Other players may let you place a sleeper token on one of their planets.' },
    'cabal.breakthrough': { text: "The Fracture comes into play without a roll, if it wasn't already. When this card comes into play, move up to 2 ingress tokens to systems with gravity rifts. Your ships that start moving in The Fracture get +1 move." },
    'keleres.breakthrough': { text: 'When you gain it, you gain the Custodia Vigilia planet card and its legendary ability. You are neighbors with every player with units or planets in or adjacent to the Mecatol Rex system.' },
  },
};
