import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { useConfirm } from '../components/ConfirmDialog';
import { ANOMALY_LABEL, MapBoard, TileInfo, WORMHOLE_SYMBOL } from '../components/MapBoard';
import { LegendaryNotes, OptimalBadges, SliceFeatures, SliceMini, type MiniCell } from '../components/SliceMini';
import { SharePanel, type ShareProps } from '../components/turn/SharePanel';
import { PlayerNames } from '../components/PlayerNames';
import {
  MAX_PLAYERS,
  MIN_PLAYERS,
  renamePlayers,
  activeSeats,
  SLICE_LETTERS,
  buildMap,
  currentPlayer,
  currentRound,
  draftMode,
  draftRounds,
  generateNucleus,
  generateSlices,
  homeHex,
  seatNucleus,
  sliceHexes,
  seatValue,
  isRed,
  mapString,
  maxSlices,
  newDraft,
  pick,
  sliceProblems,
  sliceStats,
  swapTiles,
  MAX_SEED,
  randomSeed,
  seededRng,
  undoPick,
  valueSpread,
  withSettings,
  type DraftKind,
  type DraftMode,
  type Hex,
  type DraftSettings,
  type DraftState,
} from '../draft';
import type { GameState, Update } from '../game';
import { useI18n } from '../i18n';
import type { Anomaly, Faction, SystemTile, TwilightContent } from '../types';
import { FactionIcon } from '../components/TechIcon';
import { TwilightBoard, TwilightSetup } from './TwilightDraft';

interface Props {
  game: GameState;
  update: Update;
  /** Sistemas de las expansiones activas: de acá salen las slices. */
  tiles: SystemTile[];
  /** Todos los sistemas (para mostrar los de un draft aunque después se apague su expansión). */
  allTiles: SystemTile[];
  /** Facciones de las expansiones activas: de acá sale el pool. */
  factions: Faction[];
  /** Todas las facciones (para mostrar las de un draft aunque después se apague su expansión). */
  allFactions: Faction[];
  /** Lo de Twilight's Fall (null mientras carga). */
  twilight: TwilightContent | null;
  onGoToGame: () => void;
  share: ShareProps;
  /** Quién es este dispositivo en el draft (nombre, '*' = elige por todos, null = sin elegir). */
  drafter: string | null;
  setDrafter: (name: string | null) => void;
}

const SETTINGS_KEY = 'ti4rl.draftSettings';
const MODE_KEY = 'ti4rl.draftMode';
const DRAFTER_KEY = 'ti4rl.drafter';
export const EVERYONE = '*';

/** Quién es este dispositivo en el draft: se guarda en el dispositivo, no en la partida compartida. */
export function useDrafter() {
  const [drafter, setDrafter] = useState<string | null>(() => localStorage.getItem(DRAFTER_KEY));
  useEffect(() => {
    if (drafter) localStorage.setItem(DRAFTER_KEY, drafter);
    else localStorage.removeItem(DRAFTER_KEY);
  }, [drafter]);
  return [drafter, setDrafter] as const;
}

/** Si al dispositivo le toca elegir en el draft (sólo si eligió su nombre). */
export function isMyDraftTurn(draft: DraftState | null, drafter: string | null): boolean {
  if (!draft || !drafter || drafter === EVERYONE) return false;
  const who = currentPlayer(draft);
  return who !== null && draft.players[who].name === drafter;
}

/** Cuando le toca al dispositivo: vibra, lo avisa en el título de la pestaña y, si está en segundo plano, con una notificación. */
export function useDraftTurnAlert(myTurn: boolean, picks: number, title: string, body: string) {
  useEffect(() => {
    if (!myTurn) return;
    navigator.vibrate?.(200);
    if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body, tag: 'ti4rl-draft' });
      } catch {
        // Algunos navegadores de celular sólo muestran notificaciones desde un service worker.
      }
    }
    const previous = document.title;
    document.title = `⬡ ${title} · ${previous}`;
    return () => {
      document.title = previous;
    };
  }, [myTurn, picks, title, body]);
}

const isDefault = (s: DraftSettings) => JSON.stringify(withSettings(s)) === JSON.stringify(withSettings());

/** Guarda los parámetros de este dispositivo; si son los de por defecto no guarda nada, así le llegan los defaults nuevos. */
function saveSettings(s: DraftSettings) {
  if (isDefault(s)) localStorage.removeItem(SETTINGS_KEY);
  else localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

function loadSettings(): DraftSettings {
  try {
    return withSettings(JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? 'null'));
  } catch {
    return withSettings();
  }
}

