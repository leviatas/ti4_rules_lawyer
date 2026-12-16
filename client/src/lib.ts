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

/**
 * La URL lleva la partida compartida (?p=CÓDIGO) o, si no hay, la mesa (?f=a,b):
 * copiarla alcanza para compartir una u otra.
 */
export function writeUrl(factions: string[], room: string | null): void {
  const url = new URL(window.location.href);
  url.searchParams.delete('p');
  url.searchParams.delete('f');
  if (room) url.searchParams.set('p', room);
  else if (factions.length) url.searchParams.set('f', factions.join(','));
  window.history.replaceState(null, '', url);
}

/** Código de partida de un link de invitación (?p=…). */
export function readInvite(): string | null {
  return new URLSearchParams(window.location.search).get('p')?.trim().toUpperCase() || null;
}

/** Link para unirse a una partida compartida. */
export function inviteUrl(code: string): string {
  return `${window.location.origin}/?p=${encodeURIComponent(code)}`;
}
