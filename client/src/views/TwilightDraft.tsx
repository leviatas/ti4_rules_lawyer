import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { useConfirm } from '../components/ConfirmDialog';
import { MapBoard, TileInfo, WORMHOLE_SYMBOL, ANOMALY_LABEL } from '../components/MapBoard';
import { SharePanel, type ShareProps } from '../components/turn/SharePanel';
import { FactionIcon, TechIcon } from '../components/TechIcon';
import { MAX_PLAYERS, MAX_SEED, MIN_PLAYERS, isRed, mapString, randomSeed, renamePlayers } from '../draft';
import { PlayerNames } from '../components/PlayerNames';
import type { GameState, Update } from '../game';
import { useI18n } from '../i18n';
import {
  KEEP,
  KEEP_TOTAL,
  TF_CATS,
  canKeep,
  itemKey,
  newTfDraft,
  tfBuildMap,
  tfClash,
  tfHand,
  tfMapStatus,
  tfMaxPlayers,
  tfPick,
  tfPlace,
  tfPools,
  tfSpeakerOrder,
  tfStatus,
  tfUndo,
  type TfDraftState,
  type TfItem,
} from '../tfDraft';
import type { Faction, SystemTile, TfUnit, TfUnitType, TwilightContent } from '../types';

const EVERYONE = '*';

export const UNIT_NAME: Record<TfUnitType, string> = {
  infantry: 'Infantry',
  mech: 'Mech',
  fighter: 'Fighter',
  destroyer: 'Destroyer',
  cruiser: 'Cruiser',
  carrier: 'Carrier',
  dreadnought: 'Dreadnought',
  warsun: 'War Sun',
  pds: 'PDS',
  spacedock: 'Space Dock',
  flagship: 'Flagship',
};

/** Si al dispositivo le toca algo en el draft de Twilight's Fall: elegir de su bolsa o poner un sistema. */
export function isMyTfTurn(d: TfDraftState | null, drafter: string | null): boolean {
  if (!d || !drafter || drafter === EVERYONE) return false;
  const me = d.players.findIndex((p) => p.name === drafter);
  if (me < 0) return false;
  const s = tfStatus(d);
  if (!s.done) return s.pending[me] > 0;
  return tfMapStatus(d, s.kept).turn === me;
}

interface Lookup {
  content: TwilightContent;
  factionsById: Map<string, Faction>;
  byId: Map<number, SystemTile>;
}

function unitStats(u: TfUnit, t: ReturnType<typeof useI18n>['t']): string {
  const s = u.stats;
  const out: string[] = [];
  if (s.cost !== undefined) out.push(`${t.tf.stats.cost} ${s.cost === 0.5 ? '1 (x2)' : s.cost}`);
  if (s.combat !== undefined) out.push(`${t.tf.stats.combat} ${s.combat}${s.dice && s.dice > 1 ? ` (x${s.dice})` : ''}`);
  if (s.move !== undefined) out.push(`${t.tf.stats.move} ${s.move}`);
  if (s.capacity !== undefined) out.push(`${t.tf.stats.capacity} ${s.capacity}`);
  if (s.sustain) out.push('Sustain Damage');
  if (s.afb) out.push(`Anti-Fighter Barrage ${s.afb[0]} (x${s.afb[1]})`);
  if (s.bombard) out.push(`Bombardment ${s.bombard[0]}${s.bombard[1] > 1 ? ` (x${s.bombard[1]})` : ''}`);
  if (s.spaceCannon) out.push(`Space Cannon ${s.spaceCannon[0]}${s.spaceCannon[1] > 1 ? ` (x${s.spaceCannon[1]})` : ''}`);
  if (s.production !== undefined) out.push(`${t.tf.stats.production} ${s.production}`);
  if (s.shield) out.push('Planetary Shield');
  return out.join(' · ');
}

