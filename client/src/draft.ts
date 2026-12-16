import type { SystemTile, TechColor } from './types';

// Milty draft para 6 jugadores: se arman slices de 5 sistemas (3 azules y 2
// rojos) y cada jugador elige, en orden serpiente, una slice, una facción y su
// lugar en el orden de speaker. El mapa sale de lo elegido: el home system de
// cada uno con su slice alrededor. Todo son funciones puras: el estado del
// draft vive en GameState (y se comparte si la partida está compartida), y
// cada dispositivo calcula el mismo mapa.

export const DRAFT_PLAYERS = 6;
export const DRAFT_ROUNDS = 3;

export type DraftKind = 'slice' | 'faction' | 'position';

export interface DraftPlayer {
  name: string;
  /** Índice en `slices`. */
  slice: number | null;
  faction: string | null;
  /** Orden de speaker: 1 = speaker; los lugares siguen en sentido horario. */
  position: number | null;
}

export interface DraftState {
  /** En orden de draft (sorteado). */
  players: DraftPlayer[];
  /** Números de sistema de cada slice. */
  slices: number[][];
  /** Ids de las facciones del pool. */
  factions: string[];
  /** Elecciones hechas, en orden (para deshacer). */
  picks: { player: number; kind: DraftKind }[];
  /** Ya se cargó el resultado en la partida. */
  applied: boolean;
}

// ───── Geometría ─────
// Hexágonos con el lado plano arriba, coordenadas axiales (q, r). Mecatol Rex
// en (0, 0). Direcciones en sentido horario desde el norte.

export type Hex = readonly [number, number];

const DIRS: Hex[] = [
  [0, -1], // N
  [1, -1], // NE
  [1, 0], // SE
  [0, 1], // S
  [-1, 1], // SW
  [-1, 0], // NW
];

const add = (a: Hex, b: Hex): Hex => [a[0] + b[0], a[1] + b[1]];
const mul = (a: Hex, k: number): Hex => [a[0] * k, a[1] * k];
export const hexKey = (h: Hex) => `${h[0]},${h[1]}`;

/** Dirección del home system de cada lugar: el speaker abajo y los demás en sentido horario. */
function seatDir(position: number): number {
  return (3 + position - 1) % 6;
}

export function homeHex(position: number): Hex {
  return mul(DIRS[seatDir(position)], 3);
}

/** Los 5 lugares de la slice de un home system: sus dos vecinos del anillo 3, el de adelante, el del anillo 1 y el equidistante. */
export function sliceHexes(position: number): Hex[] {
  const h = seatDir(position);
  const d = DIRS[h];
  const next = DIRS[(h + 1) % 6];
  const prev = DIRS[(h + 5) % 6];
  return [add(mul(d, 2), prev), add(mul(d, 2), next), mul(d, 2), d, add(d, next)];
}

/** Todos los lugares del mapa de 3 anillos, en el orden del map string: anillo por anillo, desde el norte en sentido horario. */
export function ringHexes(): Hex[] {
  const out: Hex[] = [];
  for (let k = 1; k <= 3; k++) {
    let h = mul(DIRS[0], k);
    for (let side = 0; side < 6; side++) {
      for (let step = 0; step < k; step++) {
        out.push(h);
        h = add(h, DIRS[(side + 2) % 6]);
      }
    }
  }
  return out;
}

// ───── Sistemas ─────

export function isRed(tile: SystemTile): boolean {
  return !!tile.anomaly || tile.planets.length === 0;
}

export interface SliceStats {
  resources: number;
  influence: number;
  /** Valor óptimo: cada planeta cuenta sólo por lo que más da (si empata, mitad y mitad). */
  optResources: number;
  optInfluence: number;
  techs: TechColor[];
  wormholes: ('alpha' | 'beta')[];
  legendary: number;
}

export function sliceStats(ids: number[], byId: Map<number, SystemTile>): SliceStats {
  const s: SliceStats = { resources: 0, influence: 0, optResources: 0, optInfluence: 0, techs: [], wormholes: [], legendary: 0 };
  for (const id of ids) {
    const tile = byId.get(id);
    if (!tile) continue;
    if (tile.wormhole) s.wormholes.push(tile.wormhole);
    for (const p of tile.planets) {
      s.resources += p.resources;
      s.influence += p.influence;
      if (p.resources > p.influence) s.optResources += p.resources;
      else if (p.influence > p.resources) s.optInfluence += p.influence;
      else {
        s.optResources += p.resources / 2;
        s.optInfluence += p.influence / 2;
      }
      if (p.tech) s.techs.push(p.tech);
      if (p.legendary) s.legendary++;
    }
  }
  return s;
}

// ───── Armado del draft ─────

