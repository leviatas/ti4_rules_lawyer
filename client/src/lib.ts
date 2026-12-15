import type { Messages } from './i18n';
import type { AbilityKind, Faction, FactionAbility, Interaction, Role, RuleChapter, RuleStep } from './types';

/** Igual en todos los idiomas: son términos del juego. */
export const KIND_LABEL: Record<AbilityKind, string> = {
  ability: 'Ability',
  setup: 'Setup',
  unit: 'Unit',
  tech: 'Technology',
  flagship: 'Flagship',
  mech: 'Mech',
  agent: 'Agent',
  commander: 'Commander',
  hero: 'Hero',
  promissory: 'Promissory note',
  breakthrough: 'Breakthrough',
};

/** Orden en que se muestran los efectos de una facción. */
export const KIND_ORDER: AbilityKind[] = [
  'ability',
  'setup',
  'unit',
  'tech',
  'flagship',
  'mech',
  'agent',
  'commander',
  'hero',
  'promissory',
  'breakthrough',
];

export function rolesOf(ability: FactionAbility, stepId?: string): Role[] {
  return (stepId && ability.stepRoles?.[stepId]) || ability.roles || ['actor', 'defender'];
}

/** Minúsculas y sin tildes, para que "accion" encuentre "acción". */
export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/** Agrupa todos los efectos de las facciones en juego por el paso donde aplican. */
export function buildInteractions(selected: Faction[], t: Messages): Map<string, Interaction[]> {
  const byStep = new Map<string, Interaction[]>();
  for (const faction of selected) {
    for (const ability of faction.abilities) {
      for (const stepId of ability.appliesTo) {
        const list = byStep.get(stepId) ?? [];
        list.push({
          faction,
          ability,
          note: ability.notes?.[stepId],
          holder: ability.kind === 'promissory' ? t.heldByAnyone(faction.shortName) : undefined,
        });
        byStep.set(stepId, list);
      }
    }
  }
  return byStep;
}

export function stepIndex(rules: RuleChapter[]): Map<string, { chapter: RuleChapter; step: RuleStep }> {
  const map = new Map<string, { chapter: RuleChapter; step: RuleStep }>();
  for (const chapter of rules) {
    for (const step of chapter.steps) map.set(step.id, { chapter, step });
  }
  return map;
}

/** Scroll suave a un paso del reglamento, con un destello para ubicarlo. */
export function flashTo(elementId: string): void {
  requestAnimationFrame(() => {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 1600);
  });
}

const STORAGE_KEY = 'ti4rl.factions';

/** La selección vive en la URL (?f=a,b) para poder compartir la mesa; localStorage es el respaldo. */
export function readSelection(): string[] {
  const fromUrl = new URLSearchParams(window.location.search).get('f');
  if (fromUrl !== null) return fromUrl.split(',').filter(Boolean);
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as string[];
  } catch {
    return [];
  }
}

export function writeSelection(ids: string[]): void {
  const url = new URL(window.location.href);
  if (ids.length) url.searchParams.set('f', ids.join(','));
  else url.searchParams.delete('f');
  window.history.replaceState(null, '', url);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}
