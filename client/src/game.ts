import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_EXPANSIONS } from './content';
import type { Expansion } from './types';

// Estado de la partida en este dispositivo (localStorage). No hay servidor ni
// login: el turnero está pensado para una pantalla compartida en la mesa
// (tablet, tele o un celular en el medio). Las reglas del turnero (orden de
// elección, iniciativa, turnos, votación) están en turns.ts.

export type Phase = 'strategy' | 'action' | 'status' | 'agenda';

export const PHASES: { id: Phase; label: string; chapter: string }[] = [
  { id: 'strategy', label: 'Strategy', chapter: 'strategy' },
  { id: 'action', label: 'Action', chapter: 'action' },
  { id: 'status', label: 'Status', chapter: 'status' },
  { id: 'agenda', label: 'Agenda', chapter: 'agenda' },
];

/** Colores de plástico del juego (naranja y rosa vienen con PoK). */
export const PLAYER_COLORS = {
  black: '#4a4a4a',
  blue: '#2f6fe0',
  green: '#2e9d4b',
  purple: '#8e44ad',
  red: '#d63b3b',
  yellow: '#e6c32e',
  orange: '#ef8a1f',
  pink: '#e86fb0',
} as const;
export type PlayerColor = keyof typeof PLAYER_COLORS;
export const POK_COLORS: PlayerColor[] = ['orange', 'pink'];

export interface CardPick {
  faction: string;
  /** Número de strategy card (1-8). */
  card: number;
  /** Trade goods que había sobre la carta y se llevó. */
  tg: number;
}

export type AgendaKind = 'forAgainst' | 'player' | 'planet' | 'law' | 'objective' | 'other';

export interface Vote {
  /** Índice de la opción; -1 = se abstiene; null = todavía no votó. */
  outcome: number | null;
  amount: number;
}

export interface AgendaState {
  /** Agenda 0 o 1 de la ronda; 2 = ya se resolvieron las dos. */
  index: number;
  kind: AgendaKind | null;
  outcomes: string[];
  /** Pasos tildados (índices de AGENDA_STEPS). */
  steps: number[];
  votes: Record<string, Vote>;
  /** Resultado de cada agenda de la ronda. */
  results: string[];
}

export interface Clock {
  /** Momento desde el que corre el reloj; null = pausado. */
  since: number | null;
  /** Tiempo de partida acumulado hasta `since` (ms). */
  game: number;
  /** Tiempo acumulado por facción (ms). */
  players: Record<string, number>;
  /** Tiempo del turno en curso (ms), hasta `since`. */
  turn: number;
}

export interface Options {
  /** Barra de decisión en segundos; 0 = apagada. */
  decisionSeconds: number;
  /** Aviso de inactividad en minutos; 0 = apagado. */
  idleMinutes: number;
}

export interface GameState {
  me: string | null;
  speaker: string | null;
  round: number;
  phase: Phase;
  /** Si ya se retiró el custodians token: habilita la agenda phase. */
  custodians: boolean;
  goal: number;
  vp: Record<string, number>;

  /** Facciones en orden horario alrededor de la mesa. */
  seats: string[];
  colors: Record<string, PlayerColor>;
  /** Elecciones de strategy cards de esta ronda, en orden. */
  picks: CardPick[];
  /** Trade goods acumulados sobre cada carta (por número). */
  bonusTg: Record<number, number>;
  /** Quién tiene el token "0" de Naalu esta ronda. */
  zero: string | null;
  /** Action phase: a quién le toca. */
  active: string | null;
  /** Strategy cards ya usadas (dadas vuelta) esta ronda. */
  used: number[];
  passed: string[];
  /** Pasos de la status phase tildados (ids de rules.ts). */
  statusDone: string[];
  agenda: AgendaState;
  clock: Clock;
  options: Options;
  /** Se está mostrando la pantalla final. */
  finished: boolean;

  /** Expansiones opcionales elegidas (el juego base va siempre). */
  expansions: Expansion[];
  /** Versión del formato guardado, para migrar partidas viejas en `load()`. */
  version: number;
  /** Technologies de facción y breakthroughs: todas en juego o sólo las que se van consiguiendo. */
  techMode: 'all' | 'tracked';
  /** Por facción: technologies genéricas (id) y, en modo 'tracked', las de facción (id de habilidad). */
  techs: Record<string, string[]>;
}

const KEY = 'ti4rl.game';

export const NEW_AGENDA: AgendaState = { index: 0, kind: null, outcomes: [], steps: [], votes: {}, results: [] };
export const NEW_CLOCK: Clock = { since: null, game: 0, players: {}, turn: 0 };

export const NEW_GAME: GameState = {
  me: null,
  speaker: null,
  round: 1,
  phase: 'strategy',
  custodians: false,
  goal: 10,
  vp: {},
  seats: [],
  colors: {},
  picks: [],
  bonusTg: {},
  zero: null,
  active: null,
  used: [],
  passed: [],
  statusDone: [],
  agenda: NEW_AGENDA,
  clock: NEW_CLOCK,
  options: { decisionSeconds: 0, idleMinutes: 0 },
  finished: false,
  expansions: DEFAULT_EXPANSIONS,
  version: 2,
  techMode: 'all',
  techs: {},
};

