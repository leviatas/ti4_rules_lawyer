import { useMemo, useState, type CSSProperties } from 'react';
import { useConfirm } from '../components/ConfirmDialog';
import { ANOMALY_LABEL, MapBoard, TileInfo, WORMHOLE_SYMBOL } from '../components/MapBoard';
import { TECH_COLOR_HEX } from '../content';
import {
  DRAFT_PLAYERS,
  DRAFT_ROUNDS,
  SLICE_LETTERS,
  buildMap,
  currentPlayer,
  currentRound,
  generateSlices,
  mapString,
  maxSlices,
  newDraft,
  pick,
  sliceStats,
  undoPick,
  type DraftKind,
  type DraftState,
} from '../draft';
import type { GameState, Update } from '../game';
import { useI18n } from '../i18n';
import type { Faction, SystemTile } from '../types';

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
  onGoToGame: () => void;
}

function sample<T>(list: T[], n: number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

export function MapView({ game, update, tiles, allTiles, factions, allFactions, onGoToGame }: Props) {
  const { draft } = game;
  if (!draft) return <DraftSetup update={update} tiles={tiles} factions={factions} />;
  return <DraftBoard draft={draft} update={update} tiles={tiles} allTiles={allTiles} allFactions={allFactions} onGoToGame={onGoToGame} />;
}

/** Configuración: nombres de los jugadores y tamaño de los pools. */
function DraftSetup({ update, tiles, factions }: Pick<Props, 'update' | 'tiles' | 'factions'>) {
  const { t } = useI18n();
  const [names, setNames] = useState<string[]>(() => Array.from({ length: DRAFT_PLAYERS }, () => ''));
  const most = maxSlices(tiles);
  const [sliceCount, setSliceCount] = useState(Math.min(most, DRAFT_PLAYERS + 1));
  const [factionCount, setFactionCount] = useState(Math.min(factions.length, DRAFT_PLAYERS + 3));
  const enough = most >= DRAFT_PLAYERS && factions.length >= DRAFT_PLAYERS;

  const start = () => {
    const finalNames = names.map((n, i) => n.trim() || t.map.playerName(i + 1));
    const slices = generateSlices(tiles, Math.min(sliceCount, most));
    const pool = sample(
      factions.map((f) => f.id),
      Math.min(factionCount, factions.length),
    );
    update({ draft: newDraft(finalNames, slices, pool) });
  };

  const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

  return (
    <div className="view map">
      <section className="card">
        <h2>{t.map.title}</h2>
        <p className="muted">{t.map.intro}</p>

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
              {range(DRAFT_PLAYERS, most).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="field-label">{t.map.factionCount}</span>
            <select value={factionCount} onChange={(e) => setFactionCount(Number(e.target.value))}>
              {range(DRAFT_PLAYERS, factions.length).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="muted small">{t.map.poolHint(tiles.length, most)}</p>

        {!enough && <p className="share-error">{t.map.notEnough}</p>}
        <button type="button" className="btn big full" disabled={!enough} onClick={start}>
          {t.map.start}
        </button>
      </section>
    </div>
  );
}

function DraftBoard({
  draft,
  update,
  tiles,
  allTiles,
  allFactions,
  onGoToGame,
}: { draft: DraftState } & Pick<Props, 'update' | 'tiles' | 'allTiles' | 'allFactions' | 'onGoToGame'>) {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [selected, setSelected] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Los sistemas del draft, aunque después se apague su expansión.
  const byId = useMemo(() => new Map(allTiles.map((tile) => [tile.id, tile])), [allTiles]);
  const factionsById = useMemo(() => new Map(allFactions.map((f) => [f.id, f])), [allFactions]);
  const cells = useMemo(() => buildMap(draft, byId), [draft, byId]);
  const who = currentPlayer(draft);
  const current = who === null ? null : draft.players[who];
  const done = who === null;
  const str = done ? mapString(cells) : null;
  const selectedCell = selected ? cells.get(selected) : undefined;

  const choose = (kind: DraftKind, value: number | string) =>
    update((g) => {
      const next = g.draft ? pick(g.draft, kind, value) : null;
      return next ? { draft: next } : {};
    });

  const owner = (kind: DraftKind, value: number | string) => draft.players.find((p) => p[kind] === value);
  const can = (kind: DraftKind, value: number | string) => !!current && current[kind] === null && !owner(kind, value);

  const reset = async () => {
    if (await confirm(t.map.resetAsk, t.map.resetOk)) update({ draft: null });
  };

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

  return (
    <div className="view map">
      <section className="card draft-status">
        {current ? (
          <>
            <span className="muted">{t.map.round(currentRound(draft), DRAFT_ROUNDS)}</span>
            <h2>{t.map.turn(current.name)}</h2>
            <p className="muted small">{t.map.turnHint}</p>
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
        <div className="share-actions">
          <button type="button" className="btn ghost small-btn" disabled={!draft.picks.length} onClick={() => update((g) => (g.draft ? { draft: undoPick(g.draft) } : {}))}>
            ↶ {t.map.undo}
          </button>
          {!draft.picks.length && (
            <button
              type="button"
              className="btn ghost small-btn"
              onClick={() => update((g) => (g.draft ? { draft: { ...g.draft, slices: generateSlices(tiles, g.draft.slices.length) } } : {}))}
            >
              ⟳ {t.map.reroll}
            </button>
          )}
          <button type="button" className="btn ghost small-btn danger-text" onClick={() => void reset()}>
            {t.map.reset}
          </button>
        </div>
      </section>

      <section className="card">
        <MapBoard cells={cells} draft={draft} factionsById={factionsById} selected={selected} onSelect={setSelected} />
        {selectedCell?.kind === 'system' ? <TileInfo tile={selectedCell.tile} /> : <p className="muted small center-text">{t.map.tapTile}</p>}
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
                <strong>{p.name}</strong>
                <span className="draft-picks">
                  <span>{p.slice !== null ? `${t.map.slice} ${SLICE_LETTERS[p.slice]}` : '—'}</span>
                  <span style={f ? ({ '--faction': f.color } as CSSProperties) : undefined} className={f ? 'faction-tag' : ''}>
                    {f?.shortName ?? '—'}
                  </span>
                  <span>{p.position !== null ? t.map.position(p.position) : '—'}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card">
        <h3 className="field-label first">{t.map.pickSlice}</h3>
        <div className="slice-list">
          {draft.slices.map((ids, i) => {
            const s = sliceStats(ids, byId);
            const taken = owner('slice', i);
            return (
              <button key={i} type="button" className={`slice-card${taken ? ' taken' : ''}`} disabled={!can('slice', i)} onClick={() => choose('slice', i)}>
                <span className="slice-head">
                  <strong>
                    {t.map.slice} {SLICE_LETTERS[i]}
                  </strong>
                  {taken && <span className="muted small">{taken.name}</span>}
                </span>
                <span className="slice-stats">
                  {t.map.optimal} {s.optResources}/{s.optInfluence} · {t.map.total} {s.resources}/{s.influence}
                  {s.techs.map((c, j) => (
                    <span key={j} className="tech-dot" style={{ background: TECH_COLOR_HEX[c] }} />
                  ))}
                  {s.wormholes.map((w) => ` ${WORMHOLE_SYMBOL[w]}`).join('')}
                  {s.legendary ? ' ★' : ''}
                </span>
                <span className="slice-tiles">
                  {ids.map((id) => {
                    const tile = byId.get(id);
                    if (!tile) return null;
                    return (
                      <span key={id} className={tile.anomaly || !tile.planets.length ? 'red' : ''}>
                        {tile.planets.length ? tile.planets.map((p) => `${p.name} ${p.resources}/${p.influence}`).join(', ') : t.map.emptySystem}
                        {tile.anomaly ? ` (${ANOMALY_LABEL[tile.anomaly]})` : ''}
                        {tile.wormhole ? ` ${WORMHOLE_SYMBOL[tile.wormhole]}` : ''}
                      </span>
                    );
                  })}
                </span>
              </button>
            );
          })}
        </div>
      </section>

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
                onClick={() => choose('faction', id)}
              >
                <span className="dot" />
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
          {Array.from({ length: DRAFT_PLAYERS }, (_, i) => i + 1).map((n) => {
            const taken = owner('position', n);
            return (
              <button key={n} type="button" className={`chip${taken ? ' active' : ''}`} disabled={!can('position', n)} onClick={() => choose('position', n)}>
                {t.map.position(n)}
                {taken ? ` · ${taken.name}` : ''}
              </button>
            );
          })}
        </div>
        <p className="muted small">{t.map.positionHint}</p>
      </section>
    </div>
  );
}