function tileText(tile: SystemTile | undefined, empty: string): string {
  if (!tile) return '?';
  const planets = tile.planets.length ? tile.planets.map((p) => `${p.legendary ? '★ ' : ''}${p.name} ${p.resources}/${p.influence}`).join(', ') : empty;
  return `${planets}${tile.anomaly ? ` (${ANOMALY_LABEL[tile.anomaly]})` : ''}${tile.wormhole ? ` ${WORMHOLE_SYMBOL[tile.wormhole]}` : ''}`;
}

/** Nombre corto de una cosa del draft (para confirmar y para las listas). */
function itemName(item: TfItem, l: Lookup, t: ReturnType<typeof useI18n>['t']): string {
  const c = l.content;
  switch (item.cat) {
    case 'ability':
      return c.abilities.find((a) => a.id === item.id)?.name ?? item.id;
    case 'genome':
      return c.genomes.find((g) => g.id === item.id)?.name ?? item.id;
    case 'unit':
      return c.units.find((u) => u.id === item.id)?.name ?? item.id;
    case 'king':
      return c.kings.find((k) => k.id === item.id)?.shortName ?? item.id;
    case 'home':
    case 'fleet':
      return `${t.tf.cat[item.cat]}: ${l.factionsById.get(item.id)?.shortName ?? item.id}`;
    case 'blue':
    case 'red':
      return `#${item.id} ${tileText(l.byId.get(Number(item.id)), t.map.emptySystem)}`;
    case 'order':
      return t.tf.orderItem(Number(item.id));
  }
}

function UnitBlock({ unit }: { unit: TfUnit }) {
  const { t } = useI18n();
  return (
    <span className="tf-unit">
      <strong>
        {unit.name} <span className="muted">· {UNIT_NAME[unit.type]}</span>
      </strong>
      <span className="tf-stats">{unitStats(unit, t)}</span>
      {unit.text && <span>{unit.text}</span>}
    </span>
  );
}

/** Una cosa del draft con todo lo que dice. */
function ItemBody({ item, l }: { item: TfItem; l: Lookup }) {
  const { t } = useI18n();
  const c = l.content;
  const faction = (id: string | null | undefined) => {
    const f = id ? l.factionsById.get(id) : undefined;
    return f ? (
      <span className="tf-faction" style={{ '--faction': f.color } as CSSProperties} title={f.name}>
        <FactionIcon id={f.id} className="tag-icon" />
        {f.shortName}
      </span>
    ) : null;
  };
  const head = (name: ReactNode, extra?: ReactNode) => (
    <span className="tf-item-head">
      <strong>{name}</strong>
      {extra}
    </span>
  );
  switch (item.cat) {
    case 'ability': {
      const a = c.abilities.find((x) => x.id === item.id);
      if (!a) return <>{item.id}</>;
      return (
        <>
          {head(
            <>
              <TechIcon color={a.color} size={16} /> {a.name}
            </>,
            faction(a.faction),
          )}
          <span className="tf-text">{a.text}</span>
        </>
      );
    }
    case 'genome': {
      const g = c.genomes.find((x) => x.id === item.id);
      if (!g) return <>{item.id}</>;
      return (
        <>
          {head(
            <>
              {g.name}
              {g.title && <span className="muted"> · {g.title}</span>}
            </>,
            faction(g.faction),
          )}
          <span className="tf-text">{g.text}</span>
        </>
      );
    }
    case 'unit': {
      const u = c.units.find((x) => x.id === item.id);
      if (!u) return <>{item.id}</>;
      return (
        <>
          {faction(u.faction) && <span className="tf-item-head">{faction(u.faction)}</span>}
          <UnitBlock unit={u} />
        </>
      );
    }
    case 'king': {
      const k = c.kings.find((x) => x.id === item.id);
      if (!k) return <>{item.id}</>;
      return (
        <>
          {head(k.name, <span className="muted small">{t.tf.commodities(k.commodities)}</span>)}
          <UnitBlock unit={k.flagship} />
          <UnitBlock unit={k.mech} />
        </>
      );
    }
    case 'home': {
      const h = c.homes.find((x) => x.faction === item.id);
      return (
        <>
          {head(t.tf.cat.home, faction(item.id))}
          <span className="tf-text">{h?.planets.map((p) => `${p.name} ${p.resources}/${p.influence}`).join(', ')}</span>
        </>
      );
    }
    case 'fleet': {
      const h = c.homes.find((x) => x.faction === item.id);
      return (
        <>
          {head(t.tf.cat.fleet, faction(item.id))}
          <span className="tf-text">{h?.fleet.map(([u, n]) => `${n} ${UNIT_NAME[u]}`).join(', ')}</span>
        </>
      );
    }
    case 'blue':
    case 'red': {
      const tile = l.byId.get(Number(item.id));
      return (
        <>
          {head(`#${item.id}`)}
          <span className="tf-text">{tileText(tile, t.map.emptySystem)}</span>
        </>
      );
    }
    case 'order':
      return (
        <>
          {head(t.tf.orderItem(Number(item.id)))}
          <span className="tf-text muted">{t.tf.orderHint}</span>
        </>
      );
  }
}

