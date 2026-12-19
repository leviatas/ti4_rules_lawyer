import type { Anomaly, SystemTile, TechColor } from './types';

// Draft del mapa para 3 a 6 jugadores (mapa de 3 anillos; con menos de 6, los
// lugares que sobran van con hyperlanes, como en PoK), en dos formatos:
// - Milty: slices de 5 sistemas (3 azules y 2 rojos) y cada jugador elige, en
//   orden serpiente, una slice, una facción y su lugar en el orden de speaker
//   (que es también dónde se sienta en el mapa).
// - Nucleus: el centro (los 6 sistemas pegados a Mecatol y los 6 equidistantes)
//   viene armado y balanceado; las slices son de 3 sistemas (2 azules y 1 rojo:
//   los dos vecinos del home y el de adelante) y se elige por separado el
//   asiento en el mapa, que trae su parte del centro.
// El mapa sale de lo elegido. Todo son funciones puras: el estado del draft
// vive en GameState (y se comparte si la partida está compartida), y cada
// dispositivo calcula el mismo mapa.

/** Lugares para home systems en el mapa de 3 anillos. */
export const MAP_SEATS = 6;
export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 6;

/** Qué lugares del mapa se usan según la cantidad de jugadores (1 = abajo, en sentido horario); el resto lleva hyperlanes. */
export function activeSeats(players: number): number[] {
  if (players <= 3) return [1, 3, 5];
  if (players === 4) return [1, 2, 4, 5];
  if (players === 5) return [1, 2, 3, 4, 5];
  return [1, 2, 3, 4, 5, 6];
}

export type DraftMode = 'milty' | 'nucleus';

export type DraftKind = 'slice' | 'faction' | 'position' | 'seat';

/** Sistemas del centro en Nucleus: uno pegado a Mecatol y un equidistante por asiento. */
export const NUCLEUS_SIZE = MAP_SEATS * 2;

/** Azules y rojos de cada slice según el formato. */
export const SLICE_SHAPE: Record<DraftMode, { blue: number; red: number }> = {
  milty: { blue: 3, red: 2 },
  nucleus: { blue: 2, red: 1 },
};

export interface DraftPlayer {
  name: string;
  /** Índice en `slices`. */
  slice: number | null;
  faction: string | null;
  /** Orden de speaker: 1 = speaker; los lugares siguen en sentido horario. */
  position: number | null;
  /** Nucleus: asiento en el mapa (1 = abajo, después en sentido horario). En Milty el asiento es el orden de speaker. */
  seat?: number | null;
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
  /** Formato (los drafts viejos son Milty). */
  mode?: DraftMode;
  /** Nucleus: los sistemas del centro, en orden: los pegados a Mecatol del asiento 1 al 6 y después los equidistantes. */
  nucleus?: number[];
  /** Seed con el que se sorteó: con la misma configuración arma exactamente el mismo draft. */
  seed?: number;
  /** Se cambiaron las slices a mano o se volvieron a sortear: el seed ya no reproduce lo que hay. */
  seedEdited?: boolean;
  /** Nombres cambiados después de armar el draft (viejo → nuevo; ver `renamePlayer`). */
  renames?: Record<string, string>;
}

/** Lo que tienen en común los drafts para cambiar nombres (Milty/Nucleus y Twilight's Fall). */
export interface Named {
  players: { name: string }[];
  renames?: Record<string, string>;
}

export const MAX_NAME = 20;

/**
 * Pone los nombres de los jugadores (pueden intercambiarse dos); null si alguno
 * queda vacío o repetido. Las elecciones van por índice, así que no se tocan.
 * `renames` guarda de qué nombre a cuál se pasó, para que los dispositivos que
 * eran ese jugador lo sigan siendo.
 */
