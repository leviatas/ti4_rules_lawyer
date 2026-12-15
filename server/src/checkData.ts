import { factions } from './data/factions.js';
import { rules } from './data/rules.js';
import { technologies } from './data/technologies.js';
import { LANGS, validateTranslations } from './i18n/index.js';

const VALID_ROLES = new Set(['actor', 'defender', 'others']);

/**
 * Valida la integridad del contenido: ids únicos y que cada `appliesTo` y cada
 * clave de `notes` apunte a un paso que existe, y que cada idioma traduzca
 * todos los textos. Devuelve la lista de errores.
 */
export function validateData(): string[] {
  const errors: string[] = [];
  const stepIds = new Set<string>();

  for (const chapter of rules) {
    for (const step of chapter.steps) {
      if (stepIds.has(step.id)) errors.push(`Paso duplicado: ${step.id}`);
      stepIds.add(step.id);
    }
  }

  const factionIds = new Set<string>();
  const abilityIds = new Set<string>();
  for (const faction of factions) {
    if (factionIds.has(faction.id)) errors.push(`Facción duplicada: ${faction.id}`);
    factionIds.add(faction.id);
    for (const ability of faction.abilities) {
      if (abilityIds.has(ability.id)) errors.push(`Habilidad duplicada: ${ability.id}`);
      abilityIds.add(ability.id);
      if (ability.appliesTo.length === 0) errors.push(`${ability.id} no aplica a ningún paso`);
      for (const ref of ability.appliesTo) {
        if (!stepIds.has(ref)) errors.push(`${ability.id} apunta a un paso inexistente: ${ref}`);
      }
      for (const role of ability.roles ?? []) {
        if (!VALID_ROLES.has(role)) errors.push(`${ability.id} tiene un rol inválido: ${role}`);
      }
      if ((ability.kind === 'commander' || ability.kind === 'hero') && !ability.unlock) {
        errors.push(`${ability.id} es un líder desbloqueable sin condición de desbloqueo`);
      }
      for (const [ref, roles] of Object.entries(ability.stepRoles ?? {})) {
        if (!ability.appliesTo.includes(ref)) errors.push(`${ability.id} tiene stepRoles para ${ref}, que no está en appliesTo`);
        for (const role of roles) if (!VALID_ROLES.has(role)) errors.push(`${ability.id} tiene un rol inválido: ${role}`);
      }
      for (const ref of Object.keys(ability.notes ?? {})) {
        if (!ability.appliesTo.includes(ref)) errors.push(`${ability.id} tiene una nota para ${ref}, que no está en appliesTo`);
      }
    }
  }
  const techIds = new Set<string>();
  for (const tech of technologies) {
    if (techIds.has(tech.id)) errors.push(`Technology duplicada: ${tech.id}`);
    techIds.add(tech.id);
    const refs = [...tech.appliesTo, ...(tech.variant?.appliesTo ?? [])];
    if (tech.appliesTo.length === 0) errors.push(`${tech.id} no aplica a ningún paso`);
    for (const ref of refs) if (!stepIds.has(ref)) errors.push(`${tech.id} apunta a un paso inexistente: ${ref}`);
    for (const role of [...(tech.roles ?? []), ...Object.values(tech.stepRoles ?? {}).flat()]) {
      if (!VALID_ROLES.has(role)) errors.push(`${tech.id} tiene un rol inválido: ${role}`);
    }
    for (const ref of [...Object.keys(tech.stepRoles ?? {}), ...Object.keys(tech.notes ?? {})]) {
      if (!refs.includes(ref)) errors.push(`${tech.id} tiene stepRoles o notas para ${ref}, que no está en appliesTo`);
    }
  }
  errors.push(...validateTranslations());
  return errors;
}

// Ejecutado directamente (`npm run check`): imprime y sale con error si algo falla.
if (process.argv[1]?.match(/checkData\.(ts|js)$/)) {
  const errors = validateData();
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
  console.log(`OK: ${rules.length} capítulos, ${factions.length} facciones, ${technologies.length} technologies, idiomas: ${LANGS.join(', ')}.`);
}
