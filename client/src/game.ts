import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_EXPANSIONS } from './content';
import type { DraftState } from './draft';
import type { TfDraftState } from './tfDraft';
import { RoomSync, createRoom, fetchRoom, type RoomStatus } from './room';
import type { Expansion } from './types';

// Estado de la partida (localStorage). Sin login: sirve para una pantalla en el
// medio de la mesa o, compartiendo la partida con un código, para que cada
// jugador la vea y la toque desde su celular (ver room.ts). Las reglas del
// turnero (orden de elección, iniciativa, turnos, votación) están en turns.ts.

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
  /** Mi facción: es de cada dispositivo, no se comparte. */
  me: string | null;
  /** Facciones de la mesa (ids). */
  factions: string[];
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
  /** Draft del mapa (ver draft.ts); null si no hay. */
  draft: DraftState | null;
  /** Draft de Twilight's Fall (ver tfDraft.ts); null si no hay. Va aparte del de Milty/Nucleus. */
  twilight: TfDraftState | null;
  /** Cuántos jugadores tiene la partida: para sortear la mesa y armar el draft. */
  playerCount: number;
  /** Commanders y heroes: todos en juego o sólo los que se van desbloqueando. */
  leaderMode: 'all' | 'tracked';
  /** Por facción y por id de habilidad: commander/hero desbloqueado o hero ya purgado. */
  leaders: Record<string, Record<string, LeaderState>>;
  /** Dispositivo que compartió la partida (ver `deviceId`): sólo él la reinicia y edita los nombres de todos. null = sin dueño (partidas viejas). */
  creator: string | null;
}

export type LeaderState = 'unlocked' | 'purged';

const KEY = 'ti4rl.game';

export const NEW_AGENDA: AgendaState = { index: 0, kind: null, outcomes: [], steps: [], votes: {}, results: [] };
export const NEW_CLOCK: Clock = { since: null, game: 0, players: {}, turn: 0 };

export const NEW_GAME: GameState = {
  me: null,
  factions: [],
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
  version: 3,
  techMode: 'all',
  techs: {},
  draft: null,
  twilight: null,
  playerCount: 6,
  leaderMode: 'tracked',
  leaders: {},
  creator: null,
};

const ROOM_KEY = 'ti4rl.room';
const DEVICE_KEY = 'ti4rl.device';

/** Id fijo de este dispositivo (para saber quién creó una partida compartida). */
export function deviceId(): string {
  let id = localStorage.getItem(DEVICE_KEY);
  if (!id) {
    id = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(DEVICE_KEY, id);
  }
  return id;
}

/**
 * Si este dispositivo manda en la partida: sin compartir, siempre; compartida,
 * sólo quien la creó (las partidas compartidas antes de que existiera esto no
 * tienen dueño y las maneja cualquiera).
 */
export function isCreator(g: Pick<GameState, 'creator'>, shared: boolean): boolean {
  return !shared || !g.creator || g.creator === deviceId();
}
/** Antes de la versión 3 la mesa se guardaba aparte. */
const LEGACY_FACTIONS_KEY = 'ti4rl.factions';

/** Completa un estado guardado (o recibido de otro dispositivo) con los valores por defecto. */
function withDefaults(saved: Partial<GameState>): GameState {
  // Antes de la versión 2 PoK iba siempre y no figuraba en `expansions`.
  const expansions =
    (saved.version ?? 1) < 2 && saved.expansions && !saved.expansions.includes('pok') ? ['pok' as const, ...saved.expansions] : saved.expansions;
  return {
    ...NEW_GAME,
    ...saved,
    ...(expansions ? { expansions } : {}),
    agenda: { ...NEW_AGENDA, ...saved.agenda },
    clock: { ...NEW_CLOCK, ...saved.clock },
    options: { ...NEW_GAME.options, ...saved.options },
    version: NEW_GAME.version,
  };
}

function legacyFactions(): string[] {
  try {
    return JSON.parse(localStorage.getItem(LEGACY_FACTIONS_KEY) ?? '[]') as string[];
  } catch {
    return [];
  }
}

function load(): GameState {
  let saved: Partial<GameState> = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<GameState>;
  } catch {
    // Guardado roto: partida nueva.
  }
  // Un link con ?f=a,b arma esa mesa (sólo fuera de una partida compartida).
  const fromUrl = new URLSearchParams(window.location.search).get('f');
  const factions = fromUrl !== null && !localStorage.getItem(ROOM_KEY) ? fromUrl.split(',').filter(Boolean) : (saved.factions ?? legacyFactions());
  return withDefaults({ ...saved, factions });
}

// ───── Copia de la partida ─────
// Un texto con todo el estado compartido (menos `me`, que es de cada
// dispositivo), para guardarlo donde sea y volver a ese punto pegándolo.
// Va comprimido y en base64; el prefijo dice el formato.

const BACKUP_PLAIN = 'TI4RL1:';
const BACKUP_DEFLATE = 'TI4RL1z:';

function toBase64(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

function fromBase64(text: string): Uint8Array {
  const s = atob(text);
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes as BlobPart]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

export async function exportGame(g: GameState): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(toShared(g)));
  if (typeof CompressionStream === 'undefined') return BACKUP_PLAIN + toBase64(json);
  return BACKUP_DEFLATE + toBase64(await pipe(json, new CompressionStream('deflate-raw')));
}

