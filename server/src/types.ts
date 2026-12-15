// Modelo del reglamento vivo.
//
// El reglamento base se arma con capítulos que contienen pasos ("steps"). Cada
// paso tiene un id estable (ej. "space-combat.rolls"): los efectos de facción
// apuntan a esos ids en `appliesTo`, y el cliente los muestra dentro del paso
// correspondiente cuando la facción está en juego.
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

/**
 * Quién puede usar el efecto durante una acción:
 * - actor: la facción dueña es la que hace la acción (activa, ataca, vota primero…).
 * - defender: la facción dueña recibe la acción (le activan el sistema, la atacan).
 * - others: un tercero de la mesa que no participa (agentes, cañones a distancia…).
 *
 * En los pagarés el rol es el de **quien tiene el pagaré**, que nunca es la
 * facción dueña. Sin `roles`, se asume ['actor', 'defender'].
 */
export type Role = 'actor' | 'defender' | 'others';

export interface FactionAbility {
  id: string;
  name: string;
  kind: AbilityKind;
  /** Resumen del efecto. Siempre verificar contra el componente real. */
  text: string;
  /** Ids de RuleStep donde este efecto modifica o se dispara. */
  appliesTo: string[];
  roles?: Role[];
  /** Roles distintos para un paso puntual (pisa a `roles` en ese paso). */
  stepRoles?: Record<string, Role[]>;
  /** Condición para desbloquear (comandantes y héroes). */
  unlock?: string;
  /** Aclaración sobre cómo cambia la regla en un paso puntual (por id de paso). */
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
