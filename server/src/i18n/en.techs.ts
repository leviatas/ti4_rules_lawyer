import type { TechsTranslation } from './types.js';

// English version of technologies.ts. Our own summaries, not the card text.

export const enTechs: TechsTranslation = {
  'neural-motivator': { text: 'In the status phase you draw 2 action cards instead of 1.' },
  psychoarchaeology: {
    text: 'You can use the technology specialty of your planets without exhausting them, even if they are already exhausted. During the action phase you can exhaust your planets with a technology specialty to gain 1 trade good each.',
  },
  'dacxive-animators': { text: 'After you win a ground combat, you may place 1 infantry from your reinforcements on that planet.' },
  'bio-stims': { text: 'At the end of your turn you may exhaust it to ready 1 of your planets with a technology specialty or 1 of your other technologies.' },
  'hyper-metabolism': { text: 'In the status phase you gain 3 command tokens instead of 2.' },
  x89: {
    text: 'ACTION: exhaust it and pick a planet in a system where you have ships with Bombardment; all infantry on that planet is destroyed.',
    variantText: 'The hits produced by your Bombardment and ground combat rolls are doubled. Each planet you use Bombardment against is exhausted.',
  },
  'antimass-deflectors': {
    text: 'Your ships can move into and through asteroid fields. When another player uses Space Cannon against your units, each die gets -1.',
  },
  'dark-energy-tap': {
    text: "After a tactical action in a system with a frontier token, if you have ships there, you explore it. Your ships can retreat into adjacent systems without other players' units even if you have nothing there.",
  },
  'gravity-drive': { text: 'After you activate a system, 1 of your ships gets +1 move during that tactical action.' },
  'sling-relay': { text: 'ACTION: exhaust it to produce 1 ship in any system with one of your space docks.' },
  'fleet-logistics': { text: 'On each of your action phase turns you may take 2 actions instead of 1.' },
  'light-wave-deflector': { text: "Your ships can move through systems that contain other players' ships." },
  'sarween-tools': { text: 'When you use Production, the combined cost of what you produce is reduced by 1.' },
  'scanlink-drone-network': { text: 'When you activate a system, you may explore 1 planet in that system that has your units.' },
  'graviton-laser-system': {
    text: 'Before your units use Space Cannon you may exhaust it: the hits they produce must go to non-fighter ships, if able.',
  },
  'predictive-intelligence': {
    text: "At the end of your turn you may exhaust it to redistribute your command tokens. In the agenda phase you may cast 3 extra votes; if you do and the outcome you voted for isn't resolved, it gets exhausted.",
  },
  'transit-diodes': {
    text: 'At the start of your action phase turn you may exhaust it: remove up to 4 of your ground forces from the board and place them on planets you control.',
  },
  'integrated-economy': {
    text: "After you gain control of a planet, you may produce units there whose combined cost doesn't exceed that planet's resources.",
  },
  'plasma-scoring': { text: 'When your units use Bombardment or Space Cannon, one of them rolls 1 extra die.' },
  'ai-development-algorithm': {
    text: 'When researching a unit upgrade you may exhaust it to ignore 1 prerequisite. When using Production you may exhaust it to reduce the combined cost by the number of unit upgrades you own.',
  },
  'magen-defense-grid': {
    text: "At the start of a ground combat round on a planet with your units that have Planetary Shield, you may exhaust it: your opponent doesn't roll that round.",
    variantText:
      "When any player activates a system with your structures, you place 1 infantry from your reinforcements with each of them. At the start of a ground combat on a planet with your structures, you produce 1 hit and assign it to an opponent's ground force.",
  },
  'self-assembly-routines': {
    text: 'After using Production you may exhaust it to place 1 mech on one of your planets in that system. When one of your mechs is destroyed, you gain 1 trade good.',
  },
  'duranium-armor': {
    text: "Each combat round, after assigning hits, you repair 1 damaged unit that didn't use Sustain Damage that round.",
  },
  'assault-cannon': {
    text: 'At the start of a space combat where you have 3 or more non-fighter ships, your opponent destroys 1 of their non-fighter ships.',
  },
  'carrier-2': { text: 'Upgraded carrier: move 2 and capacity 6.' },
  'cruiser-2': { text: 'Upgraded cruiser: combat 6, move 3 and capacity 1.' },
  'destroyer-2': { text: 'Upgraded destroyer: combat 8 and Anti-Fighter Barrage 6 (x3).' },
  'dreadnought-2': { text: "Upgraded dreadnought: move 2. Also, the Direct Hit action card can't destroy it." },
  'fighter-2': {
    text: 'Upgraded fighter: combat 8 and move 2; it can move without being transported. Fighters beyond your capacity count against your fleet pool.',
  },
  'infantry-2': {
    text: 'Upgraded infantry: combat 7. When destroyed, roll 1 die: on 6 or more it goes on this card, and at the start of your next turn it returns to a planet in your home system.',
  },
  'pds-2': { text: 'Upgraded PDS: Space Cannon 5 and it can fire at ships in adjacent systems.' },
  'space-dock-2': {
    text: "Upgraded space dock: Production equal to the planet's resources + 4. Up to 3 fighters in the system don't count against capacity.",
  },
  'war-sun': {
    text: "Lets you build war suns: combat 3 (x3), move 2, capacity 6, Sustain Damage and Bombardment 3 (x3). Other players' units in its system lose Planetary Shield.",
  },
};
