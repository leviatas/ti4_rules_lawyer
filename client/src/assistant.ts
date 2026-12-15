import { rolesOf } from './lib';
import type { Faction, Interaction } from './types';

// Asistente de acciones: arma la secuencia de pasos de una acción y reparte los
// efectos de la mesa entre "vos", "el rival" y "terceros", según los roles de
// cada efecto (ver server/src/types.ts).

export type ActionKind = 'attack' | 'move' | 'strategy' | 'agenda';

export const ACTION_LABEL: Record<ActionKind, string> = {
  attack: 'Atacar / invadir',
  move: 'Mover / activar',
  strategy: 'Strategy card',
  agenda: 'Agenda phase',
};

export const STRATEGY_CARDS = [
  { id: 'card.leadership', label: '1 · Leadership' },
  { id: 'card.diplomacy', label: '2 · Diplomacy' },
  { id: 'card.politics', label: '3 · Politics' },
  { id: 'card.construction', label: '4 · Construction' },
  { id: 'card.trade', label: '5 · Trade' },
  { id: 'card.warfare', label: '6 · Warfare' },
  { id: 'card.technology', label: '7 · Technology' },
  { id: 'card.imperial', label: '8 · Imperial' },
];

export interface AssistantInput {
  kind: ActionKind;
  me: Faction;
  table: Faction[];
  target?: Faction;
  spaceCombat: boolean;
  invasion: boolean;
  card: string;
}

export interface StepPlan {
  stepId: string;
  mine: Interaction[];
  theirs: Interaction[];
  others: Interaction[];
  promissory: Interaction[];
}

export interface SectionPlan {
  title: string;
  steps: StepPlan[];
}

const ANY_TIME = { title: 'En cualquier momento', steps: ['concept.action-cards'] };

function sections(input: AssistantInput): { title: string; steps: string[] }[] {
  switch (input.kind) {
    case 'attack':
      return [
        { title: 'Activation', steps: ['tactical.activation'] },
        { title: 'Movement', steps: ['tactical.movement', 'concept.adjacency', 'concept.anomalies'] },
        { title: 'Space Cannon Offense', steps: ['tactical.space-cannon-offense'] },
        ...(input.spaceCombat
          ? [
              {
                title: 'Space combat',
                steps: [
                  'space-combat.start',
                  'space-combat.afb',
                  'space-combat.round-start',
                  'space-combat.rolls',
                  'space-combat.hits',
                  'space-combat.round-end',
                  'combat.end',
                ],
              },
            ]
          : []),
        ...(input.invasion
          ? [
              {
                title: 'Invasion',
                steps: [
                  'invasion.bombardment',
                  'invasion.commit',
                  'invasion.space-cannon-defense',
                  'ground-combat.start',
                  'ground-combat.round-start',
                  'ground-combat.rolls',
                  'ground-combat.round-end',
                  ...(input.spaceCombat ? [] : ['combat.end']),
                  'invasion.control',
                ],
              },
            ]
          : []),
        { title: 'Production y cierre', steps: ['tactical.production', 'tactical.end'] },
        ANY_TIME,
      ];
    case 'move':
      return [
        { title: 'Activation', steps: ['tactical.activation'] },
        { title: 'Movement', steps: ['tactical.movement', 'concept.adjacency', 'concept.anomalies', 'concept.capacity'] },
        { title: 'Space Cannon Offense', steps: ['tactical.space-cannon-offense'] },
        { title: 'Production y cierre', steps: ['tactical.production', 'tactical.end'] },
        ANY_TIME,
      ];
    case 'strategy':
      return [{ title: 'Strategic action', steps: ['action.strategic', input.card] }, ANY_TIME];
    case 'agenda':
      return [{ title: 'Cada agenda', steps: ['agenda.reveal', 'agenda.vote', 'agenda.resolve'] }];
  }
}

function on(faction: Faction, stepId: string) {
  return faction.abilities.filter((a) => a.appliesTo.includes(stepId));
}

function toInteraction(faction: Faction, ability: Faction['abilities'][number], stepId: string, holder?: string): Interaction {
  return { faction, ability, note: ability.notes?.[stepId], holder };
}

/** Arma el plan paso a paso de una acción para la mesa dada. */
export function buildPlan(input: AssistantInput): SectionPlan[] {
  const { me, target, table, kind } = input;
  const tactical = kind === 'attack' || kind === 'move';
  const bystanders = table.filter((f) => f.id !== me.id && f.id !== target?.id);

  const plan = (stepId: string): StepPlan => {
    const step: StepPlan = { stepId, mine: [], theirs: [], others: [], promissory: [] };

    if (tactical) {
      // En una tactical action importa quién actúa y quién la recibe.
      for (const a of on(me, stepId)) {
        if (a.kind !== 'promissory' && rolesOf(a, stepId).includes('actor')) step.mine.push(toInteraction(me, a, stepId));
      }
      if (target) {
        for (const a of on(target, stepId)) {
          if (a.kind !== 'promissory' && rolesOf(a, stepId).includes('defender')) step.theirs.push(toInteraction(target, a, stepId));
        }
      }
      for (const f of bystanders) {
        for (const a of on(f, stepId)) {
          if (a.kind !== 'promissory' && rolesOf(a, stepId).includes('others')) step.others.push(toInteraction(f, a, stepId));
        }
      }
      // Los promissory notes los usa quien los tiene, que nunca es su dueño.
      for (const f of table) {
        for (const a of on(f, stepId)) {
          if (a.kind !== 'promissory') continue;
          const roles = rolesOf(a, stepId);
          const who: string[] = [];
          if (roles.includes('actor') && f.id !== me.id) who.push('vos');
          if (roles.includes('defender') && target && f.id !== target.id) who.push(target.shortName);
          if (roles.includes('others') && bystanders.some((b) => b.id !== f.id)) who.push('otro jugador');
          if (who.length) step.promissory.push(toInteraction(f, a, stepId, `Si lo tiene ${who.join(' o ')}.`));
        }
      }
    } else {
      // Strategy cards y agenda: participa toda la mesa.
      for (const a of on(me, stepId)) {
        if (a.kind !== 'promissory') step.mine.push(toInteraction(me, a, stepId));
      }
      for (const f of table) {
        if (f.id === me.id) continue;
        for (const a of on(f, stepId)) {
          if (a.kind !== 'promissory') step.others.push(toInteraction(f, a, stepId));
        }
      }
      for (const f of table) {
        for (const a of on(f, stepId)) {
          if (a.kind === 'promissory') {
            step.promissory.push(toInteraction(f, a, stepId, `Lo usa quien lo tenga (no ${f.shortName}).`));
          }
        }
      }
    }
    return step;
  };

  return sections(input).map((s) => ({ title: s.title, steps: s.steps.map(plan) }));
}

export function countEffects(plan: SectionPlan[]) {
  const total = { mine: 0, theirs: 0, others: 0, promissory: 0 };
  for (const s of plan) {
    for (const st of s.steps) {
      total.mine += st.mine.length;
      total.theirs += st.theirs.length;
      total.others += st.others.length;
      total.promissory += st.promissory.length;
    }
  }
  return total;
}
