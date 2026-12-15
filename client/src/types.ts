// Espejo de server/src/types.ts: mantener sincronizados.

export type Expansion = 'base' | 'pok' | 'codex';

export interface RuleStep {
  id: string;
  title: string;
  text: string[];
}

export interface RuleChapter {
  id: string;
  title: string;
  intro?: string;
  steps: RuleStep[];
}

export type AbilityKind = 'ability' | 'unit' | 'setup';

export interface FactionAbility {
  id: string;
  name: string;
  kind: AbilityKind;
  text: string;
  appliesTo: string[];
  notes?: Record<string, string>;
}

export interface Faction {
  id: string;
  name: string;
  shortName: string;
  expansion: Expansion;
  color: string;
  commodities: number;
  abilities: FactionAbility[];
}

/** Una habilidad de una facción en juego, ubicada en un paso concreto. */
export interface Interaction {
  faction: Faction;
  ability: FactionAbility;
  note?: string;
}