function sample<T>(list: T[], n: number, rng: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

/** Nombres sin repetir: cada jugador se identifica por el suyo. */
function uniqueNames(names: string[]): string[] {
  const seen = new Map<string, number>();
  return names.map((name) => {
    const n = (seen.get(name) ?? 0) + 1;
    seen.set(name, n);
    return n > 1 ? `${name} ${n}` : name;
  });
}

type SetupMode = DraftMode | 'twilight';

function loadMode(): SetupMode {
  const m = localStorage.getItem(MODE_KEY);
  return m === 'nucleus' || m === 'twilight' ? m : 'milty';
}

export function MapView(props: Props) {
  const { t } = useI18n();
  const { draft, twilight } = props.game;
  const [mode, setMode] = useState<SetupMode>(loadMode);
  if (twilight) return <TwilightBoard {...props} draft={twilight} content={props.twilight} />;
  if (draft) return <DraftBoard {...props} draft={draft} />;
  const chips = (
    <div className="chips" role="radiogroup" aria-label={t.map.mode}>
      {(['milty', 'nucleus', 'twilight'] as const).map((m) => (
        <button
          key={m}
          type="button"
          role="radio"
          aria-checked={mode === m}
          className={`chip${mode === m ? ' active' : ''}`}
          onClick={() => {
            setMode(m);
            localStorage.setItem(MODE_KEY, m);
          }}
        >
          {t.map.modeName[m]}
        </button>
      ))}
    </div>
  );
  if (mode === 'twilight')
    return (
      <TwilightSetup
        update={props.update}
        tiles={props.tiles}
        factions={props.factions}
        content={props.twilight}
        defaultPlayers={props.game.playerCount}
        modeChips={chips}
      />
    );
  return <DraftSetup update={props.update} tiles={props.tiles} factions={props.factions} defaultPlayers={props.game.playerCount} mode={mode} modeChips={chips} />;
}

/** Un número con decimales; vacío = sin límite (si se permite). */
function NumField({ label, value, onChange, empty }: { label: ReactNode; value: number | null; onChange: (v: number | null) => void; empty?: string }) {
  const [text, setText] = useState(value === null ? '' : String(value));
  useEffect(() => {
    setText((cur) => (cur !== '' && Number(cur) === value ? cur : value === null ? '' : String(value)));
  }, [value]);
  return (
    <label className="num-field">
      <span>{label}</span>
      <input
        type="number"
        inputMode="decimal"
        step={0.5}
        value={text}
        placeholder={empty}
        onChange={(e) => {
          setText(e.target.value);
          if (e.target.value === '') onChange(empty !== undefined ? null : 0);
          else if (!Number.isNaN(Number(e.target.value))) onChange(Number(e.target.value));
        }}
      />
    </label>
  );
}

const ANOMALIES: Anomaly[] = ['asteroid-field', 'gravity-rift', 'nebula', 'supernova', 'entropic-scar'];

/** Las slices (y, en Nucleus, el centro) con los sistemas de las expansiones activas. */
function generate(
  mode: DraftMode,
  tiles: SystemTile[],
  count: number,
  settings: DraftSettings,
  players: number,
  rng: () => number = Math.random,
): { slices: number[][]; nucleus?: number[] } {
  return mode === 'nucleus' ? generateNucleus(tiles, count, settings, rng, activeSeats(players)) : generateSlices(tiles, count, settings, rng);
}

/** Los parámetros de balance: rango de valor, diferencia máxima y pesos. */
function SettingsForm({ settings, onChange, tiles }: { settings: DraftSettings; onChange: (s: DraftSettings) => void; tiles: SystemTile[] }) {
  const { t } = useI18n();
  const legendaries = useMemo(() => tiles.flatMap((tile) => tile.planets.filter((p) => p.legendary).map((p) => p.name)), [tiles]);
  const set = (patch: Partial<DraftSettings>) => onChange({ ...settings, ...patch });
  return (
    <div className="draft-settings">
      <p className="muted small">{t.map.settingsHint}</p>
      <div className="num-grid">
        <NumField label={t.map.maxSpread} value={settings.maxSpread} onChange={(v) => set({ maxSpread: Math.max(0, v ?? 0) })} />
        <NumField label={t.map.minValue} value={settings.minValue} empty={t.map.noLimit} onChange={(v) => set({ minValue: v })} />
        <NumField label={t.map.maxValue} value={settings.maxValue} empty={t.map.noLimit} onChange={(v) => set({ maxValue: v })} />
      </div>
      <h4 className="field-label">{t.map.weights}</h4>
      <p className="muted small">{t.map.weightsHint}</p>
      <div className="num-grid">
        {legendaries.map((name) => (
          <NumField
            key={name}
            label={`★ ${name}`}
            value={settings.legendary[name] ?? 0}
            onChange={(v) => set({ legendary: { ...settings.legendary, [name]: v ?? 0 } })}
          />
        ))}
        {ANOMALIES.map((a) => (
          <NumField key={a} label={ANOMALY_LABEL[a]} value={settings.anomaly[a]} onChange={(v) => set({ anomaly: { ...settings.anomaly, [a]: v ?? 0 } })} />
        ))}
        <NumField label={t.map.weightWormhole} value={settings.wormhole} onChange={(v) => set({ wormhole: v ?? 0 })} />
        <NumField label={t.map.weightTech} value={settings.tech} onChange={(v) => set({ tech: v ?? 0 })} />
        <NumField label={t.map.weightStation} value={settings.station} onChange={(v) => set({ station: v ?? 0 })} />
      </div>
      <button type="button" className="btn ghost small-btn" disabled={isDefault(settings)} onClick={() => onChange(withSettings())}>
        ↺ {t.map.resetSettings}
      </button>
    </div>
  );
}

/** Configuración: nombres de los jugadores, tamaño de los pools y parámetros de balance. */
function DraftSetup({
  update,
  tiles,
  factions,
  defaultPlayers,
  mode,
  modeChips,
}: Pick<Props, 'update' | 'tiles' | 'factions'> & { defaultPlayers: number; mode: DraftMode; modeChips: ReactNode }) {
  const { t } = useI18n();
  // Arranca con la cantidad de jugadores de Partida (el draft llega hasta 6).
  const [playerCount, setPlayerCount] = useState(() => Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, defaultPlayers)));
  const [allNames, setNames] = useState<string[]>(() => Array.from({ length: MAX_PLAYERS }, () => ''));
  const names = allNames.slice(0, playerCount);
  const most = maxSlices(tiles, mode);
  const [wantedSlices, setSliceCount] = useState(playerCount + 1);
  const sliceCount = Math.max(Math.min(playerCount, most), Math.min(wantedSlices, most));
  const [wantedFactions, setFactionCount] = useState(playerCount + 3);
  const factionCount = Math.max(Math.min(playerCount, factions.length), Math.min(wantedFactions, factions.length));
  const [settings, setSettings] = useState(loadSettings);
  const [seedText, setSeedText] = useState('');
  const enough = most >= playerCount && factions.length >= playerCount;

  const changePlayers = (n: number) => {
    setPlayerCount(n);
    setSliceCount(n + 1);
    setFactionCount(n + 3);
    update({ playerCount: n });
  };

  const changeSettings = (s: DraftSettings) => {
    setSettings(s);
    saveSettings(s);
  };

  const start = () => {
    const finalNames = uniqueNames(names.map((n, i) => n.trim() || t.map.playerName(i + 1)));
    // Todo el sorteo (slices, facciones y orden de los jugadores) sale del seed, en este orden.
    const typed = Number(seedText);
    const seed = Number.isInteger(typed) && typed >= 1 && typed <= MAX_SEED ? typed : randomSeed();
    const rng = seededRng(seed);
    const { slices, nucleus } = generate(mode, tiles, sliceCount, settings, playerCount, rng);
    const pool = sample(
      factions.map((f) => f.id),
      Math.min(factionCount, factions.length),
      rng,
    );
    // Las facciones sorteadas pasan a Partida, así el reglamento ya muestra lo de todas mientras se draftea; al terminar quedan sólo las elegidas.
    update((g) => ({
      draft: { ...newDraft(finalNames, slices, pool, settings, rng, nucleus), seed },
      factions: pool,
      speaker: g.speaker && pool.includes(g.speaker) ? g.speaker : null,
    }));
  };

  const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

  return (
    <div className="view map">
      <section className="card">
        <h2>{t.map.title}</h2>
        {modeChips}
        <p className="muted">{mode === 'nucleus' ? t.map.introNucleus : t.map.intro}</p>

        <label className="draft-player-count">
          <span className="field-label">{t.map.playerCount}</span>
          <select value={playerCount} onChange={(e) => changePlayers(Number(e.target.value))}>
            {range(MIN_PLAYERS, MAX_PLAYERS).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        {playerCount < MAX_PLAYERS && <p className="muted small">{t.map.hyperlaneHint}</p>}

        <h3 className="field-label">{t.map.players}</h3>
        <div className="draft-names">
          {names.map((name, i) => (
            <input
              key={i}
              value={name}
              placeholder={t.map.playerName(i + 1)}
              aria-label={t.map.playerName(i + 1)}
              maxLength={20}
              onChange={(e) => setNames((cur) => cur.map((n, j) => (j === i ? e.target.value : n)))}
            />
          ))}
        </div>

        <div className="draft-options">
          <label>
            <span className="field-label">{t.map.sliceCount}</span>
            <select value={sliceCount} onChange={(e) => setSliceCount(Number(e.target.value))}>
              {range(playerCount, most).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="field-label">{t.map.factionCount}</span>
            <select value={factionCount} onChange={(e) => setFactionCount(Number(e.target.value))}>
              {range(playerCount, factions.length).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="muted small">{t.map.poolHint(tiles.length, most)}</p>

        <details className="draft-settings-box">
          <summary>{t.map.settings}</summary>
          <SettingsForm settings={settings} onChange={changeSettings} tiles={tiles} />
        </details>

        <label className="draft-seed">
          <span className="field-label">{t.map.seed}</span>
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            value={seedText}
            placeholder={t.map.seedRandom}
            onChange={(e) => setSeedText(e.target.value.replace(/\D/g, ''))}
          />
        </label>
        <p className="muted small">{t.map.seedHint}</p>

        {!enough && <p className="share-error">{t.map.notEnough}</p>}
        <button type="button" className="btn big full" disabled={!enough} onClick={start}>
          {t.map.start}
        </button>
      </section>
    </div>
  );
}

function DraftBoard({ draft, game, update, tiles, allTiles, allFactions, onGoToGame, share, drafter, setDrafter }: Props & { draft: DraftState }) {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [selected, setSelected] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [seedCopied, setSeedCopied] = useState(false);
  const copySeed = async (seed: number) => {
    try {
      await navigator.clipboard.writeText(String(seed));
      setSeedCopied(true);
      setTimeout(() => setSeedCopied(false), 1500);
    } catch {
      // Sin portapapeles: el número queda a la vista.
    }
  };
  const [editing, setEditing] = useState(false);
  const [swapFrom, setSwapFrom] = useState<number | null>(null);
  const [draftSettings, setDraftSettings] = useState<DraftSettings | null>(null);
  const [notifyAsked, setNotifyAsked] = useState(false);

  const settings = useMemo(() => withSettings(draft.settings), [draft.settings]);
  const mode = draftMode(draft);
  const nucleus = mode === 'nucleus' ? (draft.nucleus ?? []) : null;
  // Los sistemas del draft, aunque después se apague su expansión.
  const byId = useMemo(() => new Map(allTiles.map((tile) => [tile.id, tile])), [allTiles]);
  const factionsById = useMemo(() => new Map(allFactions.map((f) => [f.id, f])), [allFactions]);
  const cells = useMemo(() => buildMap(draft, byId), [draft, byId]);
  const stats = useMemo(() => draft.slices.map((ids) => sliceStats(ids, byId, settings)), [draft.slices, byId, settings]);
  const who = currentPlayer(draft);
  const current = who === null ? null : draft.players[who];
  const done = who === null;
  const str = done ? mapString(cells) : null;
  const selectedCell = selected ? cells.get(selected) : undefined;
  const started = draft.picks.length > 0;

  // Quién es este dispositivo. Sin partida compartida, por defecto elige por todos.
  const names = draft.players.map((p) => p.name);
  const me = drafter === EVERYONE || (drafter && names.includes(drafter)) ? drafter : share.room ? null : EVERYONE;
  const myTurn = !!current && (me === EVERYONE || me === current.name);
  const canNotify = 'Notification' in window && Notification.permission === 'default' && !notifyAsked;

  const values = stats.map((s) => s.value);
  const spread = valueSpread(stats);
  // Asientos (y lugares en el orden de speaker) 1..N; `mapSeats` dice a qué lugar del mapa va cada asiento.
  const seats = Array.from({ length: draft.players.length }, (_, i) => i + 1);
  const mapSeats = activeSeats(draft.players.length);
  const seatValues = nucleus ? seats.map((n) => seatValue(nucleus, mapSeats[n - 1], byId, settings)) : [];
  const seatSpread = seatValues.length ? Math.max(...seatValues) - Math.min(...seatValues) : 0;
  const balanced = spread <= settings.maxSpread && stats.every((s) => sliceProblems(s, settings, mode).length === 0);
  const seatsBalanced = seatSpread <= settings.maxSpread;

  const pickLabel = (kind: DraftKind, value: number | string) =>
    kind === 'slice'
      ? `${t.map.slice} ${SLICE_LETTERS[value as number]}`
      : kind === 'faction'
        ? (factionsById.get(value as string)?.name ?? String(value))
        : kind === 'seat'
          ? t.map.seat(value as number)
          : `${t.map.pickPosition}: ${t.map.position(value as number)}`;

  // Cada elección se confirma: no se deshace sola y, en una partida compartida, la ven todos.
  const choose = async (kind: DraftKind, value: number | string) => {
    if (!current || !(await confirm(t.map.confirmPick(current.name, pickLabel(kind, value)), t.map.confirmPickOk))) return;
    update((g) => {
      const next = g.draft ? pick(g.draft, kind, value) : null;
      return next ? { draft: next } : {};
    });
  };

  // Tu facción (la de este dispositivo) es la que eligió tu nombre en el draft.
  const myFaction = me && me !== EVERYONE ? (draft.players.find((p) => p.name === me)?.faction ?? null) : null;
  useEffect(() => {
    if (myFaction && game.me !== myFaction && game.factions.includes(myFaction)) update({ me: myFaction });
  }, [myFaction, game.me, game.factions, update]);

  const owner = (kind: DraftKind, value: number | string) => draft.players.find((p) => p[kind] === value);
  const can = (kind: DraftKind, value: number | string) => myTurn && !!current && current[kind] === null && !owner(kind, value);

  const reset = async () => {
    if (await confirm(t.map.resetAsk, t.map.resetOk)) update({ draft: null });
  };

  const regenerate = (s: DraftSettings) => {
    saveSettings(s);
    const count = draft.slices.length;
    const { slices, nucleus: center } = generate(mode, tiles, count, s, draft.players.length);
    update((g) =>
      g.draft && !g.draft.picks.length ? { draft: { ...g.draft, settings: s, slices, ...(center ? { nucleus: center } : {}), seedEdited: true } } : {},
    );
    setSwapFrom(null);
  };

  // Edición a mano: se toca un sistema y después otro del mismo color para intercambiarlos.
  const used = new Set([...draft.slices.flat(), ...(nucleus ?? [])]);
  const unused = tiles.filter((tile) => !used.has(tile.id));
  /** Dónde está un sistema: en qué slice, en el centro de Nucleus o sin usar. */
  const placeOf = (id: number) => {
    const i = draft.slices.findIndex((ids) => ids.includes(id));
    return i >= 0 ? `s${i}` : nucleus?.includes(id) ? 'n' : null;
  };
  // Entre slices (o con los que no se usan) se cambia azul por azul y rojo por rojo, para no romper la forma;
  // dentro de una misma slice o del centro sólo se reacomodan, así que vale cualquiera.
  const sameColor = (a: number, b: number) => {
    const x = byId.get(a);
    const y = byId.get(b);
    if (!x || !y) return false;
    const where = placeOf(a);
    return isRed(x) === isRed(y) || (where !== null && where === placeOf(b));
  };
  const tapTile = (id: number) => {
    if (swapFrom === null || swapFrom === id) return setSwapFrom(swapFrom === id ? null : id);
    if (!sameColor(swapFrom, id)) return setSwapFrom(id);
    const from = swapFrom;
    update((g) =>
      g.draft && !g.draft.picks.length
        ? {
            draft: {
              ...g.draft,
              slices: swapTiles(g.draft.slices, from, id),
              ...(g.draft.nucleus ? { nucleus: swapTiles([g.draft.nucleus], from, id)[0] } : {}),
              seedEdited: true,
            },
          }
        : {},
    );
    setSwapFrom(null);
  };
  const tileClass = (tile: SystemTile) =>
    `tile-btn${isRed(tile) ? ' red' : ''}${swapFrom === tile.id ? ' picked' : ''}${swapFrom !== null && swapFrom !== tile.id && !sameColor(swapFrom, tile.id) ? ' other' : ''}`;

  // Al terminar: la mesa, el orden de los lugares y el speaker pasan a la partida.
  const apply = () =>
    update((g) => {
      if (!g.draft) return {};
      const bySeat = [...g.draft.players].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
      const ids = bySeat.flatMap((p) => (p.faction ? [p.faction] : []));
      return { factions: ids, seats: ids, speaker: ids[0] ?? null, draft: { ...g.draft, applied: true } };
    });

  const copy = async () => {
    if (!str) return;
    try {
      await navigator.clipboard.writeText(str);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sin portapapeles: el texto queda a la vista para copiarlo a mano.
    }
  };

  const askNotify = () => {
    setNotifyAsked(true);
    void Notification.requestPermission();
  };

  // Mini mapas: la slice (o el asiento) con el home abajo, como queda en la mesa.
  const miniCell = (hex: Hex, id: number): MiniCell[] => {
    const tile = byId.get(id);
    return tile ? [{ hex, tile, picked: swapFrom === id, dim: swapFrom !== null && swapFrom !== id && !sameColor(swapFrom, id) }] : [];
  };
  const sliceCells = (ids: number[]): MiniCell[] => {
    const hexes = sliceHexes(1);
    return [{ hex: homeHex(1), kind: 'home' }, ...ids.flatMap((id, j) => (hexes[j] ? miniCell(hexes[j], id) : []))];
  };
  const seatCells = ([mecatol, left, right]: number[]): MiniCell[] => {
    const hexes = sliceHexes(1);
    return [
      { hex: [0, 0], kind: 'mecatol' },
      { hex: homeHex(1), kind: 'home' },
      { hex: hexes[2], kind: 'slot' },
      ...miniCell(hexes[3], mecatol),
      ...miniCell(hexes[4], left),
      ...miniCell([-hexes[4][0], hexes[4][1] + hexes[4][0]], right),
    ];
  };

  const tileLabel = (tile: SystemTile) => (
    <>
      <span className="tile-num">{tile.id}</span>
      {tile.planets.length ? tile.planets.map((p) => `${p.legendary ? '★ ' : ''}${p.name} ${p.resources}/${p.influence}`).join(', ') : t.map.emptySystem}
      {tile.anomaly ? ` (${ANOMALY_LABEL[tile.anomaly]})` : ''}
      {tile.wormhole ? ` ${WORMHOLE_SYMBOL[tile.wormhole]}` : ''}
    </>
  );

  const personal = !!me && me !== EVERYONE;

  return (
    <div className="view map">
      {!me ? (
        <section className="card draft-who">
          <h2>{t.map.who}</h2>
          <p className="muted small">{t.map.whoHint}</p>
          <div className="chips">
            {names.map((name) => (
              <button key={name} type="button" className="chip" onClick={() => setDrafter(name)}>
                {name}
              </button>
            ))}
            <button type="button" className="chip" onClick={() => setDrafter(EVERYONE)}>
              {t.map.everyone}
            </button>
          </div>
        </section>
      ) : (
        <div className="draft-me">
          <span>{personal ? t.map.youAre(me) : t.map.youAreAll}</span>
          <button type="button" className="link-btn" onClick={() => setDrafter(null)}>
            {t.map.change}
          </button>
          {share.room && personal && canNotify && !done && (
            <button type="button" className="link-btn" onClick={askNotify}>
              🔔 {t.map.notify}
            </button>
          )}
        </div>
      )}

      <section className={`card draft-status${personal && myTurn ? ' my-turn' : ''}`}>
        {current ? (
          <>
            <span className="muted">{t.map.round(currentRound(draft), draftRounds(draft))}</span>
            <h2>{personal && myTurn ? t.map.yourTurn : t.map.turn(current.name)}</h2>
            <p className="muted small">{myTurn ? (nucleus ? t.map.turnHintNucleus : t.map.turnHint) : me ? t.map.waiting : t.map.whoFirst}</p>
          </>
        ) : (
          <>
            <h2>{t.map.finished}</h2>
            {draft.applied ? (
              <>
                <p className="muted small">{t.map.applied}</p>
                <button type="button" className="btn" onClick={onGoToGame}>
                  {t.goToGame}
                </button>
              </>
            ) : (
              <button type="button" className="btn big full" onClick={apply}>
                {t.map.apply}
              </button>
            )}
          </>
        )}
        {draft.seed !== undefined && (
          <p className="draft-seed-line small">
            <span className="muted">{t.map.seed}:</span> <strong className="seed-number">{draft.seed}</strong>
            <button type="button" className="btn ghost small-btn" onClick={() => void copySeed(draft.seed!)}>
              {seedCopied ? t.map.seedCopied : t.map.seedCopy}
            </button>
            {draft.seedEdited && <span className="muted"> · {t.map.seedEdited}</span>}
          </p>
        )}
        <div className="share-actions">
          <button type="button" className="btn ghost small-btn" disabled={!started} onClick={() => update((g) => (g.draft ? { draft: undoPick(g.draft) } : {}))}>
            ↶ {t.map.undo}
          </button>
          {!started && (
            <>
              <button type="button" className="btn ghost small-btn" onClick={() => regenerate(settings)}>
                ⟳ {t.map.reroll}
              </button>
              <button
                type="button"
                className="btn ghost small-btn"
                aria-pressed={editing}
                onClick={() => {
                  setEditing((e) => !e);
                  setSwapFrom(null);
                }}
              >
                ✎ {editing ? t.map.editDone : t.map.edit}
              </button>
            </>
          )}
          {share.isCreator && (
            <button type="button" className="btn ghost small-btn danger-text" onClick={() => void reset()}>
              {t.map.reset}
            </button>
          )}
        </div>
      </section>

      {!share.room && (
        <section className="card">
          <p className="muted small">{t.map.shareHint}</p>
          <SharePanel {...share} />
        </section>
      )}

      <section className="card">
        <MapBoard
          cells={cells}
          players={draft.players}
          seatLabels={nucleus !== null}
          factionsById={factionsById}
          selected={editing && !started ? null : selected}
          onSelect={(key) => {
            // Editando: tocar un sistema del mapa (el centro de Nucleus) lo intercambia como en las slices.
            const cell = key ? cells.get(key) : undefined;
            if (editing && !started && cell?.kind === 'system') tapTile(cell.tile.id);
            else setSelected(key);
          }}
          tileClass={editing && !started ? (id) => `${swapFrom === id ? ' picked' : ''}${swapFrom !== null && swapFrom !== id && !sameColor(swapFrom, id) ? ' dim' : ''}` : undefined}
        />
        {selectedCell?.kind === 'system' ? <TileInfo tile={selectedCell.tile} /> : <p className="muted small center-text">{t.map.tapTile}</p>}
        {done && !str && draft.players.length < MAX_PLAYERS && <p className="muted small">{t.map.noMapString}</p>}
        {str && (
          <div className="map-string">
            <span className="field-label">{t.map.mapString}</span>
            <code>{str}</code>
            <button type="button" className="btn ghost small-btn" onClick={() => void copy()}>
              {copied ? `✓ ${t.map.copied}` : t.map.copy}
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <h3 className="field-label first">{t.map.order}</h3>
        <ol className="draft-players">
          {draft.players.map((p, i) => {
            const f = p.faction ? factionsById.get(p.faction) : undefined;
            return (
              <li key={i} className={i === who ? 'current' : ''}>
                <strong>
                  {p.name}
                  {p.name === me ? ` (${t.map.you})` : ''}
                </strong>
                <span className="draft-picks">
                  <span>{p.slice !== null ? `${t.map.slice} ${SLICE_LETTERS[p.slice]}` : '—'}</span>
                  <span style={f ? ({ '--faction': f.color } as CSSProperties) : undefined} className={f ? 'faction-tag' : ''}>
                    {f && <FactionIcon id={f.id} className="tag-icon" />}
                    {f?.shortName ?? '—'}
                  </span>
                  {nucleus && <span>{p.seat ? t.map.seat(p.seat) : '—'}</span>}
                  <span>{p.position !== null ? t.map.position(p.position) : '—'}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card">
        <h3 className="field-label first">{t.map.pickSlice}</h3>
        {values.length > 0 && (
          <p className={`small ${balanced ? 'muted' : 'share-error'}`}>
            {t.map.balance(Math.min(...values), Math.max(...values), spread, settings.maxSpread)}
            {!balanced && !started && ` ${t.map.notBalanced}`}
          </p>
        )}
        {!started && (
          <details
            className="draft-settings-box"
            onToggle={(e) => {
              if ((e.currentTarget as HTMLDetailsElement).open) setDraftSettings(settings);
            }}
          >
            <summary>{t.map.settings}</summary>
            {draftSettings && (
              <>
                <SettingsForm settings={draftSettings} onChange={setDraftSettings} tiles={tiles} />
                <button type="button" className="btn full" onClick={() => regenerate(draftSettings)}>
                  ⟳ {t.map.regenerate}
                </button>
              </>
            )}
          </details>
        )}
        <p className="muted small">{t.map.sliceLegend}</p>
        {editing && !started && <p className="muted small">{t.map.editHint}</p>}
        <table className="slice-summary">
          <thead>
            <tr>
              <th>{t.map.slice}</th>
              <th>{t.map.value}</th>
              <th>{t.map.optimal}</th>
              <th>{t.map.features}</th>
            </tr>
          </thead>
          <tbody>
            {[...stats.keys()]
              .sort((a, b) => stats[b].value - stats[a].value || a - b)
              .map((i) => {
                const s = stats[i];
                const taken = owner('slice', i);
                return (
                  <tr key={i} className={taken ? 'taken' : ''}>
                    <td>
                      <strong>{SLICE_LETTERS[i]}</strong>
                      {taken && <span className="muted small"> · {taken.name}</span>}
                    </td>
                    <td className="slice-value">{s.value}</td>
                    <td>
                      <OptimalBadges r={s.optR} i={s.optI} flex={s.flex} />
                    </td>
                    <td>
                      <SliceFeatures techs={s.techs} wormholes={s.wormholes} legendary={s.legendary} anomalies={s.anomalies} stations={s.stations} />
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        <div className="slice-list">
          {draft.slices.map((ids, i) => {
            const s = stats[i];
            const taken = owner('slice', i);
            const problems = sliceProblems(s, settings, mode);
            const body = (
              <>
                <span className="slice-head">
                  <strong>
                    {t.map.slice} {SLICE_LETTERS[i]}
                  </strong>
                  {taken && <span className="slice-owner">{taken.name}</span>}
                  <span className="slice-value">
                    {t.map.value} {s.value}
                  </span>
                </span>
                <span className="slice-sub">
                  <OptimalBadges r={s.optR} i={s.optI} flex={s.flex} />
                  <span className="muted small">
                    {t.map.total} {s.resources}/{s.influence}
                  </span>
                </span>
                <SliceMini label={`${t.map.slice} ${SLICE_LETTERS[i]}`} cells={sliceCells(ids)} onTile={editing && !started ? tapTile : undefined} />
                <SliceFeatures techs={s.techs} wormholes={s.wormholes} legendary={s.legendary} anomalies={s.anomalies} stations={s.stations} />
                <LegendaryNotes names={s.legendaryNames} scar={s.anomalies.includes('entropic-scar')} />
                {problems.length > 0 && <span className="slice-problems">{problems.map((p) => t.map.problem[p]).join(' · ')}</span>}
              </>
            );
            if (editing && !started) {
              return (
                <div key={i} className="slice-card editing">
                  {body}
                </div>
              );
            }
            return (
              <button key={i} type="button" className={`slice-card${taken ? ' taken' : ''}`} disabled={!can('slice', i)} onClick={() => void choose('slice', i)}>
                {body}
              </button>
            );
          })}
        </div>
        {editing && !started && (
          <>
            <h3 className="field-label">{t.map.unused}</h3>
            <div className="slice-tiles unused-tiles">
              {unused.map((tile) => (
                <button key={tile.id} type="button" className={tileClass(tile)} onClick={() => tapTile(tile.id)}>
                  {tileLabel(tile)}
                </button>
              ))}
              {!unused.length && <span className="muted small">—</span>}
            </div>
          </>
        )}
      </section>

      {nucleus && (
        <section className="card">
          <h3 className="field-label first">{t.map.pickSeat}</h3>
          <p className={`small ${seatsBalanced ? 'muted' : 'share-error'}`}>
            {t.map.balance(Math.min(...seatValues), Math.max(...seatValues), seatSpread, settings.maxSpread)}
          </p>
          <p className="muted small">{t.map.seatHint}</p>
          <div className="slice-list">
            {seats.map((n, i) => {
              const taken = owner('seat', n);
              const spots = seatNucleus(mapSeats[n - 1]);
              const ids = [nucleus[spots.mecatol], nucleus[spots.left], nucleus[spots.right]];
              const s = sliceStats(ids, byId, settings);
              const body = (
                <>
                  <span className="slice-head">
                    <strong>{t.map.seat(n)}</strong>
                    {taken && <span className="slice-owner">{taken.name}</span>}
                    <span className="slice-value">
                      {t.map.value} {seatValues[i]}
                    </span>
                  </span>
                  <SliceMini label={t.map.seat(n)} cells={seatCells(ids)} onTile={editing && !started ? tapTile : undefined} />
                  <SliceFeatures techs={s.techs} wormholes={s.wormholes} legendary={s.legendary} anomalies={s.anomalies} stations={s.stations} />
                  <LegendaryNotes names={s.legendaryNames} scar={s.anomalies.includes('entropic-scar')} />
                </>
              );
              if (editing && !started) {
                return (
                  <div key={n} className="slice-card editing">
                    {body}
                  </div>
                );
              }
              return (
                <button key={n} type="button" className={`slice-card${taken ? ' taken' : ''}`} disabled={!can('seat', n)} onClick={() => void choose('seat', n)}>
                  {body}
                </button>
              );
            })}
          </div>
        </section>
      )}

      <section className="card">
        <h3 className="field-label first">{t.map.pickFaction}</h3>
        <div className="chips">
          {draft.factions.map((id) => {
            const f = factionsById.get(id);
            const taken = owner('faction', id);
            return (
              <button
                key={id}
                type="button"
                className={`chip${taken ? ' active' : ''}`}
                style={f ? ({ '--faction': f.color } as CSSProperties) : undefined}
                disabled={!can('faction', id)}
                title={f?.name}
                onClick={() => void choose('faction', id)}
              >
                <FactionIcon id={id} />
                {f?.shortName ?? id}
                {taken ? ` · ${taken.name}` : ''}
              </button>
            );
          })}
        </div>
      </section>

      <section className="card">
        <h3 className="field-label first">{t.map.pickPosition}</h3>
        <div className="chips">
          {seats.map((n) => {
            const taken = owner('position', n);
            return (
              <button key={n} type="button" className={`chip${taken ? ' active' : ''}`} disabled={!can('position', n)} onClick={() => void choose('position', n)}>
                {t.map.position(n)}
                {taken ? ` · ${taken.name}` : ''}
              </button>
            );
          })}
        </div>
        <p className="muted small">{nucleus ? t.map.positionHintNucleus : t.map.positionHint}</p>
      </section>

      <PlayerNames
        names={names}
        mine={personal ? names.indexOf(me) : -1}
        all={share.isCreator}
        onSave={(changes) =>
          update((g) => {
            const next = g.draft ? renamePlayers(g.draft, g.draft.players.map((p, i) => changes[i] ?? p.name)) : null;
            return next ? { draft: next } : {};
          })
        }
      />
    </div>
  );
}
