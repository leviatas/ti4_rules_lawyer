import type { Expansion, Role, TechColor, Technology } from '../types.js';

// Technologies que no son de facción (juego base, Prophecy of Kings y las
// revisiones del Codex). Resúmenes propios en castellano: ante la duda vale la
// carta. `appliesTo` usa los ids de pasos de rules.ts, igual que las facciones:
// cuando un jugador la tiene, el efecto aparece en ese paso.

const ACTOR: Role[] = ['actor'];
const DEFENDER: Role[] = ['defender'];

type Extra = Partial<Pick<Technology, 'roles' | 'stepRoles' | 'notes' | 'variant'>>;

function tech(
  id: string,
  name: string,
  color: Technology['color'],
  prereqs: string,
  expansion: Expansion,
  text: string,
  appliesTo: string[],
  extra: Extra = {},
): Technology {
  const COLORS: Record<string, TechColor> = { G: 'biotic', B: 'propulsion', Y: 'cybernetic', R: 'warfare' };
  return { id, name, color, prereqs: [...prereqs].map((c) => COLORS[c]), expansion, text, appliesTo, ...extra };
}

export const technologies: Technology[] = [
  // ───── Biotic (verde) ─────
  tech('neural-motivator', 'Neural Motivator', 'biotic', '', 'base',
    'En la status phase robás 2 action cards en lugar de 1.',
    ['status.draw-action-cards']),
  tech('psychoarchaeology', 'Psychoarchaeology', 'biotic', '', 'pok',
    'Podés usar la especialidad tecnológica de tus planetas sin agotarlos, aunque ya estén agotados. Durante la action phase podés agotar planetas tuyos con especialidad tecnológica para ganar 1 trade good por cada uno.',
    ['concept.technology', 'action.turn'], { roles: ACTOR }),
  tech('dacxive-animators', 'Dacxive Animators', 'biotic', 'G', 'base',
    'Después de ganar un ground combat, podés poner 1 infantry de tus reinforcements en ese planeta.',
    ['combat.end']),
  tech('bio-stims', 'Bio-Stims', 'biotic', 'G', 'pok',
    'Al final de tu turno podés agotarla para preparar 1 planeta tuyo con especialidad tecnológica o 1 de tus otras technologies.',
    ['action.turn'], { roles: ACTOR }),
  tech('hyper-metabolism', 'Hyper Metabolism', 'biotic', 'GG', 'base',
    'En la status phase ganás 3 command tokens en lugar de 2.',
    ['status.gain-tokens']),
  tech('x89', 'X-89 Bacterial Weapon', 'biotic', 'GGG', 'base',
    'ACCIÓN: agotala y elegí un planeta en un sistema donde tengas ships con Bombardment; se destruye toda la infantry de ese planeta.',
    ['action.component'], {
      roles: ACTOR,
      variant: {
        expansion: 'codex',
        name: 'X-89 Bacterial Weapon ΩΩ',
        text: 'Se duplican los hits que producen tus tiradas de Bombardment y de ground combat. Cada planeta contra el que usás Bombardment queda agotado.',
        appliesTo: ['invasion.bombardment', 'ground-combat.rolls'],
      },
    }),

  // ───── Propulsion (azul) ─────
  tech('antimass-deflectors', 'Antimass Deflectors', 'propulsion', '', 'base',
    'Tus ships pueden entrar en asteroid fields y atravesarlos. Cuando otro jugador usa Space Cannon contra tus units, cada dado tiene -1.',
    ['tactical.movement', 'concept.anomalies', 'tactical.space-cannon-offense', 'invasion.space-cannon-defense'], {
      stepRoles: { 'tactical.space-cannon-offense': ACTOR, 'invasion.space-cannon-defense': ACTOR },
    }),
  tech('dark-energy-tap', 'Dark Energy Tap', 'propulsion', '', 'pok',
    'Después de una tactical action en un sistema con frontier token, si tenés ships ahí, lo explorás. Tus ships pueden retirarse a sistemas adyacentes sin units de otros jugadores aunque no tengas nada ahí.',
    ['tactical.end', 'space-combat.round-end', 'concept.exploration']),
  tech('gravity-drive', 'Gravity Drive', 'propulsion', 'B', 'base',
    'Después de activar un sistema, 1 de tus ships tiene +1 de move durante esa tactical action.',
    ['tactical.movement'], { roles: ACTOR }),
  tech('sling-relay', 'Sling Relay', 'propulsion', 'B', 'pok',
    'ACCIÓN: agotala para producir 1 ship en cualquier sistema con uno de tus space docks.',
    ['action.component'], { roles: ACTOR }),
  tech('fleet-logistics', 'Fleet Logistics', 'propulsion', 'BB', 'base',
    'En cada uno de tus turnos de la action phase podés hacer 2 acciones en lugar de 1.',
    ['action.turn'], { roles: ACTOR }),
  tech('light-wave-deflector', 'Light/Wave Deflector', 'propulsion', 'BBB', 'base',
    'Tus ships pueden atravesar sistemas con ships de otros jugadores.',
    ['tactical.movement'], { roles: ACTOR }),

  // ───── Cybernetic (amarillo) ─────
  tech('sarween-tools', 'Sarween Tools', 'cybernetic', '', 'base',
    'Cuando usás Production, el costo total de lo que producís baja en 1.',
    ['tactical.production', 'card.construction', 'card.warfare']),
  tech('scanlink-drone-network', 'Scanlink Drone Network', 'cybernetic', '', 'pok',
    'Cuando activás un sistema, podés explorar 1 planeta de ese sistema donde tengas units.',
    ['tactical.activation'], { roles: ACTOR }),
  tech('graviton-laser-system', 'Graviton Laser System', 'cybernetic', 'Y', 'base',
    'Antes de que tus units usen Space Cannon podés agotarla: los hits que produzcan van a ships que no sean fighters, si se puede.',
    ['tactical.space-cannon-offense', 'invasion.space-cannon-defense']),
  tech('predictive-intelligence', 'Predictive Intelligence', 'cybernetic', 'Y', 'pok',
    'Al final de tu turno podés agotarla para redistribuir tus command tokens. En la agenda phase podés emitir 3 votes extra; si lo hacés y no sale el resultado que votaste, se agota.',
    ['action.turn', 'agenda.vote'], { stepRoles: { 'action.turn': ACTOR } }),
  tech('transit-diodes', 'Transit Diodes', 'cybernetic', 'YY', 'base',
    'Al inicio de tu turno en la action phase podés agotarla: sacás hasta 4 de tus ground forces del tablero y las ponés en planetas que controles.',
    ['action.turn'], { roles: ACTOR }),
  tech('integrated-economy', 'Integrated Economy', 'cybernetic', 'YYY', 'base',
    'Después de ganar el control de un planeta, podés producir ahí units cuyo costo total no supere los resources de ese planeta.',
    ['invasion.control'], { roles: ACTOR }),

  // ───── Warfare (rojo) ─────
  tech('plasma-scoring', 'Plasma Scoring', 'warfare', '', 'base',
    'Cuando tus units usan Bombardment o Space Cannon, una de ellas tira 1 dado extra.',
    ['tactical.space-cannon-offense', 'invasion.bombardment', 'invasion.space-cannon-defense']),
  tech('ai-development-algorithm', 'AI Development Algorithm', 'warfare', '', 'pok',
    'Al investigar una unit upgrade podés agotarla para ignorar 1 prerrequisito. Al usar Production podés agotarla para bajar el costo total en tantos como unit upgrades tengas.',
    ['concept.technology', 'card.technology', 'tactical.production']),
  tech('magen-defense-grid', 'Magen Defense Grid', 'warfare', 'R', 'base',
    'Al inicio de una ronda de ground combat en un planeta donde tengas units con Planetary Shield, podés agotarla: tu rival no tira dados esa ronda.',
    ['ground-combat.round-start'], {
      roles: DEFENDER,
      variant: {
        expansion: 'codex',
        name: 'Magen Defense Grid ΩΩ',
        text: 'Cuando cualquier jugador activa un sistema con structures tuyas, ponés 1 infantry de tus reinforcements junto a cada una. Al inicio de un ground combat en un planeta con structures tuyas, producís 1 hit y se lo asignás a una ground force rival.',
        appliesTo: ['tactical.activation', 'ground-combat.start'],
      },
    }),
  tech('self-assembly-routines', 'Self-Assembly Routines', 'warfare', 'R', 'pok',
    'Después de usar Production podés agotarla para poner 1 mech en un planeta tuyo de ese sistema. Cuando te destruyen un mech, ganás 1 trade good.',
    ['tactical.production', 'combat.end']),
  tech('duranium-armor', 'Duranium Armor', 'warfare', 'RR', 'base',
    'En cada ronda de combate, después de asignar hits, reparás 1 unit dañada que no haya usado Sustain Damage en esa ronda.',
    ['space-combat.hits', 'ground-combat.rolls']),
  tech('assault-cannon', 'Assault Cannon', 'warfare', 'RRR', 'base',
    'Al inicio de un space combat donde tengas 3 o más ships que no sean fighters, tu rival destruye 1 de sus ships que no sea fighter.',
    ['space-combat.start']),

  // ───── Unit upgrades ─────
  tech('carrier-2', 'Carrier II', 'unit', 'BB', 'base',
    'Carrier mejorado: move 2 y capacity 6.',
    ['tactical.movement', 'concept.capacity'], { stepRoles: { 'tactical.movement': ACTOR } }),
  tech('cruiser-2', 'Cruiser II', 'unit', 'GYR', 'base',
    'Cruiser mejorado: combat 6, move 3 y capacity 1.',
    ['space-combat.rolls', 'tactical.movement'], { stepRoles: { 'tactical.movement': ACTOR } }),
  tech('destroyer-2', 'Destroyer II', 'unit', 'RR', 'base',
    'Destroyer mejorado: combat 8 y Anti-Fighter Barrage 6 (x3).',
    ['space-combat.afb', 'space-combat.rolls']),
  tech('dreadnought-2', 'Dreadnought II', 'unit', 'BBY', 'base',
    'Dreadnought mejorado: move 2. Además, la action card Direct Hit no lo puede destruir.',
    ['tactical.movement', 'space-combat.hits'], { stepRoles: { 'tactical.movement': ACTOR } }),
  tech('fighter-2', 'Fighter II', 'unit', 'GB', 'base',
    'Fighter mejorado: combat 8 y move 2; puede moverse sin que lo transporten. Los fighters que superen la capacity cuentan contra tu fleet pool.',
    ['tactical.movement', 'concept.capacity', 'concept.fleet-pool', 'space-combat.rolls']),
  tech('infantry-2', 'Infantry II', 'unit', 'GG', 'base',
    'Infantry mejorada: combat 7. Cuando se destruye, tirá 1 dado: con 6 o más va a esta carta, y al inicio de tu próximo turno vuelve a un planeta de tu home system.',
    ['ground-combat.rolls', 'action.turn'], { stepRoles: { 'action.turn': ACTOR } }),
  tech('pds-2', 'PDS II', 'unit', 'RY', 'base',
    'PDS mejorado: Space Cannon 5 y puede disparar a ships de sistemas adyacentes.',
    ['tactical.space-cannon-offense', 'invasion.space-cannon-defense']),
  tech('space-dock-2', 'Space Dock II', 'unit', 'YY', 'base',
    'Space dock mejorado: Production igual a los resources del planeta + 4. Hasta 3 fighters en el sistema no cuentan para la capacity.',
    ['tactical.production', 'concept.capacity']),
  tech('war-sun', 'War Sun', 'unit', 'RRRY', 'base',
    'Habilita construir war suns: combat 3 (x3), move 2, capacity 6, Sustain Damage y Bombardment 3 (x3). Las units de otros jugadores en su sistema pierden Planetary Shield.',
    ['invasion.bombardment', 'space-combat.rolls', 'tactical.production']),
];
