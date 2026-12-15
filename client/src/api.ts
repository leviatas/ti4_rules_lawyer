import type { Faction, RuleChapter } from './types';

// Siempre same-origin: en Docker nginx proxea /api al server y en dev lo hace
// Vite (ver vite.config.ts). No hay URL base que configurar.
async function get<T>(path: string): Promise<T> {
  const res = await fetch(`/api${path}`);
  if (!res.ok) throw new Error(`Error ${res.status} al pedir ${path}`);
  return (await res.json()) as T;
}

export const api = {
  rules: () => get<RuleChapter[]>('/rules'),
  factions: () => get<Faction[]>('/factions'),
  health: () => get<{ ok: boolean; version: string }>('/health'),
};