export function renamePlayers<D extends Named>(d: D, names: string[]): D | null {
  const old = d.players.map((p) => p.name);
  const finals = old.map((n, i) => (names[i] ?? n).trim().slice(0, MAX_NAME));
  if (finals.some((n) => !n || n === '*') || new Set(finals).size !== finals.length) return null;
  if (finals.every((n, i) => n === old[i])) return d;
  const renames: Record<string, string> = {};
  for (const [from, to] of Object.entries(d.renames ?? {})) {
    const j = old.indexOf(to);
    renames[from] = j >= 0 ? finals[j] : to;
  }
  finals.forEach((n, i) => {
    if (n !== old[i]) renames[old[i]] = n;
  });
  // Un nombre que sigue en uso no redirige a nadie.
  for (const from of Object.keys(renames)) if (finals.includes(from)) delete renames[from];
  return { ...d, players: d.players.map((p, i) => ({ ...p, name: finals[i] })), renames };
}

/** El nombre actual de quien era `name` (sigue los cambios de nombre). */
export function currentName(d: Named, name: string): string {
  let n = name;
  for (let i = 0; i < 50 && !d.players.some((p) => p.name === n) && d.renames?.[n] !== undefined; i++) n = d.renames[n];
  return n;
}

export const draftMode = (d: DraftState): DraftMode => d.mode ?? 'milty';

export const MAX_SEED = 999999;

/** Un seed al azar, de 1 a 999999. */
export function randomSeed(): number {
  return 1 + Math.floor(Math.random() * MAX_SEED);
}

/** Generador de números al azar a partir de un seed (mulberry32): el mismo seed da siempre la misma secuencia. */
export function seededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Rondas del draft: una por cada cosa que elige cada jugador. */
export const draftRounds = (d: DraftState): number => (draftMode(d) === 'nucleus' ? 4 : 3);

/**
 * Lugar en el mapa (1 a 6) de un jugador: en Milty sale de su lugar en el orden
 * de speaker y en Nucleus de su asiento, salteando los lugares con hyperlanes.
 */
export function mapSeat(d: DraftState, p: DraftPlayer): number | null {
  const pickNum = draftMode(d) === 'nucleus' ? (p.seat ?? null) : p.position;
  return pickNum === null ? null : (activeSeats(d.players.length)[pickNum - 1] ?? null);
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
  /** Cada space station (+1 commodity para quien la controla). */
  station: number;
}

export const DEFAULT_SETTINGS: DraftSettings = {
  maxSpread: 2,
  minValue: null,
  maxValue: null,
  // Lo que vale cada planeta legendary por su habilidad.
  legendary: { Primor: 1, "Hope's End": 2, Faunus: 1, Emelpar: 2.5, Tempesta: 1, Industrex: 2, Garbozia: 1.5 },
  anomaly: { 'asteroid-field': 0, 'gravity-rift': 0, nebula: 0, supernova: 0, 'entropic-scar': 1.5 },
  wormhole: 0,
  tech: 0.5,
  station: 1,
};

