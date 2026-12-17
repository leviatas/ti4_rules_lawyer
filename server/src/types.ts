// Modelo del reglamento vivo.
//
// El reglamento base se arma con capítulos que contienen pasos ("steps"). Cada
// paso tiene un id estable (ej. "space-combat.rolls"): los efectos de facción
// apuntan a esos ids en `appliesTo`, y el cliente los muestra dentro del paso
// correspondiente cuando la facción está en juego.
//
// Mantener sincronizado con client/src/types.ts.

/** El juego base siempre está; Prophecy of Kings, Codex y Thunder's Edge se pueden apagar (Thunder's Edge necesita PoK). */
export type Expansion = 'base' | 'pok' | 'codex' | 'te';

export interface RuleStep {
  id: string;
  title: string;
  /** Párrafos del resumen de la regla (redacción propia, no texto oficial). */
  text: string[];
  /** El paso sólo existe con esta expansión activa. */
  expansion?: Expansion;
  /** Con esta expansión activa, el texto cambia (ej. cartas revisadas en Thunder's Edge). */
  variant?: { expansion: Expansion; text: string[] };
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
  | 'promissory'
  | 'breakthrough';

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
  /** Sólo existe con esta expansión activa (ej. breakthroughs de Thunder's Edge). */
  expansion?: Expansion;
  /** Deja de existir con esta expansión activa (ej. la tech de Keleres que Thunder's Edge convierte en breakthrough). */
  replacedIn?: Expansion;
}

export type TechColor = 'biotic' | 'propulsion' | 'cybernetic' | 'warfare';

/** Technology que no es de facción: se le asigna a un jugador cuando la consigue. */
export interface Technology {
  id: string;
  /** Nombre del componente, en inglés en todos los idiomas. */
  name: string;
  /** 'unit' para las unit upgrades. */
  color: TechColor | 'unit';
  prereqs: TechColor[];
  expansion: Expansion;
  text: string;
  appliesTo: string[];
  roles?: Role[];
  stepRoles?: Record<string, Role[]>;
  notes?: Record<string, string>;
  /** Versión revisada (Codex) que reemplaza al texto cuando esa expansión está activa. */
  variant?: { expansion: Expansion; name: string; text: string; appliesTo: string[] };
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

// ───── Mapa y draft ─────

export type PlanetTrait = 'cultural' | 'hazardous' | 'industrial';

export interface Planet {
  /** Nombre del componente, en inglés en todos los idiomas. */
  name: string;
  resources: number;
  influence: number;
  trait?: PlanetTrait;
  /** Segundo trait (algunos planetas de Thunder's Edge tienen dos). */
  trait2?: PlanetTrait;
  /** Especialidad tecnológica. */
  tech?: TechColor;
  legendary?: boolean;
  /** Space station (Thunder's Edge): no admite ground forces y suma 1 al commodity value de quien la controla. */
  station?: boolean;
}

export type Anomaly = 'asteroid-field' | 'gravity-rift' | 'nebula' | 'supernova' | 'entropic-scar';

/** Sistema que se puede repartir en un draft (no incluye home systems, Mecatol Rex ni hyperlanes). */
export interface SystemTile {
  /** Número impreso en la loseta. */
  id: number;
  expansion: Expansion;
  planets: Planet[];
  wormhole?: 'alpha' | 'beta';
  anomaly?: Anomaly;
  /** Segunda anomaly del mismo sistema (ej. The Watchtower). */
  anomaly2?: Anomaly;
}

// ───── Twilight's Fall ─────

export type TfUnitType = 'infantry' | 'mech' | 'fighter' | 'destroyer' | 'cruiser' | 'carrier' | 'dreadnought' | 'warsun' | 'pds' | 'spacedock' | 'flagship';

/** Valores de una unit (los que no tiene, no van). `afb`, `bombard` y `spaceCannon`: [pega con, dados]. */
export interface TfUnitStats {
  cost?: number;
  combat?: number;
  dice?: number;
  move?: number;
  capacity?: number;
  sustain?: boolean;
  afb?: [number, number];
  bombard?: [number, number];
  spaceCannon?: [number, number];
  production?: number;
  shield?: boolean;
}

/** Ability de Twilight's Fall (las "technologies" del modo): tiene color como una technology. */
export interface TfAbility {
  id: string;
  name: string;
  color: TechColor;
  /** Facción de la que viene (ids de factions.ts), para el ícono. */
  faction: string | null;
  text: string;
}

/** Genome: el agent de cada facción, reconvertido en Twilight's Fall. */
export interface TfGenome {
  id: string;
  name: string;
  title?: string;
  faction: string | null;
  text: string;
}

export interface TfUnit {
  id: string;
  name: string;
  type: TfUnitType;
  faction?: string | null;
  stats: TfUnitStats;
  text?: string;
}

/** Mahact king: commodities, flagship y mech. */
export interface TfKing {
  id: string;
  name: string;
  shortName: string;
  commodities: number;
  flagship: TfUnit;
  mech: TfUnit;
}

/** Home system y starting fleet de una facción (se draftean por separado). */
export interface TfHome {
  faction: string;
  planets: { name: string; resources: number; influence: number }[];
  /** [unit, cantidad]. */
  fleet: [TfUnitType, number][];
}

export interface TwilightContent {
  abilities: TfAbility[];
  genomes: TfGenome[];
  units: TfUnit[];
  kings: TfKing[];
  homes: TfHome[];
}