/** Configuración del draft de Twilight's Fall: jugadores y seed. */
export function TwilightSetup({
  update,
  tiles,
  factions,
  content,
  defaultPlayers,
  modeChips,
}: {
  update: Update;
  tiles: SystemTile[];
  factions: Faction[];
  content: TwilightContent | null;
  defaultPlayers: number;
  modeChips: ReactNode;
}) {
  const { t } = useI18n();
  const pools = useMemo(() => (content ? tfPools(content, factions.map((f) => f.id), tiles) : null), [content, factions, tiles]);
  const most = pools ? tfMaxPlayers(pools) : 0;
  const [wanted, setWanted] = useState(() => Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, defaultPlayers)));
  const playerCount = Math.max(MIN_PLAYERS, Math.min(wanted, most || MAX_PLAYERS));
  const [allNames, setNames] = useState<string[]>(() => Array.from({ length: MAX_PLAYERS }, () => ''));
  const names = allNames.slice(0, playerCount);
  const [seedText, setSeedText] = useState('');
  const enough = !!pools && most >= MIN_PLAYERS;

  const start = () => {
    if (!pools) return;
    const seen = new Map<string, number>();
    const finalNames = names.map((n, i) => {
      const name = n.trim() || t.map.playerName(i + 1);
      const k = (seen.get(name) ?? 0) + 1;
      seen.set(name, k);
      return k > 1 ? `${name} ${k}` : name;
    });
    const typed = Number(seedText);
    const seed = Number.isInteger(typed) && typed >= 1 && typed <= MAX_SEED ? typed : randomSeed();
    update({ twilight: newTfDraft(finalNames, pools, seed), playerCount });
  };

  return (
    <div className="view map">
      <section className="card">
        <h2>{t.map.title}</h2>
        {modeChips}
        <p className="muted">{t.tf.intro}</p>
        <p className="muted small">{t.tf.keepHint}</p>
        {!content && <p className="muted small">{t.tf.needContent}</p>}

        <label className="draft-player-count">
          <span className="field-label">{t.map.playerCount}</span>
          <select
            value={playerCount}
            onChange={(e) => {
              setWanted(Number(e.target.value));
              update({ playerCount: Number(e.target.value) });
            }}
          >
            {Array.from({ length: Math.max(0, Math.min(MAX_PLAYERS, most || MAX_PLAYERS) - MIN_PLAYERS + 1) }, (_, i) => MIN_PLAYERS + i).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        {pools && <p className="muted small">{t.tf.maxPlayers(most)}</p>}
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

        {pools && !enough && <p className="share-error">{t.map.notEnough}</p>}
        <button type="button" className="btn big full" disabled={!enough} onClick={start}>
          {t.map.start}
        </button>
      </section>
    </div>
  );
}