function load(): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return NEW_GAME;
    const saved = JSON.parse(raw) as Partial<GameState>;
    // Antes de la versión 2 PoK iba siempre y no figuraba en `expansions`.
    if ((saved.version ?? 1) < 2 && saved.expansions && !saved.expansions.includes('pok')) {
      saved.expansions = ['pok', ...saved.expansions];
    }
    // Las partidas guardadas antes del turnero no tienen todos los campos.
    return {
      ...NEW_GAME,
      ...saved,
      agenda: { ...NEW_AGENDA, ...saved.agenda },
      clock: { ...NEW_CLOCK, ...saved.clock },
      options: { ...NEW_GAME.options, ...saved.options },
      version: NEW_GAME.version,
    };
  } catch {
    return NEW_GAME;
  }
}

/** Orden en que se eligen strategy cards: desde el speaker, en sentido horario; con 3-4 jugadores, dos vueltas. */
export function pickOrder(g: Pick<GameState, 'seats' | 'speaker'>): string[] {
  const { seats } = g;
  if (!seats.length) return [];
  const start = Math.max(0, seats.indexOf(g.speaker ?? ''));
  const lap = [...seats.slice(start), ...seats.slice(0, start)];
  return seats.length <= 4 ? [...lap, ...lap] : lap;
}

/** A quién le toca elegir carta (null = ya eligieron todos). */
export function currentPicker(g: GameState): string | null {
  return pickOrder(g)[g.picks.length] ?? null;
}

/** Quién está usando el reloj ahora: el que elige carta o el que tiene el turno. */
export function actorOf(g: GameState): string | null {
  if (g.finished) return null;
  if (g.phase === 'strategy') return currentPicker(g);
  if (g.phase === 'action') return g.active;
  return null;
}

/** Pasa el tiempo corrido desde `since` a los acumulados. */
function settle(g: GameState, now: number): GameState {
  const { clock } = g;
  if (clock.since === null) return g;
  const dt = Math.max(0, now - clock.since);
  const actor = actorOf(g);
  return {
    ...g,
    clock: {
      since: now,
      game: clock.game + dt,
      turn: clock.turn + dt,
      players: actor ? { ...clock.players, [actor]: (clock.players[actor] ?? 0) + dt } : clock.players,
    },
  };
}

export type Patch = Partial<GameState> | ((g: GameState) => Partial<GameState>);
export type Update = (patch: Patch, opts?: { undoable?: boolean }) => void;

export function useGame() {
  const [game, setGame] = useState<GameState>(load);
  // Para "Deshacer": estados anteriores de esta sesión (no se guardan).
  const history = useRef<GameState[]>([]);
  const [undoCount, setUndoCount] = useState(0);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(game));
  }, [game]);

  const update = useCallback<Update>((patch, opts = {}) => {
    setGame((prev) => {
      // Antes de cambiar nada, el tiempo corrido se le carga a quien jugaba.
      const g = settle(prev, Date.now());
      const next = { ...g, ...(typeof patch === 'function' ? patch(g) : patch) };
      if (actorOf(next) !== actorOf(g)) next.clock = { ...next.clock, turn: 0 };
      if (opts.undoable) history.current = [...history.current.slice(-29), prev];
      return next;
    });
    if (opts.undoable) setUndoCount((n) => n + 1);
  }, []);

  const undo = useCallback(() => {
    const prev = history.current.pop();
    setUndoCount((n) => n + 1);
    if (!prev) return;
    // El reloj no vuelve atrás: sólo se deshace la jugada.
    setGame((cur) => {
      const g = settle(cur, Date.now());
      return { ...prev, clock: { ...g.clock, turn: 0 }, options: g.options };
    });
  }, []);

  /** Al cambiar de fase o de partida, lo anterior ya no se deshace. */
  const clearUndo = useCallback(() => {
    history.current = [];
    setUndoCount((n) => n + 1);
  }, []);

  void undoCount; // fuerza el re-render cuando cambia el historial
  return { game, update, undo, canUndo: history.current.length > 0, clearUndo } as const;
}

/** Tiempos en vivo (ms), sumando lo que corrió desde el último cambio. */
export function liveClock(g: GameState, now: number) {
  const running = g.clock.since !== null;
  const dt = running ? Math.max(0, now - (g.clock.since as number)) : 0;
  const actor = actorOf(g);
  return {
    running,
    game: g.clock.game + dt,
    turn: g.clock.turn + dt,
    player: (id: string) => (g.clock.players[id] ?? 0) + (id === actor ? dt : 0),
  };
}

export function formatTime(ms: number): string {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = h ? String(m).padStart(2, '0') : String(m);
  return `${h ? `${h}:` : ''}${mm}:${String(sec).padStart(2, '0')}`;
}

/** Re-render cada `ms` para los relojes. */
export function useNow(ms = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}
