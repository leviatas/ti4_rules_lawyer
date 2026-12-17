import type { GameState } from './game';
import type { Expansion, Faction, FactionAbility, RuleChapter, TechColor, Technology } from './types';

// Arma el contenido que se ve según las expansiones elegidas y las technologies
// de cada jugador. El servidor manda todo; acá se filtra.

/** Expansiones que se pueden apagar (el juego base va siempre). `requires`: sin esa expansión no se puede jugar. */
export const OPTIONAL_EXPANSIONS: { id: Expansion; label: string; requires?: Expansion }[] = [
  { id: 'pok', label: 'Prophecy of Kings' },
  { id: 'codex', label: 'Codex' },
  { id: 'te', label: "Thunder's Edge", requires: 'pok' },
];

export const DEFAULT_EXPANSIONS: Expansion[] = ['pok', 'codex'];

/** Las expansiones elegidas que se pueden jugar: saca las que dependen de una apagada (Thunder's Edge sin PoK). */
export function activeExpansions(selected: Expansion[]): Expansion[] {
  return selected.filter((id) => {
    const requires = OPTIONAL_EXPANSIONS.find((x) => x.id === id)?.requires;
    return !requires || selected.includes(requires);
  });
}

export function hasExpansion(enabled: Expansion[], expansion?: Expansion): boolean {
  return !expansion || expansion === 'base' || enabled.includes(expansion);
}

/** Componentes que llegaron con Prophecy of Kings: mechs y líderes. */
const POK_KINDS = new Set<FactionAbility['kind']>(['mech', 'agent', 'commander', 'hero']);

/** Saca los pasos de expansiones apagadas y aplica las variantes (cartas revisadas). */
export function rulesFor(rules: RuleChapter[], enabled: Expansion[]): RuleChapter[] {
  return rules.map((chapter) => ({
    ...chapter,
    steps: chapter.steps
      .filter((step) => hasExpansion(enabled, step.expansion))
      .map((step) => (step.variant && enabled.includes(step.variant.expansion) ? { ...step, text: step.variant.text } : step)),
  }));
}

function abilityEnabled(ability: FactionAbility, enabled: Expansion[]): boolean {
  return (
    hasExpansion(enabled, ability.expansion) &&
    !(ability.replacedIn && enabled.includes(ability.replacedIn)) &&
    !(POK_KINDS.has(ability.kind) && !enabled.includes('pok'))
  );
}

/**
 * Facciones de las expansiones activas, sin los componentes de expansiones apagadas.
 * Las facciones de Codex y Thunder's Edge usan líderes y mechs: necesitan PoK.
 */
export function factionsFor(factions: Faction[], enabled: Expansion[]): Faction[] {
  return factions
    .filter((f) => hasExpansion(enabled, f.expansion) && (f.expansion === 'base' || enabled.includes('pok')))
    .map((f) => ({ ...f, abilities: f.abilities.filter((a) => abilityEnabled(a, enabled)) }));
}

/** Technologies genéricas de las expansiones activas, con la versión revisada si corresponde. */
export function techsFor(techs: Technology[], enabled: Expansion[]): Technology[] {
  return techs
    .filter((tech) => hasExpansion(enabled, tech.expansion))
    .map((tech) =>
      tech.variant && enabled.includes(tech.variant.expansion)
        ? { ...tech, name: tech.variant.name, text: tech.variant.text, appliesTo: tech.variant.appliesTo }
        : tech,
    );
}

/** Componentes que un jugador tiene que conseguir durante la partida. */
export function isGained(ability: FactionAbility): boolean {
  return ability.kind === 'tech' || ability.kind === 'breakthrough';
}

export function techAsAbility(tech: Technology): FactionAbility {
  return {
    id: `tech.${tech.id}`,
    name: tech.name,
    kind: 'tech',
    text: tech.text,
    appliesTo: tech.appliesTo,
    ...(tech.roles ? { roles: tech.roles } : {}),
    ...(tech.stepRoles ? { stepRoles: tech.stepRoles } : {}),
    ...(tech.notes ? { notes: tech.notes } : {}),
  };
}

/**
 * La facción como está en esta partida: con "a medida que se investigan", las
 * technologies de facción y el breakthrough sólo cuentan si el jugador ya los
 * tiene; las technologies genéricas que tenga se suman como efectos propios.
 */
/** Commanders y heroes: se desbloquean durante la partida (y el hero se purga al usarse). */
export function isLeader(ability: FactionAbility): boolean {
  return ability.kind === 'commander' || ability.kind === 'hero';
}

/** Si un commander o hero cuenta para las reglas según lo que se marcó en Partida. */
export function leaderActive(ability: FactionAbility, factionId: string, game: GameState): boolean {
  const state = game.leaders[factionId]?.[ability.id];
  if (state === 'purged') return false;
  return game.leaderMode === 'all' || state === 'unlocked';
}

export function inPlay(faction: Faction, game: GameState, techs: Map<string, Technology>): Faction {
  const owned = game.techs[faction.id] ?? [];
  const own = faction.abilities.filter(
    (a) => (game.techMode === 'all' || !isGained(a) || owned.includes(a.id)) && (!isLeader(a) || leaderActive(a, faction.id, game)),
  );
  const generic = owned.flatMap((id) => {
    const tech = techs.get(id);
    return tech ? [techAsAbility(tech)] : [];
  });
  return { ...faction, abilities: [...own, ...generic] };
}

export const TECH_COLORS: (TechColor | 'unit')[] = ['biotic', 'propulsion', 'cybernetic', 'warfare', 'unit'];

export const TECH_COLOR_HEX: Record<TechColor | 'unit', string> = {
  biotic: '#43a047',
  propulsion: '#1e88e5',
  cybernetic: '#fdd835',
  warfare: '#e53935',
  unit: '#9e9e9e',
};

/** Fases donde se dispara un efecto, según los pasos a los que apunta. */
export function phasesOf(appliesTo: string[]): ('strategy' | 'action' | 'status' | 'agenda')[] {
  const phases = new Set<'strategy' | 'action' | 'status' | 'agenda'>();
  for (const id of appliesTo) {
    const prefix = id.split('.')[0];
    if (prefix === 'strategy') phases.add('strategy');
    else if (prefix === 'status') phases.add('status');
    else if (prefix === 'agenda') phases.add('agenda');
    else if (prefix !== 'concept' && prefix !== 'setup') phases.add('action');
  }
  return (['strategy', 'action', 'status', 'agenda'] as const).filter((p) => phases.has(p));
}