/** Completa con los valores por defecto lo que no se haya puesto. */
export function withSettings(s?: Partial<DraftSettings> | null): DraftSettings {
  return { ...DEFAULT_SETTINGS, ...s, anomaly: { ...DEFAULT_SETTINGS.anomaly, ...s?.anomaly }, legendary: { ...DEFAULT_SETTINGS.legendary, ...s?.legendary } };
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

/**
 * Los 5 lugares de la slice de un home system, en el orden de `SLICE_SPOTS`:
 * sus dos vecinos del anillo 3 (derecha e izquierda, mirando desde el home
 * hacia Mecatol), el de adelante (anillo 2), el pegado a Mecatol (anillo 1) y
 * el equidistante (anillo 2, a la izquierda, entre este home y el siguiente).
 * En Nucleus la slice son los 3 primeros y los otros dos son del centro.
 */
export function sliceHexes(position: number): Hex[] {
  const h = seatDir(position);
  const d = DIRS[h];
  const next = DIRS[(h + 1) % 6];
  const prev = DIRS[(h + 5) % 6];
  return [add(mul(d, 2), prev), add(mul(d, 2), next), mul(d, 2), d, add(d, next)];
}

export type SliceSpot = 'right' | 'left' | 'front' | 'mecatol' | 'equidistant';
export const SLICE_SPOTS: SliceSpot[] = ['right', 'left', 'front', 'mecatol', 'equidistant'];

/** Los lugares del centro en Nucleus, en el orden de `DraftState.nucleus`. */
export function nucleusHexes(): Hex[] {
  const out: Hex[] = [];
  for (let seat = 1; seat <= MAP_SEATS; seat++) out.push(sliceHexes(seat)[3]);
  for (let seat = 1; seat <= MAP_SEATS; seat++) out.push(sliceHexes(seat)[4]);
  return out;
}

/** Los sistemas del centro que tocan a un asiento: el pegado a Mecatol, el equidistante de la izquierda y el de la derecha (índices en `nucleus`). */
export function seatNucleus(seat: number): { mecatol: number; left: number; right: number } {
  const i = seat - 1;
  return { mecatol: i, left: MAP_SEATS + i, right: MAP_SEATS + ((i + MAP_SEATS - 1) % MAP_SEATS) };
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
  /** El óptimo separado: lo que va sólo a resources, sólo a influence, y los planetas que dan lo mismo (flex). */
  optR: number;
  optI: number;
  flex: number;
  anomalies: Anomaly[];
  techs: TechColor[];
  wormholes: ('alpha' | 'beta')[];
  legendary: number;
  /** Nombres de los planetas legendary (para mostrar su habilidad). */
  legendaryNames: string[];
  /** Space stations: cada una es +1 commodity. */
  stations: number;
  blue: number;
  red: number;
  /** Óptimo total más los pesos de los parámetros. */
  value: number;
}

export function sliceStats(ids: number[], byId: Map<number, SystemTile>, settings: DraftSettings = DEFAULT_SETTINGS): SliceStats {
  const s: SliceStats = { resources: 0, influence: 0, optResources: 0, optInfluence: 0, optR: 0, optI: 0, flex: 0, anomalies: [], legendaryNames: [], stations: 0, techs: [], wormholes: [], legendary: 0, blue: 0, red: 0, value: 0 };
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
    for (const a of [tile.anomaly, tile.anomaly2]) {
      if (!a) continue;
      s.anomalies.push(a);
      extra += settings.anomaly[a] ?? 0;
    }
    for (const p of tile.planets) {
      s.resources += p.resources;
      s.influence += p.influence;
      if (p.resources > p.influence) {
        s.optResources += p.resources;
        s.optR += p.resources;
      } else if (p.influence > p.resources) {
        s.optInfluence += p.influence;
        s.optI += p.influence;
      } else {
        s.flex += p.resources;
        s.optResources += p.resources / 2;
        s.optInfluence += p.influence / 2;
      }
      if (p.tech) {
        s.techs.push(p.tech);
        extra += settings.tech;
      }
      if (p.station) {
        s.stations++;
        extra += settings.station;
      }
      if (p.legendary) {
        s.legendary++;
        s.legendaryNames.push(p.name);
        extra += settings.legendary[p.name] ?? 0;
      }
    }
  }
  s.value = s.optResources + s.optInfluence + extra;
  return s;
}

/** Lo que no cumple una slice: más de un legendary o wormhole, valor fuera del rango, forma distinta a la del formato. */
export type SliceProblem = 'legendary' | 'wormhole' | 'low' | 'high' | 'shape';

