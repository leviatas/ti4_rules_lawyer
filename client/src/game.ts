import { useCallback, useEffect, useState } from 'react';

// Estado de la partida en este dispositivo (localStorage). No hay servidor ni
// login: cada jugador lleva su propia vista.

export type Phase = 'strategy' | 'action' | 'status' | 'agenda';

export const PHASES: { id: Phase; label: string; chapter: string }[] = [
  { id: 'strategy', label: 'Estrategia', chapter: 'strategy' },
  { id: 'action', label: 'Acción', chapter: 'action' },
  { id: 'status', label: 'Estado', chapter: 'status' },
  { id: 'agenda', label: 'Agenda', chapter: 'agenda' },
];

export interface GameState {
  me: string | null;
  speaker: string | null;
  round: number;
  phase: Phase;
  /** Si ya se retiró el token de custodios: habilita la fase de agenda. */
  custodians: boolean;
  goal: number;
  vp: Record<string, number>;
}

const KEY = 'ti4rl.game';

export const NEW_GAME: GameState = {
  me: null,
  speaker: null,
  round: 1,
  phase: 'strategy',
  custodians: false,
  goal: 10,
  vp: {},
};

function load(): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...NEW_GAME, ...(JSON.parse(raw) as Partial<GameState>) } : NEW_GAME;
  } catch {
    return NEW_GAME;
  }
}

export function nextPhase(game: GameState): Pick<GameState, 'phase' | 'round'> {
  switch (game.phase) {
    case 'strategy':
      return { phase: 'action', round: game.round };
    case 'action':
      return { phase: 'status', round: game.round };
    case 'status':
      return game.custodians ? { phase: 'agenda', round: game.round } : { phase: 'strategy', round: game.round + 1 };
    case 'agenda':
      return { phase: 'strategy', round: game.round + 1 };
  }
}

export function useGame() {
  const [game, setGame] = useState<GameState>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(game));
  }, [game]);

  const update = useCallback((patch: Partial<GameState> | ((g: GameState) => Partial<GameState>)) => {
    setGame((g) => ({ ...g, ...(typeof patch === 'function' ? patch(g) : patch) }));
  }, []);

  return [game, update] as const;
}
