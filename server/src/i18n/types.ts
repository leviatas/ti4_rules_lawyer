// Traducción del contenido a otro idioma. El castellano es la base (rules.ts y
// factions.ts): las traducciones sólo cambian textos, por id; la estructura
// (appliesTo, roles, kind…) es una sola para todos los idiomas.
//
// `npm run check` verifica que cada idioma cubra todos los textos.

export interface RulesTranslation {
  chapters: Record<string, { title: string; intro?: string }>;
  /** `variant` es obligatorio si el paso base tiene variante (misma cantidad de párrafos). */
  steps: Record<string, { title: string; text: string[]; variant?: string[] }>;
}

export interface AbilityTranslation {
  /** Sólo si el nombre base tiene algo en castellano. */
  name?: string;
  text: string;
  /** Obligatorio si la habilidad tiene `unlock` (salvo el de héroe genérico). */
  unlock?: string;
  /** Mismas claves que `notes` en la base. */
  notes?: Record<string, string>;
}

export interface FactionsTranslation {
  /** Condición genérica de desbloqueo de los heroes. */
  heroUnlock: string;
  abilities: Record<string, AbilityTranslation>;
}

export interface TechTranslation {
  text: string;
  notes?: Record<string, string>;
  /** Obligatorio si la technology tiene `variant`. */
  variantText?: string;
}

export type TechsTranslation = Record<string, TechTranslation>;

/** Twilight's Fall: textos por id (los nombres quedan en inglés). */
export interface TwilightTranslation {
  abilities: Record<string, string>;
  genomes: Record<string, string>;
  units: Record<string, string>;
  kings: Record<string, { flagship: string; mech: string }>;
}