export function sliceProblems(s: SliceStats, settings: DraftSettings, mode: DraftMode = 'milty'): SliceProblem[] {
  const out: SliceProblem[] = [];
  if (s.legendary > 1) out.push('legendary');
  if (s.wormholes.length > 1) out.push('wormhole');
  if (settings.minValue !== null && s.value < settings.minValue) out.push('low');
  if (settings.maxValue !== null && s.value > settings.maxValue) out.push('high');
  if (s.blue !== SLICE_SHAPE[mode].blue || s.red !== SLICE_SHAPE[mode].red) out.push('shape');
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

/** Cuántas slices se pueden armar con estos sistemas (en Nucleus, después de separar el centro: 6 azules y 6 rojos). */
export function maxSlices(tiles: SystemTile[], mode: DraftMode = 'milty'): number {
  const red = tiles.filter(isRed).length;
  const blue = tiles.length - red;
  const shape = SLICE_SHAPE[mode];
  const used = mode === 'nucleus' ? NUCLEUS_SIZE / 2 : 0;
  return Math.max(0, Math.min(Math.floor((blue - used) / shape.blue), Math.floor((red - used) / shape.red)));
}

/** Valor de un asiento de Nucleus: el sistema pegado a Mecatol entero y la mitad de cada equidistante (se comparten con el vecino). */
export function seatValue(nucleus: number[], seat: number, byId: Map<number, SystemTile>, settings: DraftSettings): number {
  const n = seatNucleus(seat);
  const v = (i: number) => sliceStats([nucleus[i]], byId, settings).value;
  return v(n.mecatol) + (v(n.left) + v(n.right)) / 2;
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
  return { slices: build(best.b, best.r).map((ids) => arrangeSlice(shuffle(ids, rng), byId)), ok: best.c === 0 };
}

export interface GeneratedNucleus extends Generated {
  nucleus: number[];
}

/**
 * Nucleus: arma el centro (6 azules y 6 rojos) y las slices de 2 azules y 1
 * rojo. Busca que las slices queden parejas entre sí, que los asientos (lo que
 * cada uno toca del centro) también, y que en el centro no queden anomalies ni
 * wormholes iguales pegados. Misma búsqueda que `generateSlices`.
 */
export function generateNucleus(
  tiles: SystemTile[],
  count: number,
  settings: DraftSettings = DEFAULT_SETTINGS,
  rng: () => number = Math.random,
  /** Lugares del mapa con jugador (los demás llevan hyperlanes): sólo esos asientos se balancean. */
  active: number[] = activeSeats(MAX_PLAYERS),
): GeneratedNucleus {
  const byId = new Map(tiles.map((t) => [t.id, t]));
  const value = new Map(tiles.map((t) => [t.id, sliceStats([t.id], byId, settings)]));
  const blueAll = tiles.filter((t) => !isRed(t)).map((t) => t.id);
  const redAll = tiles.filter(isRed).map((t) => t.id);
  const half = NUCLEUS_SIZE / 2;
  const nb = count * 2;
  const nr = count;
  if (blueAll.length < nb + half || redAll.length < nr + half) return { slices: [], nucleus: [], ok: false };

  const hexes = nucleusHexes();
  const adjacent: [number, number][] = [];
  hexes.forEach((h, i) => {
    const near = new Set(neighbors(h));
    hexes.forEach((o, j) => {
      if (j > i && near.has(hexKey(o))) adjacent.push([i, j]);
    });
  });

  // `b` y `r`: primero los de las slices, después los del centro, después los que sobran. `order`: en qué lugar del centro va cada uno.
  const build = (b: number[], r: number[]) => Array.from({ length: count }, (_, i) => [b[i * 2], b[i * 2 + 1], r[i]]);
  const center = (b: number[], r: number[], order: number[]) => {
    const pool = [...b.slice(nb, nb + half), ...r.slice(nr, nr + half)];
    return order.map((k) => pool[k]);
  };
  const measure = (b: number[], r: number[], order: number[]) => {
    const slices = build(b, r).map((ids) => sliceStats(ids, byId, settings));
    const nucleus = center(b, r, order);
    const seats = active.map((seat) => {
      const n = seatNucleus(seat);
      const v = (k: number) => value.get(nucleus[k])!;
      return { value: v(n.mecatol).value + (v(n.left).value + v(n.right).value) / 2, legendary: v(n.mecatol).legendary + v(n.left).legendary + v(n.right).legendary };
    });
    let c = cost(slices, settings);
    for (const s of seats) c += Math.max(0, s.legendary - 1) * 1000;
    const seatValues = seats.map((s) => s.value);
    const seatSpread = Math.max(...seatValues) - Math.min(...seatValues);
    c += Math.max(0, seatSpread - settings.maxSpread) * 100;
    for (const [i, j] of adjacent) c += clash(byId.get(nucleus[i])!, byId.get(nucleus[j])!) * 100;
    return { c, e: evenness(slices) + seatSpread };
  };

  let best: { b: number[]; r: number[]; order: number[]; c: number; e: number } | null = null;
  for (let restart = 0; restart < 60; restart++) {
    const b = shuffle(blueAll, rng);
    const r = shuffle(redAll, rng);
    const order = shuffle(
      Array.from({ length: NUCLEUS_SIZE }, (_, i) => i),
      rng,
    );
    let cur = measure(b, r, order);
    for (let step = 0; step < 3000 && cur.c > 0; step++) {
      // Un cambio al azar: dos azules, dos rojos (al menos uno en uso) o dos lugares del centro.
      const roll = rng();
      let list: number[];
      let i: number;
      let j: number;
      if (roll < 0.25) {
        list = order;
        i = Math.floor(rng() * NUCLEUS_SIZE);
        j = Math.floor(rng() * NUCLEUS_SIZE);
      } else {
        const useBlue = roll < 0.7;
        list = useBlue ? b : r;
        const used = (useBlue ? nb : nr) + half;
        i = Math.floor(rng() * used);
        j = Math.floor(rng() * list.length);
        if (useBlue && i < nb && j < nb && Math.floor(i / 2) === Math.floor(j / 2)) continue;
      }
      if (i === j) continue;
      [list[i], list[j]] = [list[j], list[i]];
      const next = measure(b, r, order);
      if (next.c < cur.c || (next.c === cur.c && next.e <= cur.e)) cur = next;
      else [list[i], list[j]] = [list[j], list[i]];
    }
    if (!best || cur.c < best.c || (cur.c === best.c && cur.e < best.e)) best = { b: [...b], r: [...r], order: [...order], ...cur };
    if (best.c === 0) break;
  }
  if (!best) return { slices: [], nucleus: [], ok: false };
  return { slices: build(best.b, best.r).map((ids) => arrangeSlice(shuffle(ids, rng), byId)), nucleus: center(best.b, best.r, best.order), ok: best.c === 0 };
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
  nucleus?: number[],
): DraftState {
  const mode: DraftMode = nucleus ? 'nucleus' : 'milty';
  return {
    settings,
    mode,
    ...(nucleus ? { nucleus } : {}),
    players: shuffle(names, rng).map((name) => ({ name, slice: null, faction: null, position: null, ...(nucleus ? { seat: null } : {}) })),
    slices,
    factions: factionPool,
    picks: [],
    applied: false,
  };
}

/** A quién le toca: orden serpiente (1→6, 6→1, 1→6…). null si ya terminó. */
export function currentPlayer(d: DraftState): number | null {
  const n = d.players.length;
  const i = d.picks.length;
  if (i >= n * draftRounds(d)) return null;
  const round = Math.floor(i / n);
  return round % 2 === 0 ? i % n : n - 1 - (i % n);
}

export function currentRound(d: DraftState): number {
  return Math.min(draftRounds(d), Math.floor(d.picks.length / d.players.length) + 1);
}

/** Lo que eligió el jugador al que le toca. */
export function pick(d: DraftState, kind: DraftKind, value: number | string): DraftState | null {
  const who = currentPlayer(d);
  if (who === null) return null;
  const player = d.players[who];
  if (kind === 'seat' && draftMode(d) !== 'nucleus') return null;
  if ((player[kind] ?? null) !== null) return null;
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
  /** `player` null: sistema del centro en Nucleus. */
  | { kind: 'system'; tile: SystemTile; player: number | null }
  /** Asiento libre: en Milty, el lugar en el orden de speaker; en Nucleus, el asiento. */
  | { kind: 'open'; position: number }
  /** Lugar sin jugador (menos de 6): va con hyperlanes. */
  | { kind: 'hyperlane' }
  /** Twilight's Fall: lugar todavía vacío (`available`: se puede poner un sistema ahora). */
  | { kind: 'empty'; available: boolean };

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

/**
 * Acomoda los sistemas de una slice en sus lugares (los de `sliceHexes`) para
 * que no queden anomalies ni wormholes iguales pegados dentro de la slice. El
 * mapa usa este mismo orden, así que queda igual que lo que muestra la slice.
 */
export function arrangeSlice(ids: number[], byId: Map<number, SystemTile>): number[] {
  const hexes = sliceHexes(1).slice(0, ids.length);
  const score = (order: number[]) => {
    let c = 0;
    order.forEach((id, i) => {
      const near = new Set(neighbors(hexes[i]));
      order.forEach((other, j) => {
        if (j > i && near.has(hexKey(hexes[j]))) c += clash(byId.get(id)!, byId.get(other)!);
      });
    });
    return c;
  };
  let best = ids;
  let bestScore = score(ids);
  for (const order of permutations(ids)) {
    if (bestScore === 0) break;
    const sc = score(order);
    if (sc < bestScore) {
      best = order;
      bestScore = sc;
    }
  }
  return best;
}

function permutations<T>(list: T[]): T[][] {
  if (list.length <= 1) return [list];
  return list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [x, ...rest]));
}

