import type { Faction, Interaction, RuleChapter } from './types';

/** Minúsculas y sin tildes, para que "accion" encuentre "acción". */
export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/** Agrupa las habilidades de las facciones en juego por el paso donde aplican. */
export function buildInteractions(selected: Faction[]): Map<string, Interaction[]> {
  const byStep = new Map<string, Interaction[]>();
  for (const faction of selected) {
    for (const ability of faction.abilities) {
      for (const stepId of ability.appliesTo) {
        const list = byStep.get(stepId) ?? [];
        list.push({ faction, ability, note: ability.notes?.[stepId] });
        byStep.set(stepId, list);
      }
    }
  }
  return byStep;
}

/** Título legible de cada paso, para los links desde el resumen de facciones. */
export function stepTitles(rules: RuleChapter[]): Map<string, { chapter: string; title: string }> {
  const map = new Map<string, { chapter: string; title: string }>();
  for (const chapter of rules) {
    for (const step of chapter.steps) map.set(step.id, { chapter: chapter.title, title: step.title });
  }
  return map;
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