function shuffle<T>(list: T[], rng: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Cuántas slices se pueden armar con estos sistemas (3 azules y 2 rojos cada una). */
export function maxSlices(tiles: SystemTile[]): number {
  const red = tiles.filter(isRed).length;
  return Math.min(Math.floor((tiles.length - red) / 3), Math.floor(red / 2));
}

/**
 * Reparte sistemas en slices parejas: como mucho un legendary y un wormhole por
 * slice, y la menor diferencia posible de valor óptimo entre slices. Prueba
 * muchos repartos al azar y se queda con el mejor.
 */
export function generateSlices(tiles: SystemTile[], count: number, rng: () => number = Math.random): number[][] {
  const blue = tiles.filter((t) => !isRed(t));
  const red = tiles.filter(isRed);
  const byId = new Map(tiles.map((t) => [t.id, t]));
  let best: number[][] = [];
  let bestScore = Infinity;
  for (let attempt = 0; attempt < 4000; attempt++) {
    const b = shuffle(blue, rng);
    const r = shuffle(red, rng);
    const slices = Array.from({ length: count }, (_, i) => [...b.slice(i * 3, i * 3 + 3), ...r.slice(i * 2, i * 2 + 2)].map((t) => t.id));
    const stats = slices.map((ids) => sliceStats(ids, byId));
    if (stats.some((s) => s.legendary > 1 || s.wormholes.length > 1)) continue;
    const totals = stats.map((s) => s.optResources + s.optInfluence);
    const res = stats.map((s) => s.optResources);
    const score = (Math.max(...totals) - Math.min(...totals)) * 2 + (Math.max(...res) - Math.min(...res));
    if (score < bestScore) {
      best = slices;
      bestScore = score;
      if (score <= 3) break;
    }
  }
  // El orden dentro de la slice decide dónde va cada sistema en el mapa (si no hay choques).
  return best.map((ids) => shuffle(ids, rng));
}

export function newDraft(names: string[], slices: number[][], factionPool: string[], rng: () => number = Math.random): DraftState {
  return {
    players: shuffle(names, rng).map((name) => ({ name, slice: null, faction: null, position: null })),
    slices,
    factions: factionPool,
    picks: [],
    applied: false,
  };
}

/** A quién le toca: orden serpiente (1→6, 6→1, 1→6). null si ya terminó. */
export function currentPlayer(d: DraftState): number | null {
  const n = d.players.length;
  const i = d.picks.length;
  if (i >= n * DRAFT_ROUNDS) return null;
  const round = Math.floor(i / n);
  return round % 2 === 0 ? i % n : n - 1 - (i % n);
}

export function currentRound(d: DraftState): number {
  return Math.min(DRAFT_ROUNDS, Math.floor(d.picks.length / d.players.length) + 1);
}

/** Lo que eligió el jugador al que le toca. */
export function pick(d: DraftState, kind: DraftKind, value: number | string): DraftState | null {
  const who = currentPlayer(d);
  if (who === null) return null;
  const player = d.players[who];
  if (player[kind] !== null) return null;
  if (d.players.some((p) => p[kind] === value)) return null;
  const players = d.players.map((p, i) => (i === who ? { ...p, [kind]: value } : p));
  return { ...d, players, picks: [...d.picks, { player: who, kind }] };
}

export function undoPick(d: DraftState): DraftState {
  const last = d.picks[d.picks.length - 1];
  if (!last) return d;
  const players = d.players.map((p, i) => (i === last.player ? { ...p, [last.kind]: null } : p));
  return { ...d, players, picks: d.picks.slice(0, -1), applied: false };
}

// ───── Mapa ─────

export type MapCell =
  | { kind: 'mecatol' }
  | { kind: 'home'; player: number }
  | { kind: 'system'; tile: SystemTile; player: number }
  | { kind: 'open'; position: number };

function neighbors(h: Hex): string[] {
  return DIRS.map((d) => hexKey(add(h, d)));
}

/** Penalidad de tener dos sistemas al lado: anomalies juntas o wormholes iguales juntos. */
function clash(a: SystemTile, b: SystemTile): number {
  let p = 0;
  if (a.anomaly && b.anomaly) p += 10;
  if (a.wormhole && a.wormhole === b.wormhole) p += 10;
  return p;
}

function permutations<T>(list: T[]): T[][] {
  if (list.length <= 1) return [list];
  return list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [x, ...rest]));
}

/**
 * Arma el mapa con lo que ya se eligió: para cada jugador con lugar y slice,
 * su home system y los 5 sistemas, acomodados para que no queden anomalies ni
 * wormholes iguales pegados. Es determinístico: todos los dispositivos ven el mismo mapa.
 */
export function buildMap(d: DraftState, byId: Map<number, SystemTile>): Map<string, MapCell> {
  const cells = new Map<string, MapCell>();
  cells.set(hexKey([0, 0]), { kind: 'mecatol' });
  const placed = new Map<string, SystemTile>();
  for (let position = 1; position <= DRAFT_PLAYERS; position++) {
    const player = d.players.findIndex((p) => p.position === position);
    const owner = player >= 0 ? d.players[player] : null;
    if (!owner || owner.slice === null) {
      cells.set(hexKey(homeHex(position)), player >= 0 ? { kind: 'home', player } : { kind: 'open', position });
      continue;
    }
    cells.set(hexKey(homeHex(position)), { kind: 'home', player });
    const hexes = sliceHexes(position);
    const slice = (d.slices[owner.slice] ?? []).flatMap((id) => byId.get(id) ?? []);
    let best = slice;
    let bestScore = Infinity;
    for (const order of permutations(slice)) {
      let score = 0;
      order.forEach((tile, i) => {
        const key = hexKey(hexes[i]);
        for (const n of neighbors(hexes[i])) {
          const other = placed.get(n) ?? order.find((_, j) => j > i && hexKey(hexes[j]) === n);
          if (other && n !== key) score += clash(tile, other);
        }
      });
      if (score < bestScore) {
        best = order;
        bestScore = score;
      }
    }
    best.forEach((tile, i) => {
      cells.set(hexKey(hexes[i]), { kind: 'system', tile, player });
      placed.set(hexKey(hexes[i]), tile);
    });
  }
  return cells;
}

/** Map string (Tabletop Simulator y otras herramientas): números de sistema anillo por anillo; 0 = home system. */
export function mapString(cells: Map<string, MapCell>): string | null {
  const out: string[] = [];
  for (const h of ringHexes()) {
    const cell = cells.get(hexKey(h));
    if (!cell) return null;
    if (cell.kind === 'system') out.push(String(cell.tile.id));
    else if (cell.kind === 'home') out.push('0');
    else return null;
  }
  return out.join(' ');
}

export const SLICE_LETTERS = 'ABCDEFGHIJKL';