/**
 * Arma el mapa con lo que ya se eligió: en Nucleus, el centro tal como se
 * armó; para cada jugador con asiento y slice, su home system y los sistemas
 * de la slice, cada uno en el mismo lugar que muestra la slice. Es
 * determinístico: todos los dispositivos ven el mismo mapa.
 */
export function buildMap(d: DraftState, byId: Map<number, SystemTile>): Map<string, MapCell> {
  const cells = new Map<string, MapCell>();
  cells.set(hexKey([0, 0]), { kind: 'mecatol' });
  if (draftMode(d) === 'nucleus') {
    nucleusHexes().forEach((h, i) => {
      const tile = byId.get(d.nucleus?.[i] ?? -1);
      if (!tile) return;
      cells.set(hexKey(h), { kind: 'system', tile, player: null });
    });
  }
  const active = activeSeats(d.players.length);
  const nucleusMode = draftMode(d) === 'nucleus';
  for (let position = 1; position <= MAP_SEATS; position++) {
    if (!active.includes(position)) {
      // Sin jugador: el home y su slice van con hyperlanes (el centro de Nucleus queda).
      const hexes = [homeHex(position), ...sliceHexes(position).slice(0, nucleusMode ? 3 : 5)];
      for (const h of hexes) cells.set(hexKey(h), { kind: 'hyperlane' });
      continue;
    }
    const player = d.players.findIndex((p) => mapSeat(d, p) === position);
    const owner = player >= 0 ? d.players[player] : null;
    if (!owner || owner.slice === null) {
      cells.set(hexKey(homeHex(position)), player >= 0 ? { kind: 'home', player } : { kind: 'open', position: active.indexOf(position) + 1 });
      continue;
    }
    cells.set(hexKey(homeHex(position)), { kind: 'home', player });
    // Cada sistema va en el lugar que muestra la slice (el orden ya se acomodó al armarla).
    sliceHexes(position).forEach((h, i) => {
      const tile = byId.get(d.slices[owner.slice!]?.[i] ?? -1);
      if (tile) cells.set(hexKey(h), { kind: 'system', tile, player });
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
