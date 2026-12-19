import { MAP_SEATS, activeSeats, hexKey, homeHex, isRed, ringHexes, seededRng, sliceHexes, type Hex, type MapCell } from './draft';
import type { SystemTile, TwilightContent } from './types';

// Draft de Twilight's Fall (modo de Thunder's Edge), separado de Milty y
// Nucleus: un draft por bolsas, como el "franken" del bot de AsyncTI4.
// - Cada jugador arranca con una bolsa de 18 cosas (abilities, genomes, units,
//   Mahact kings, home systems, starting fleets, sistemas azules y rojos y un
//   número del orden de speaker). Todos eligen a la vez de la bolsa que tienen:
//   3 en la primera ronda y 2 en las demás; después las bolsas pasan al de al
//   lado. Cada uno se puede quedar con un máximo de cada cosa (`KEEP`).
// - Con el draft terminado se arma el mapa: el orden de speaker que se draftó
//   dice dónde se sienta cada uno y, en ese orden, cada jugador pone de a un
//   sistema de los que se quedó, llenando primero el anillo 1, después el 2 y
//   al final el 3.
// Como el resto del draft, son funciones puras y el estado (bolsas iniciales y
// lo que se eligió, en orden) vive en GameState, así que se comparte.

export type TfCat = 'ability' | 'genome' | 'unit' | 'king' | 'home' | 'fleet' | 'blue' | 'red' | 'order';

export const TF_CATS: TfCat[] = ['order', 'home', 'fleet', 'king', 'ability', 'genome', 'unit', 'blue', 'red'];

/** Qué hay en cada bolsa: 18 cosas. */
export const BAG: Record<TfCat, number> = { ability: 3, blue: 3, red: 2, fleet: 2, home: 2, genome: 2, unit: 2, order: 1, king: 1 };
/** Con cuánto de cada cosa se queda cada jugador: 13 en total. */
export const KEEP: Record<TfCat, number> = { ability: 2, blue: 3, red: 2, fleet: 1, home: 1, genome: 1, unit: 1, order: 1, king: 1 };
export const KEEP_TOTAL = Object.values(KEEP).reduce((a, b) => a + b, 0);

/** Elecciones de la primera ronda y de las siguientes. */
export const FIRST_PICKS = 3;
export const NEXT_PICKS = 2;

/** Genomes que no se draftean (dependen de mecánicas de su facción). */
const UNDRAFTABLE_GENOMES = new Set([
  'muaatagent',
  'mentakagent',
  'nomadagenta',
  'nomadagentmercer',
  'nomadagentartuno',
  'nomadagentthundarian',
  'cabalagent',
  'bastionagent',
  'firmamentagent',
  'obsidianagent',
]);

export interface TfItem {
  cat: TfCat;
  /** Ability, genome, unit o king: su id; home y fleet: la facción; azul y rojo: el número de sistema; order: el lugar. */
  id: string;
}

export const itemKey = (i: TfItem) => `${i.cat}:${i.id}`;
const same = (a: TfItem, b: TfItem) => a.cat === b.cat && a.id === b.id;

export interface TfPick {
  player: number;
  round: number;
  /** De qué bolsa salió. */
  bag: number;
  item: TfItem;
}

export interface TfPlacement {
  player: number;
  tile: number;
  hex: string;
}

export interface TfDraftState {
  players: { name: string }[];
  /** Las bolsas como se sortearon (lo que queda en cada una sale de restar `picks`). */
  bags: TfItem[][];
  picks: TfPick[];
  /** Mapa: los sistemas puestos, en orden. */
  placements: TfPlacement[];
  seed: number;
  /** Ya se cargó el resultado en la partida. */
  applied: boolean;
  /** Nombres cambiados después de armar el draft (ver `renamePlayer` en draft.ts). */
  renames?: Record<string, string>;
}

