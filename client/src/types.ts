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

export type AbilityKind =
  | 'ability'
  | 'setup'
  | 'unit'
  | 'tech'
  | 'flagship'
  | 'mech'
  | 'agent'
  | 'commander'
  | 'hero'
  | 'promissory';

export type Role = 'actor' | 'defender' | 'others';

export interface FactionAbility {
  id: string;
  name: string;
  kind: AbilityKind;
  text: string;
  appliesTo: string[];
  roles?: Role[];
  /** Roles distintos para un paso puntual (pisa a `roles` en ese paso). */
  stepRoles?: Record<string, Role[]>;
  unlock?: string;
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

/** Un efecto de una facción en juego, ubicado en un paso concreto. */
export interface Interaction {
  faction: Faction;
  ability: FactionAbility;
  /** Nota del efecto para este paso puntual. */
  note?: string;
  /** Para pagarés: quién lo puede estar usando. */
  holder?: string;
}
