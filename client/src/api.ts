import type { Lang } from './i18n';
import type { Faction, RuleChapter, SystemTile, Technology, TwilightContent } from './types';

// Siempre same-origin: en Docker nginx proxea /api al server y en dev lo hace
// Vite (ver vite.config.ts). No hay URL base que configurar.
async function get<T>(path: string): Promise<T> {
  const res = await fetch(`/api${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status} (${path})`);
  return (await res.json()) as T;
}

export const api = {
  rules: (lang: Lang) => get<RuleChapter[]>(`/rules?lang=${lang}`),
  factions: (lang: Lang) => get<Faction[]>(`/factions?lang=${lang}`),
  technologies: (lang: Lang) => get<Technology[]>(`/technologies?lang=${lang}`),
  twilight: (lang: Lang) => get<TwilightContent>(`/twilight?lang=${lang}`),
  tiles: () => get<SystemTile[]>('/tiles'),
  health: () => get<{ ok: boolean; version: string; langs: string[] }>('/health'),
};