/** El estado de una copia; null si el texto no es una copia válida. */
export async function importGame(text: string): Promise<SharedState | null> {
  const clean = text.replace(/\s+/g, '');
  try {
    let bytes: Uint8Array;
    if (clean.startsWith(BACKUP_DEFLATE)) bytes = await pipe(fromBase64(clean.slice(BACKUP_DEFLATE.length)), new DecompressionStream('deflate-raw'));
    else if (clean.startsWith(BACKUP_PLAIN)) bytes = fromBase64(clean.slice(BACKUP_PLAIN.length));
    else return null;
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Partial<GameState>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const { me: _me, ...shared } = withDefaults(parsed);
    void _me;
    return shared;
  } catch {
    return null;
  }
}

/** Partida sin nada cargado: unirse a otra no pierde nada. */
export function isBlankGame(g: GameState): boolean {
  return !g.draft && !g.twilight && !g.factions.length && g.round === 1 && !Object.keys(g.vp).length && !g.picks.length;
}

/** Lo que se comparte con los demás dispositivos: todo menos lo que es de cada uno. */
export type SharedState = Omit<GameState, 'me'>;

function toShared(g: GameState): SharedState {
  const { me: _me, ...shared } = g;
  void _me;
  return shared;
}

/** Aplica un cambio: antes, el tiempo corrido se le carga a quien jugaba. */
function applyPatch(prev: GameState, patch: Patch, now: number): GameState {
  const g = settle(prev, now);
  const next = { ...g, ...(typeof patch === 'function' ? patch(g) : patch) };
  if (actorOf(next) !== actorOf(g)) next.clock = { ...next.clock, turn: 0 };
  return next;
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

export interface Room {
  code: string;
  status: RoomStatus;
}

export interface RoomControls {
  room: Room | null;
  /** Este dispositivo creó la partida compartida (o no está compartida): puede reiniciarla y renombrar a todos. */
  isCreator: boolean;
  /** La partida compartida tiene creador (las compartidas antes de esto no). */
  hasCreator: boolean;
  /** Comparte la partida de este dispositivo y devuelve el código. */
  create: () => Promise<string>;
  /** Se une a una partida: reemplaza la de este dispositivo. false si no existe. */
  join: (code: string) => Promise<boolean>;
  /** Deja de compartir: se queda con una copia de la partida. */
  leave: () => void;
}

export function useGame() {
  const [game, setGame] = useState<GameState>(load);
  // Lo que se ve, al día aunque React todavía no haya re-renderizado: varios
  // cambios seguidos se aplican uno sobre otro.
  const current = useRef(game);
  // Para "Deshacer": estados anteriores de esta sesión (no se guardan).
  const history = useRef<GameState[]>([]);
  const [undoCount, setUndoCount] = useState(0);
  const sync = useRef<RoomSync<SharedState, Patch> | null>(null);
  const [room, setRoom] = useState<Room | null>(null);

  const show = useCallback((g: GameState) => {
    current.current = g;
    setGame(g);
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(game));
  }, [game]);

  const clearUndo = useCallback(() => {
    history.current = [];
    setUndoCount((n) => n + 1);
  }, []);

  const connect = useCallback(
    (code: string, rev: number, state: SharedState) => {
      sync.current?.close();
      localStorage.setItem(ROOM_KEY, code);
      setRoom({ code, status: 'connecting' });
      sync.current = new RoomSync<SharedState, Patch>(code, { rev, state }, {
        rebuild: (base, pending) => {
          const now = Date.now();
          show(pending.reduce<GameState>((g, p) => applyPatch(g, p, now), withDefaults({ ...base, me: current.current.me })));
        },
        current: () => toShared(current.current),
        // Lo que otro cambió no se deshace desde acá.
        onRemote: clearUndo,
        onStatus: (status) => setRoom((r) => (r && r.code === code ? { ...r, status } : r)),
      });
    },
    [show, clearUndo],
  );

  // Al abrir la app, si estaba en una partida compartida, se reconecta (con lo
  // último que tenía guardado hasta que llegue el estado del server).
  useEffect(() => {
    const code = localStorage.getItem(ROOM_KEY);
    if (code) connect(code, -1, toShared(current.current));
    return () => sync.current?.close();
  }, [connect]);

  const update = useCallback<Update>(
    (patch, opts = {}) => {
      const prev = current.current;
      if (opts.undoable) {
        history.current = [...history.current.slice(-29), prev];
        setUndoCount((n) => n + 1);
      }
      show(applyPatch(prev, patch, Date.now()));
      sync.current?.push(patch);
    },
    [show],
  );

  const undo = useCallback(() => {
    const prev = history.current.pop();
    setUndoCount((n) => n + 1);
    if (!prev) return;
    // El reloj no vuelve atrás: sólo se deshace la jugada.
    update((g) => ({ ...prev, clock: { ...g.clock, turn: 0 }, options: g.options }));
  }, [update]);

  const controls: RoomControls = {
    room,
    isCreator: isCreator(game, room !== null),
    hasCreator: !!game.creator,
    create: async () => {
      // Quien comparte la partida queda como su creador.
      const mine = { ...current.current, creator: deviceId() };
      const shared = toShared(mine);
      const code = await createRoom(shared);
      show(mine);
      connect(code, 0, shared);
      return code;
    },
    join: async (code) => {
      const snapshot = await fetchRoom<SharedState>(code);
      if (!snapshot) return false;
      clearUndo();
      // Mi facción se conserva si está en esa mesa (si no, App la limpia).
      show(withDefaults({ ...snapshot.state, me: current.current.me }));
      connect(code, snapshot.rev, snapshot.state);
      return true;
    },
    leave: () => {
      sync.current?.close();
      sync.current = null;
      localStorage.removeItem(ROOM_KEY);
      setRoom(null);
    },
  };

  void undoCount; // fuerza el re-render cuando cambia el historial
  return { game, update, undo, canUndo: history.current.length > 0, clearUndo, ...controls } as const;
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
