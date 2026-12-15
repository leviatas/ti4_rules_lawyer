// Modelo del reglamento vivo.
//
// El reglamento base se arma con capítulos que contienen pasos ("steps"). Cada
// paso tiene un id estable (ej. "space-combat.rolls"): las habilidades de
// facción apuntan a esos ids en `appliesTo`, y el cliente las muestra como
// llamadas dentro del paso correspondiente cuando la facción está en juego.
//
// Mantener sincronizado con client/src/types.ts.

export type Expansion = 'base' | 'pok' | 'codex';

export interface RuleStep {
  id: string;
  title: string;
  /** Párrafos del resumen de la regla (redacción propia, no texto oficial). */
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
  /** Resumen de la habilidad. Siempre verificar contra la hoja de facción. */
  text: string;
  /** Ids de RuleStep donde esta habilidad modifica o se dispara. */
  appliesTo: string[];
  /** Nota opcional sobre cómo interactúa en un paso puntual (por id de paso). */
  notes?: Record<string, string>;
}

export interface Faction {
  id: string;
  name: string;
  shortName: string;
  expansion: Expansion;
  /** Color de acento para las llamadas en la UI. */
  color: string;
  commodities: number;
  abilities: FactionAbility[];
}
