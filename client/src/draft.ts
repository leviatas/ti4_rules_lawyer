import type { Anomaly, SystemTile, TechColor } from './types';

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
  /** Con qué parámetros se armaron las slices (los drafts viejos no lo tienen). */
  settings?: DraftSettings;
}

/**
 * Parámetros de balance. El valor de una slice es su óptimo (resources +
 * influence) más los pesos: cada planeta legendary, anomaly, wormhole y
 * especialidad tecnológica suma (o resta) lo que se le ponga.
 */
export interface DraftSettings {
  /** Diferencia máxima de valor entre la slice más fuerte y la más débil. */
  maxSpread: number;
  /** Valor mínimo y máximo de cada slice (null = sin límite). */
  minValue: number | null;
  maxValue: number | null;
  /** Peso de cada planeta legendary, por nombre. */
  legendary: Record<string, number>;
  anomaly: Record<Anomaly, number>;
  wormhole: number;
  tech: number;
}

export const DEFAULT_SETTINGS: DraftSettings = {
  maxSpread: 2,
  minValue: null,
  maxValue: null,
  legendary: {},
  anomaly: { 'asteroid-field': 0, 'gravity-rift': 0, nebula: 0, supernova: 0 },
  wormhole: 0,
  tech: 0,
};

export function withSettings(s?: Partial<DraftSettings> | null): DraftSettings {
  return { ...DEFAULT_SETTINGS, ...s, anomaly: { ...DEFAULT_SETTINGS.anomaly, ...s?.anomaly }, legendary: { ...s?.legendary } };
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
  blue: number;
  red: number;
  /** Óptimo total más los pesos de los parámetros. */
  value: number;
}

export function sliceStats(ids: number[], byId: Map<number, SystemTile>, settings: DraftSettings = DEFAULT_SETTINGS): SliceStats {
  const s: SliceStats = { resources: 0, influence: 0, optResources: 0, optInfluence: 0, techs: [], wormholes: [], legendary: 0, blue: 0, red: 0, value: 0 };
  let extra = 0;
  for (const id of ids) {
    const tile = byId.get(id);
    if (!tile) continue;
    if (isRed(tile)) s.red++;
    else s.blue++;
    if (tile.wormhole) {
      s.wormholes.push(tile.wormhole);
      extra += settings.wormhole;
    }
    if (tile.anomaly) extra += settings.anomaly[tile.anomaly] ?? 0;
    for (const p of tile.planets) {
      s.resources += p.resources;
      s.influence += p.influence;
      if (p.resources > p.influence) s.optResources += p.resources;
      else if (p.influence > p.resources) s.optInfluence += p.influence;
      else {
        s.optResources += p.resources / 2;
        s.optInfluence += p.influence / 2;
      }
      if (p.tech) {
        s.techs.push(p.tech);
        extra += settings.tech;
      }
      if (p.legendary) {
        s.legendary++;
        extra += settings.legendary[p.name] ?? 0;
      }
    }
  }
  s.value = s.optResources + s.optInfluence + extra;
  return s;
}

/** Lo que no cumple una slice: más de un legendary o wormhole, valor fuera del rango, forma distinta de 3 azules y 2 rojos. */
export type SliceProblem = 'legendary' | 'wormhole' | 'low' | 'high' | 'shape';

export function sliceProblems(s: SliceStats, settings: DraftSettings): SliceProblem[] {
  const out: SliceProblem[] = [];
  if (s.legendary > 1) out.push('legendary');
  if (s.wormholes.length > 1) out.push('wormhole');
  if (settings.minValue !== null && s.value < settings.minValue) out.push('low');
  if (settings.maxValue !== null && s.value > settings.maxValue) out.push('high');
  if (s.blue !== 3 || s.red !== 2) out.push('shape');
  return out;
}