function shuffle<T>(list: T[], rng: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Lo que se puede poner en las bolsas con las facciones y los sistemas de las expansiones activas. */
export function tfPools(content: TwilightContent, factionIds: string[], tiles: SystemTile[]): Record<TfCat, string[]> {
  const active = new Set(factionIds);
  const homes = content.homes.filter((h) => active.has(h.faction) && h.faction !== 'firmament').map((h) => h.faction);
  return {
    ability: content.abilities.map((a) => a.id),
    genome: content.genomes.filter((g) => !UNDRAFTABLE_GENOMES.has(g.id)).map((g) => g.id),
    unit: content.units.map((u) => u.id),
    king: content.kings.map((k) => k.id),
    home: homes,
    fleet: homes,
    blue: tiles.filter((t) => !isRed(t)).map((t) => String(t.id)),
    red: tiles.filter(isRed).map((t) => String(t.id)),
    order: [],
  };
}

/** Cuántos jugadores alcanzan con lo que hay. */
export function tfMaxPlayers(pools: Record<TfCat, string[]>): number {
  let max = MAP_SEATS;
  for (const cat of TF_CATS) if (cat !== 'order') max = Math.min(max, Math.floor(pools[cat].length / BAG[cat]));
  return max;
}

export function newTfDraft(names: string[], pools: Record<TfCat, string[]>, seed: number): TfDraftState {
  const rng = seededRng(seed);
  const n = names.length;
  const bags: TfItem[][] = Array.from({ length: n }, () => []);
  for (const cat of TF_CATS) {
    const ids = cat === 'order' ? shuffle(Array.from({ length: n }, (_, i) => String(i + 1)), rng) : shuffle(pools[cat], rng);
    for (let b = 0; b < n; b++) for (const id of ids.slice(b * BAG[cat], (b + 1) * BAG[cat])) bags[b].push({ cat, id });
  }
  return {
    players: shuffle(names, rng).map((name) => ({ name })),
    bags: bags.map((bag) => shuffle(bag, rng)),
    picks: [],
    placements: [],
    seed,
    applied: false,
  };
}

export interface TfStatus {
  /** Ronda actual (0 = la primera). */
  round: number;
  /** Qué bolsa tiene cada jugador ahora. */
  holding: number[];
  /** Lo que queda en cada bolsa. */
  contents: TfItem[][];
  /** Con qué se quedó cada jugador. */
  kept: TfItem[][];
  /** Cuántas cosas le faltan elegir a cada uno esta ronda (0 si ya eligió todo o no puede elegir nada). */
  pending: number[];
  done: boolean;
}

/** Rondas como máximo: con 13 por jugador alcanzan 6; las de más son por si alguno no pudo elegir. */
const MAX_ROUNDS = 30;

export const picksIn = (round: number) => (round === 0 ? FIRST_PICKS : NEXT_PICKS);

/** Si un jugador se puede quedar con algo (no pasó el máximo de esa categoría). */
export function canKeep(kept: TfItem[], item: TfItem): boolean {
  return kept.filter((k) => k.cat === item.cat).length < KEEP[item.cat] && kept.length < KEEP_TOTAL;
}

/** El estado del draft sale de repasar las elecciones: en cada ronda, quién tiene qué bolsa y cuánto le falta. */
export function tfStatus(d: TfDraftState): TfStatus {
  const n = d.players.length;
  const contents = d.bags.map((bag) => [...bag]);
  const kept: TfItem[][] = d.players.map(() => []);
  for (const p of d.picks) {
    const bag = contents[p.bag];
    const i = bag.findIndex((it) => same(it, p.item));
    if (i >= 0) bag.splice(i, 1);
    kept[p.player].push(p.item);
  }
  let round = 0;
  const holdingAt = (r: number) => d.players.map((_, p) => (p + r) % n);
  const pendingAt = (r: number) => {
    const holding = holdingAt(r);
    return d.players.map((_, p) => {
      const made = d.picks.filter((x) => x.player === p && x.round === r).length;
      const left = picksIn(r) - made;
      if (left <= 0) return 0;
      const legal = contents[holding[p]].filter((it) => canKeep(kept[p], it));
      return legal.length ? left : 0;
    });
  };
  // La ronda actual es la última que tiene elecciones o la primera que todavía tiene algo pendiente.
  const last = d.picks.reduce((m, p) => Math.max(m, p.round), 0);
  round = last;
  let pending = pendingAt(round);
  while (pending.every((x) => x === 0) && round < MAX_ROUNDS) {
    round++;
    pending = pendingAt(round);
    // Si en una ronda entera nadie puede elegir nada, se terminó.
    if (pending.every((x) => x === 0)) {
      const anyone = d.players.some((_, p) => kept[p].length < KEEP_TOTAL && contents.some((bag) => bag.some((it) => canKeep(kept[p], it))));
      if (!anyone) break;
    }
  }
  const done = pending.every((x) => x === 0);
  return { round, holding: holdingAt(round), contents, kept, pending, done };
}

/** Un jugador se queda con algo de la bolsa que tiene. null si no puede. */
export function tfPick(d: TfDraftState, player: number, item: TfItem): TfDraftState | null {
  const s = tfStatus(d);
  if (s.done || !s.pending[player]) return null;
  const bag = s.holding[player];
  if (!s.contents[bag].some((it) => same(it, item)) || !canKeep(s.kept[player], item)) return null;
  return { ...d, picks: [...d.picks, { player, round: s.round, bag, item }] };
}

/** Deshace la última elección de un jugador (o la última de todas), siempre que sea de la ronda en curso. */
export function tfUndo(d: TfDraftState, player?: number): TfDraftState {
  if (d.placements.length) {
    if (player !== undefined && d.placements[d.placements.length - 1].player !== player) return d;
    return { ...d, placements: d.placements.slice(0, -1), applied: false };
  }
  const s = tfStatus(d);
  let i = d.picks.length - 1;
  if (player !== undefined) while (i >= 0 && d.picks[i].player !== player) i--;
  if (i < 0) return d;
  // Cada uno deshace sólo lo de la ronda en curso: lo de antes ya pasó a otras manos.
  if (player !== undefined && d.picks[i].round !== s.round) return d;
  return { ...d, picks: d.picks.filter((_, j) => j !== i), applied: false };
}

// ───── Mapa ─────

/** Lo que se draftó cada jugador, ya separado. */
export interface TfHand {
  order: number | null;
  home: string | null;
  fleet: string | null;
  king: string | null;
  abilities: string[];
  genome: string | null;
  unit: string | null;
  tiles: number[];
}

export function tfHand(kept: TfItem[]): TfHand {
  const one = (cat: TfCat) => kept.find((k) => k.cat === cat)?.id ?? null;
  const order = one('order');
  return {
    order: order === null ? null : Number(order),
    home: one('home'),
    fleet: one('fleet'),
    king: one('king'),
    abilities: kept.filter((k) => k.cat === 'ability').map((k) => k.id),
    genome: one('genome'),
    unit: one('unit'),
    tiles: kept.filter((k) => k.cat === 'blue' || k.cat === 'red').map((k) => Number(k.id)),
  };
}

export const ringOf = (h: Hex) => (Math.abs(h[0]) + Math.abs(h[1]) + Math.abs(h[0] + h[1])) / 2;

/** Lugar del mapa (1 a 6) de cada jugador: el orden de speaker que draftó, salteando los lugares con hyperlanes. Los que no tienen número van a los lugares libres. */
export function tfSeats(d: TfDraftState, kept: TfItem[][]): (number | null)[] {
  const active = activeSeats(d.players.length);
  const orders = kept.map((k) => tfHand(k).order);
  const free = active.filter((_, i) => !orders.includes(i + 1));
  return orders.map((o) => (o !== null ? (active[o - 1] ?? null) : (free.shift() ?? null)));
}

/** Orden de juego: por número de speaker (los que no tienen número, al final). */
export function tfSpeakerOrder(kept: TfItem[][]): number[] {
  const orders = kept.map((k) => tfHand(k).order ?? 99);
  return kept.map((_, i) => i).sort((a, b) => orders[a] - orders[b] || a - b);
}

/** Los lugares con hyperlanes (con menos de 6 jugadores): el home y la slice de cada asiento libre. */
function hyperlaneKeys(players: number): Set<string> {
  const active = activeSeats(players);
  const out = new Set<string>();
  for (let seat = 1; seat <= MAP_SEATS; seat++) {
    if (active.includes(seat)) continue;
    for (const h of [homeHex(seat), ...sliceHexes(seat)]) out.add(hexKey(h));
  }
  return out;
}

export interface TfMapStatus {
  /** A quién le toca poner un sistema; null si terminó. */
  turn: number | null;
  /** Los sistemas que le quedan a cada uno. */
  left: number[][];
  /** Dónde se puede poner ahora: los lugares vacíos del anillo más chico que tiene lugar. */
  open: string[];
  done: boolean;
}

export function tfMapStatus(d: TfDraftState, kept: TfItem[][]): TfMapStatus {
  const lanes = hyperlaneKeys(d.players.length);
  const seats = tfSeats(d, kept);
  const homes = new Set(seats.flatMap((s) => (s ? [hexKey(homeHex(s))] : [])));
  const taken = new Set(d.placements.map((p) => p.hex));
  const empty = ringHexes().filter((h) => !lanes.has(hexKey(h)) && !homes.has(hexKey(h)) && !taken.has(hexKey(h)));
  const ring = empty.length ? Math.min(...empty.map(ringOf)) : 0;
  const open = empty.filter((h) => ringOf(h) === ring).map(hexKey);
  const left = kept.map((k, p) => tfHand(k).tiles.filter((id) => !d.placements.some((x) => x.player === p && x.tile === id)));
  const order = tfSpeakerOrder(kept);
  let turn: number | null = null;
  if (open.length) {
    // Por turnos en el orden de speaker, salteando a los que ya no tienen sistemas.
    for (let k = 0; k < order.length; k++) {
      const p = order[(d.placements.length + k) % order.length];
      if (left[p].length) {
        turn = p;
        break;
      }
    }
  }
  return { turn, left, open, done: turn === null };
}

export function tfPlace(d: TfDraftState, kept: TfItem[][], player: number, tile: number, hex: string): TfDraftState | null {
  const m = tfMapStatus(d, kept);
  if (m.turn !== player || !m.left[player].includes(tile) || !m.open.includes(hex)) return null;
  return { ...d, placements: [...d.placements, { player, tile, hex }] };
}

/** El mapa como lo dibuja MapBoard: Mecatol, los homes, lo puesto, los lugares libres y las hyperlanes. */
export function tfBuildMap(d: TfDraftState, kept: TfItem[][], byId: Map<number, SystemTile>): Map<string, MapCell> {
  const cells = new Map<string, MapCell>();
  const lanes = hyperlaneKeys(d.players.length);
  const seats = tfSeats(d, kept);
  const m = tfMapStatus(d, kept);
  const open = new Set(m.open);
  for (const h of ringHexes()) {
    const key = hexKey(h);
    cells.set(key, lanes.has(key) ? { kind: 'hyperlane' } : { kind: 'empty', available: open.has(key) });
  }
  cells.set(hexKey([0, 0]), { kind: 'mecatol' });
  seats.forEach((seat, player) => {
    if (seat) cells.set(hexKey(homeHex(seat)), { kind: 'home', player });
  });
  for (const p of d.placements) {
    const tile = byId.get(p.tile);
    if (tile) cells.set(p.hex, { kind: 'system', tile, player: p.player });
  }
  return cells;
}

/** Si poner un sistema ahí lo deja pegado a una anomaly o a un wormhole igual (se puede, pero se avisa). */
export function tfClash(cells: Map<string, MapCell>, hex: string, tile: SystemTile): boolean {
  const [q, r] = hex.split(',').map(Number);
  const dirs: Hex[] = [
    [0, -1],
    [1, -1],
    [1, 0],
    [0, 1],
    [-1, 1],
    [-1, 0],
  ];
  return dirs.some(([dq, dr]) => {
    const c = cells.get(hexKey([q + dq, r + dr]));
    if (c?.kind !== 'system') return false;
    return (!!tile.anomaly && !!c.tile.anomaly) || (!!tile.wormhole && tile.wormhole === c.tile.wormhole);
  });
}