interface BoardProps {
  draft: TfDraftState;
  game: GameState;
  update: Update;
  allTiles: SystemTile[];
  allFactions: Faction[];
  content: TwilightContent | null;
  onGoToGame: () => void;
  share: ShareProps;
  drafter: string | null;
  setDrafter: (name: string | null) => void;
}

export function TwilightBoard({ draft, game, update, allTiles, allFactions, content, onGoToGame, share, drafter, setDrafter }: BoardProps) {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [actingAs, setActingAs] = useState<number | null>(null);
  const [tilePick, setTilePick] = useState<number | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const byId = useMemo(() => new Map(allTiles.map((tile) => [tile.id, tile])), [allTiles]);
  const factionsById = useMemo(() => new Map(allFactions.map((f) => [f.id, f])), [allFactions]);
  const status = useMemo(() => tfStatus(draft), [draft]);
  const mapStatus = useMemo(() => tfMapStatus(draft, status.kept), [draft, status.kept]);
  const cells = useMemo(() => tfBuildMap(draft, status.kept, byId), [draft, status.kept, byId]);
  const hands = status.kept.map(tfHand);
  const order = tfSpeakerOrder(status.kept);
  const mapPlayers = draft.players.map((p, i) => ({ name: p.name, faction: hands[i].home, position: hands[i].order }));

  const names = draft.players.map((p) => p.name);
  const me = drafter === EVERYONE || (drafter && names.includes(drafter)) ? drafter : share.room ? null : EVERYONE;
  const personal = !!me && me !== EVERYONE;
  const myIndex = personal ? names.indexOf(me) : -1;
  // Por quién se elige: el jugador de este dispositivo o, si elige por todos, el que se toque (por defecto el primero al que le falta).
  const firstPending = status.pending.findIndex((x) => x > 0);
  const actor = personal ? myIndex : actingAs !== null && actingAs < names.length ? actingAs : Math.max(0, firstPending);
  const drafting = !status.done;
  const mapTurn = mapStatus.turn;
  const mapDone = status.done && mapStatus.done;
  const placer = mapTurn !== null && (me === EVERYONE || mapTurn === myIndex) ? mapTurn : null;

  // Tu facción (la del home system que te quedaste) pasa a ser la de este dispositivo.
  const myHome = myIndex >= 0 ? hands[myIndex].home : null;
  useEffect(() => {
    if (myHome && game.me !== myHome && game.factions.includes(myHome)) update({ me: myHome });
  }, [myHome, game.me, game.factions, update]);

  if (!content) return <p className="muted center-text">{t.tf.needContent}</p>;
  const l: Lookup = { content, factionsById, byId };

  const choose = async (item: TfItem) => {
    const who = actor;
    if (!(await confirm(t.tf.confirmPick(names[who], itemName(item, l, t)), t.tf.confirmOk))) return;
    update((g) => {
      const next = g.twilight ? tfPick(g.twilight, who, item) : null;
      return next ? { twilight: next } : {};
    });
  };

  const place = (hex: string) => {
    if (placer === null || tilePick === null) return;
    const who = placer;
    const tile = tilePick;
    update((g) => {
      if (!g.twilight) return {};
      const next = tfPlace(g.twilight, tfStatus(g.twilight).kept, who, tile, hex);
      return next ? { twilight: next } : {};
    });
    setTilePick(null);
    setSelected(null);
  };

  const undo = () =>
    update((g) => {
      if (!g.twilight) return {};
      return { twilight: tfUndo(g.twilight, personal ? myIndex : undefined) };
    });

  const reset = async () => {
    if (await confirm(t.map.resetAsk, t.map.resetOk)) update({ twilight: null });
  };

  // Al terminar: los home systems como facciones de la mesa, en el orden de speaker.
  const apply = () =>
    update((g) => {
      if (!g.twilight) return {};
      const s = tfStatus(g.twilight);
      const ids = tfSpeakerOrder(s.kept).flatMap((p) => tfHand(s.kept[p]).home ?? []);
      return { factions: ids, seats: ids, speaker: ids[0] ?? null, twilight: { ...g.twilight, applied: true } };
    });

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      // Sin portapapeles: el texto queda a la vista.
    }
  };

  const str = mapDone ? mapString(cells) : null;
  const waiting = names.filter((_, i) => status.pending[i] > 0);
  const bag = status.contents[status.holding[actor]] ?? [];
  const canPick = drafting && status.pending[actor] > 0 && (me === EVERYONE || actor === myIndex);
  const selectedCell = selected ? cells.get(selected) : undefined;
  const pickedTile = tilePick !== null ? byId.get(tilePick) : undefined;
  const clash = pickedTile && selected && selectedCell?.kind === 'empty' && selectedCell.available ? tfClash(cells, selected, pickedTile) : false;
  const started = draft.picks.length > 0;

  const grouped = (items: TfItem[]) => TF_CATS.map((cat) => ({ cat, items: items.filter((i) => i.cat === cat) })).filter((g) => g.items.length);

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
        </div>
      )}

      <section className={`card draft-status${isMyTfTurn(draft, drafter) ? ' my-turn' : ''}`}>
        <span className="muted">Twilight&apos;s Fall</span>
        {drafting ? (
          <>
            <h2>{t.tf.round(status.round + 1)}</h2>
            <p className="muted small">
              {personal ? (status.pending[myIndex] > 0 ? t.tf.pickN(status.pending[myIndex]) : t.tf.doneRound) : null}{' '}
              {waiting.length > 0 && t.tf.waitingFor(waiting.join(', '))}
            </p>
          </>
        ) : !mapDone ? (
          <>
            <h2>{mapTurn !== null && mapTurn === myIndex ? t.tf.yourPlace : t.tf.placeTurn(names[mapTurn ?? 0])}</h2>
            <p className="muted small">{placer !== null ? t.tf.placeHint : t.map.waiting}</p>
          </>
        ) : (
          <>
            <h2>{t.tf.mapDone}</h2>
            {draft.applied ? (
              <>
                <p className="muted small">{t.tf.applied}</p>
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
        <p className="draft-seed-line small">
          <span className="muted">{t.map.seed}:</span> <strong className="seed-number">{draft.seed}</strong>
          <button type="button" className="btn ghost small-btn" onClick={() => void copyText('seed', String(draft.seed))}>
            {copied === 'seed' ? t.map.seedCopied : t.map.seedCopy}
          </button>
        </p>
        <div className="share-actions">
          <button type="button" className="btn ghost small-btn" disabled={!started} onClick={undo}>
            ↶ {t.map.undo}
          </button>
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

      {drafting && (
        <section className="card">
          {me === EVERYONE && (
            <div className="chips tf-acting" role="radiogroup" aria-label={t.tf.actingAs}>
              {names.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  role="radio"
                  aria-checked={actor === i}
                  className={`chip${actor === i ? ' active' : ''}`}
                  onClick={() => setActingAs(i)}
                >
                  {name}
                  {status.pending[i] > 0 ? ` · ${status.pending[i]}` : ' ✓'}
                </button>
              ))}
            </div>
          )}
          <h3 className="field-label first">{personal ? t.tf.bag : t.tf.bagOf(names[actor])}</h3>
          <p className="muted small">{status.pending[actor] > 0 ? t.tf.pickFor(names[actor], status.pending[actor]) : t.tf.doneRound}</p>
          {grouped(bag).map(({ cat, items }) => (
            <div key={cat} className="tf-group">
              <h4 className="field-label">{t.tf.cat[cat]}</h4>
              <div className="tf-items">
                {items.map((item) => {
                  const full = !canKeep(status.kept[actor], item);
                  return (
                    <button
                      key={itemKey(item)}
                      type="button"
                      className={`tf-item cat-${cat}${full ? ' full' : ''}`}
                      disabled={!canPick || full}
                      title={full ? t.tf.full : undefined}
                      onClick={() => void choose(item)}
                    >
                      <ItemBody item={item} l={l} />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      )}

      {status.done && (
        <section className="card">
          <h3 className="field-label first">{t.tf.mapTitle}</h3>
          <p className="muted small">{t.tf.mapHint}</p>
          <MapBoard
            cells={cells}
            players={mapPlayers}
            factionsById={factionsById}
            selected={selected}
            onSelect={(key) => {
              const cell = key ? cells.get(key) : undefined;
              if (cell?.kind === 'empty' && placer !== null && tilePick !== null && key) {
                if (selected === key) return place(key);
                return setSelected(key);
              }
              setSelected(key);
            }}
          />
          {selectedCell?.kind === 'system' && <TileInfo tile={selectedCell.tile} />}
          {placer !== null && !mapDone && (
            <>
              <h4 className="field-label">{personal ? t.tf.yourTiles : t.tf.tilesOf(names[placer])}</h4>
              <div className="slice-tiles">
                {mapStatus.left[placer].map((id) => {
                  const tile = byId.get(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`tile-btn${tile && isRed(tile) ? ' red' : ''}${tilePick === id ? ' picked' : ''}`}
                      onClick={() => setTilePick(tilePick === id ? null : id)}
                    >
                      <span className="tile-num">{id}</span>
                      {tileText(tile, t.map.emptySystem)}
                    </button>
                  );
                })}
              </div>
              {pickedTile && selectedCell?.kind === 'empty' && selectedCell.available && selected && (
                <div className="tf-place">
                  {clash && <p className="share-error small">{t.tf.clash}</p>}
                  <button type="button" className="btn full" onClick={() => place(selected)}>
                    {t.tf.placeOk(pickedTile.id)}
                  </button>
                </div>
              )}
            </>
          )}
          {mapDone && !str && draft.players.length < MAX_PLAYERS && <p className="muted small">{t.map.noMapString}</p>}
          {str && (
            <div className="map-string">
              <span className="field-label">{t.map.mapString}</span>
              <code>{str}</code>
              <button type="button" className="btn ghost small-btn" onClick={() => void copyText('map', str)}>
                {copied === 'map' ? `✓ ${t.map.copied}` : t.map.copy}
              </button>
            </div>
          )}
        </section>
      )}

      <section className="card">
        <h3 className="field-label first">{t.tf.kept}</h3>
        <div className="tf-kept">
          {order.map((p) => {
            const hand = hands[p];
            const f = hand.home ? factionsById.get(hand.home) : undefined;
            const kept = status.kept[p];
            return (
              <details key={p} className="tf-player" open={p === myIndex}>
                <summary>
                  <strong>
                    {names[p]}
                    {p === myIndex ? ` (${t.map.you})` : ''}
                  </strong>
                  {f && (
                    <span className="faction-tag" style={{ '--faction': f.color } as CSSProperties}>
                      <FactionIcon id={f.id} className="tag-icon" />
                      {f.shortName}
                    </span>
                  )}
                  {hand.order !== null && <span className="muted small">{t.map.position(hand.order)}</span>}
                  <span className="muted small">{t.tf.keptCount(kept.length, KEEP_TOTAL)}</span>
                </summary>
                {grouped(kept).map(({ cat, items }) => (
                  <div key={cat} className="tf-group">
                    <h4 className="field-label">
                      {t.tf.cat[cat]} <span className="muted">{`${items.length}/${KEEP[cat]}`}</span>
                    </h4>
                    <div className="tf-items">
                      {items.map((item) => (
                        <div key={itemKey(item)} className={`tf-item cat-${cat}`}>
                          <ItemBody item={item} l={l} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </details>
            );
          })}
        </div>
      </section>

      <PlayerNames
        names={names}
        mine={myIndex}
        all={share.isCreator}
        onSave={(changes) =>
          update((g) => {
            const next = g.twilight ? renamePlayers(g.twilight, g.twilight.players.map((p, i) => changes[i] ?? p.name)) : null;
            return next ? { twilight: next } : {};
          })
        }
      />
    </div>
  );
}