/** Diferencia de valor entre la slice más fuerte y la más débil. */
export function valueSpread(stats: SliceStats[]): number {
  if (!stats.length) return 0;
  const values = stats.map((s) => s.value);
  return Math.max(...values) - Math.min(...values);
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

/** Qué tan lejos está un reparto de cumplir los parámetros: 0 = cumple todo. Las faltas graves pesan mucho más que la diferencia de valor. */
function cost(stats: SliceStats[], settings: DraftSettings): number {
  let c = 0;
  for (const s of stats) {
    c += Math.max(0, s.legendary - 1) * 1000 + Math.max(0, s.wormholes.length - 1) * 1000;
    if (settings.minValue !== null) c += Math.max(0, settings.minValue - s.value) * 100;
    if (settings.maxValue !== null) c += Math.max(0, s.value - settings.maxValue) * 100;
  }
  return c + Math.max(0, valueSpread(stats) - settings.maxSpread) * 100;
}

/** Desempate entre repartos que cumplen: lo más parejo posible, también en resources. */
function evenness(stats: SliceStats[]): number {
  const res = stats.map((s) => s.optResources);
  return valueSpread(stats) + (Math.max(...res) - Math.min(...res)) / 4;
}

export interface Generated {
  slices: number[][];
  /** Si se encontró un reparto que cumple todos los parámetros. */
  ok: boolean;
}

/**
 * Reparte sistemas en slices de 3 azules y 2 rojos que cumplan los parámetros:
 * como mucho un legendary y un wormhole por slice, el valor dentro del rango y
 * la diferencia entre la más fuerte y la más débil dentro del máximo. Arranca
 * de repartos al azar y los va mejorando cambiando sistemas de a pares (entre
 * slices o con los que sobran); se queda con el primero que cumple, así cada
 * tirada sale distinta.
 */
export function generateSlices(
  tiles: SystemTile[],
  count: number,
  settings: DraftSettings = DEFAULT_SETTINGS,
  rng: () => number = Math.random,
): Generated {
  const byId = new Map(tiles.map((t) => [t.id, t]));
  const blueAll = tiles.filter((t) => !isRed(t)).map((t) => t.id);
  const redAll = tiles.filter(isRed).map((t) => t.id);
  const nb = count * 3;
  const nr = count * 2;
  const build = (b: number[], r: number[]) => Array.from({ length: count }, (_, i) => [...b.slice(i * 3, i * 3 + 3), ...r.slice(i * 2, i * 2 + 2)]);
  const measure = (b: number[], r: number[]) => {
    const stats = build(b, r).map((ids) => sliceStats(ids, byId, settings));
    return { c: cost(stats, settings), e: evenness(stats) };
  };

  let best: { b: number[]; r: number[]; c: number; e: number } | null = null;
  for (let restart = 0; restart < 80; restart++) {
    const b = shuffle(blueAll, rng);
    const r = shuffle(redAll, rng);
    let cur = measure(b, r);
    for (let step = 0; step < 2500 && cur.c > 0; step++) {
      // Un cambio al azar: dos azules o dos rojos, al menos uno en una slice.
      const useBlue = rng() < 0.6;
      const list = useBlue ? b : r;
      const used = useBlue ? nb : nr;
      if (list.length < 2) continue;
      const i = Math.floor(rng() * used);
      const j = Math.floor(rng() * list.length);
      if (i === j || (i < used && j < used && Math.floor(i / (useBlue ? 3 : 2)) === Math.floor(j / (useBlue ? 3 : 2)))) continue;
      [list[i], list[j]] = [list[j], list[i]];
      const next = measure(b, r);
      if (next.c < cur.c || (next.c === cur.c && next.e <= cur.e)) cur = next;
      else [list[i], list[j]] = [list[j], list[i]];
    }
    if (!best || cur.c < best.c || (cur.c === best.c && cur.e < best.e)) best = { b: [...b], r: [...r], ...cur };
    if (best.c === 0) break;
  }
  if (!best) return { slices: [], ok: false };
  // El orden dentro de la slice decide dónde va cada sistema en el mapa (si no hay choques).
  return { slices: build(best.b, best.r).map((ids) => shuffle(ids, rng)), ok: best.c === 0 };
}

/** Intercambia dos sistemas: entre slices, dentro de una, o uno de una slice con uno que no se usa. */
export function swapTiles(slices: number[][], a: number, b: number): number[][] {
  return slices.map((ids) => ids.map((id) => (id === a ? b : id === b ? a : id)));
}

export function newDraft(
  names: string[],
  slices: number[][],
  factionPool: string[],
  settings: DraftSettings,
  rng: () => number = Math.random,
): DraftState {
  return {
    settings,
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
