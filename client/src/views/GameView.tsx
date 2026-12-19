import { useMemo, useState, type CSSProperties } from 'react';
import type { ActionKind } from '../assistant';
import { useConfirm } from '../components/ConfirmDialog';
import { FactionChoice, FactionPicker } from '../components/FactionPicker';
import { InteractionCallout } from '../components/InteractionCallout';
import { ActionPanel } from '../components/turn/ActionPanel';
import { AgendaPanel } from '../components/turn/AgendaPanel';
import { colorOf, nameOf } from '../components/turn/common';
import { EndGame } from '../components/turn/EndGame';
import { IdleWatch } from '../components/turn/IdleWatch';
import { SharePanel, type ShareProps } from '../components/turn/SharePanel';
import { SeatsEditor } from '../components/turn/SeatsEditor';
import { StatusPanel } from '../components/turn/StatusPanel';
import { StrategyPanel } from '../components/turn/StrategyPanel';
import { LeaderTracker } from '../components/turn/LeaderTracker';
import { TechTracker } from '../components/turn/TechTracker';
import { TurnOptions } from '../components/turn/TurnOptions';
import { GameBackup } from '../components/turn/GameBackup';
import { OPTIONAL_EXPANSIONS } from '../content';
import { NEW_GAME, PHASES, formatTime, liveClock, useNow, type GameState, type Patch, type Update } from '../game';
import { useI18n } from '../i18n';
import { advance, leader, resetPhase } from '../turns';
import type { Faction, Interaction, RuleChapter, Technology } from '../types';
import { FactionIcon } from '../components/TechIcon';

interface Props {
  factions: Faction[];
  /** La mesa como está en la partida (con las technologies conseguidas). */
  table: Faction[];
  /** La mesa con todos los componentes de cada facción. */
  fullTable: Faction[];
  techs: Technology[];
  selected: string[];
  onToggleFaction: (id: string) => void;
  rules: RuleChapter[];
  interactions: Map<string, Interaction[]>;
  game: GameState;
  update: Update;
  undo: () => void;
  canUndo: boolean;
  clearUndo: () => void;
  onAct: (kind: ActionKind, faction?: string, card?: number) => void;
  share: ShareProps;
}

export function GameView({ factions, table, fullTable, techs, selected, onToggleFaction, rules, interactions, game, update, undo, canUndo, clearUndo, onAct, share }: Props) {
  const { t } = useI18n();
  const confirm = useConfirm();
  const now = useNow();
  const byId = useMemo(() => new Map(table.map((f) => [f.id, f])), [table]);
  const me = byId.get(game.me ?? '') ?? null;
  const phase = PHASES.find((p) => p.id === game.phase)!;
  const chapter = rules.find((c) => c.id === phase.chapter);
  const phaseSteps = (chapter?.steps ?? []).filter((s) => (interactions.get(s.id) ?? []).length > 0);
  const clock = liveClock(game, now);
  const ready = game.seats.length >= 2;
  const reached = leader(game);
  // Abierto mientras falten facciones; después se cierra con "Listo" (o tocando el título), no solo.
  const [pickerOpen, setPickerOpen] = useState(table.length < 2);

  /** Sortea la mesa: tantas facciones como jugadores, de las expansiones activas. */
  const randomTable = async () => {
    if (table.length && !(await confirm(t.game.randomAsk, t.game.randomOk))) return;
    const pool = factions.map((f) => f.id);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    update((g) => ({ factions: pool.slice(0, g.playerCount) }));
  };

  /** Una jugada del turnero: se puede deshacer y, la primera vez, arranca el reloj. */
  const play = (patch: Patch) =>
    update(
      (g) => ({
        ...(typeof patch === 'function' ? patch(g) : patch),
        ...(g.clock.since === null && g.clock.game === 0 ? { clock: { ...g.clock, since: Date.now() } } : {}),
      }),
      { undoable: true },
    );

  const onAdvance = () => {
    update(advance);
    clearUndo();
  };

  const onResetPhase = async () => {
    if (await confirm(t.turn.resetPhaseAsk, t.turn.resetPhase)) {
      update(resetPhase);
      clearUndo();
    }
  };

  const newGame = async () => {
    const ok = await confirm(t.game.newGameAsk, t.game.newGameOk);
    if (!ok) return;
    update((g) => ({
      ...NEW_GAME,
      me: g.me,
      factions: g.factions,
      goal: g.goal,
      seats: g.seats,
      colors: g.colors,
      options: g.options,
      expansions: g.expansions,
      techMode: g.techMode,
      creator: g.creator,
    }));
    clearUndo();
  };

  const toggleClock = () => update((g) => ({ clock: { ...g.clock, since: g.clock.since === null ? Date.now() : null } }));

  const setVp = (id: string, delta: number) =>
    update((g) => ({ vp: { ...g.vp, [id]: Math.max(0, (g.vp[id] ?? 0) + delta) } }));

  const turnProps = { game, update, byId };
  const fullById = new Map(fullTable.map((f) => [f.id, f]));
  const seatedFull = game.seats.length ? game.seats.flatMap((id) => fullById.get(id) ?? []) : fullTable;

  if (game.finished) return <EndGame {...turnProps} now={now} onNewGame={share.isCreator ? newGame : null} />;

  return (
    <div className="view game">
      <IdleWatch game={game} update={update} now={now} />

      <SharePanel {...share} />

      <section className="card">
        <h3 className="field-label first">{t.expansions.title}</h3>
        <div className="chips" aria-label={t.expansions.title}>
          <span className="chip active fixed">{t.expansions.always}</span>
          {OPTIONAL_EXPANSIONS.map((x) => {
            const missing = x.requires && !game.expansions.includes(x.requires);
            const on = !missing && game.expansions.includes(x.id);
            return (
              <button
                key={x.id}
                type="button"
                className={`chip${on ? ' active' : ''}`}
                aria-pressed={on}
                disabled={missing}
                title={missing ? t.expansions.needs(OPTIONAL_EXPANSIONS.find((r) => r.id === x.requires)?.label ?? '') : undefined}
                onClick={() => update((g) => ({ expansions: on ? g.expansions.filter((e) => e !== x.id) : [...g.expansions, x.id] }))}
              >
                {on ? '✓ ' : ''}
                {x.label}
              </button>
            );
          })}
        </div>
        <p className="muted small">{t.expansions.hint}</p>

        <details open={pickerOpen} onToggle={(e) => setPickerOpen(e.currentTarget.open)}>
          <summary>
            <h2>{t.game.table}</h2>
            <span className="muted">{table.length ? table.map((f) => f.shortName).join(', ') : t.game.pickFactions}</span>
          </summary>
          <div className="table-setup">
            <label>
              <span className="field-label">{t.game.playerCount}</span>
              <select value={game.playerCount} onChange={(e) => update({ playerCount: Number(e.target.value) })}>
                {[3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" className="btn ghost small-btn" disabled={factions.length < game.playerCount} onClick={() => void randomTable()}>
              🎲 {t.game.randomTable(game.playerCount)}
            </button>
          </div>
          <p className="muted small">{t.game.tableCount(table.length, game.playerCount)}</p>
          <FactionPicker factions={factions} selected={selected} onToggle={onToggleFaction} />
          {table.length > 0 && (
            <div className="picker-done">
              <button type="button" className="btn small-btn" onClick={() => setPickerOpen(false)}>
                {t.game.done}
              </button>
            </div>
          )}
        </details>

        {table.length > 0 && (
          <>
            <h3 className="field-label">{t.game.yourFaction}</h3>
            <FactionChoice factions={table} value={game.me} onChange={(id) => update({ me: id })} />
            <div className="row-between">
              <h3 className="field-label">{t.game.speaker}</h3>
              {game.seats.length > 0 && (
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => update((g) => ({ speaker: g.seats[Math.floor(Math.random() * g.seats.length)] }))}
                >
                  🎲 {t.turn.randomSpeaker}
                </button>
              )}
            </div>
            <FactionChoice factions={table} value={game.speaker} onChange={(id) => update({ speaker: id })} allowNone noneLabel={t.game.notSet} />
            {game.seats.length > 1 && <SeatsEditor {...turnProps} />}
          </>
        )}
      </section>

      <section className="card tracker">
        <div className="tracker-head">
          <div>
            <span className="muted">{t.game.round}</span>
            <div className="round">
              <button type="button" className="icon-btn" aria-label={t.game.prevRound} onClick={() => update((g) => ({ round: Math.max(1, g.round - 1) }))}>
                −
              </button>
              <strong>{game.round}</strong>
              <button type="button" className="icon-btn" aria-label={t.game.nextRound} onClick={() => update((g) => ({ round: g.round + 1 }))}>
                +
              </button>
            </div>
          </div>
          <button type="button" className="btn" onClick={onAdvance}>
            {t.game.nextPhase}
          </button>
        </div>

        <div className="phases" role="tablist" aria-label={t.game.phase}>
          {PHASES.map((p) => {
            const disabled = p.id === 'agenda' && !game.custodians;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={game.phase === p.id}
                className={game.phase === p.id ? 'active' : ''}
                disabled={disabled}
                onClick={() => update({ phase: p.id })}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        <label className="toggle">
          <input type="checkbox" checked={game.custodians} onChange={(e) => update({ custodians: e.target.checked })} />
          {t.game.custodians}
        </label>

        <div className="clock-bar">
          <button
            type="button"
            className={`clock-toggle${clock.running ? '' : ' paused'}`}
            onClick={toggleClock}
            aria-label={clock.running ? t.turn.pause : t.turn.resume}
            title={clock.running ? t.turn.pause : t.turn.resume}
          >
            {clock.running ? '❚❚' : '▶'}
          </button>
          <span className="clock-time">
            <span className="muted small">{clock.running ? t.turn.gameTime : t.turn.paused}</span>
            <strong>{formatTime(clock.game)}</strong>
          </span>
          <button type="button" className="btn ghost small-btn" disabled={!canUndo} onClick={undo}>
            ↶ {t.turn.undo}
          </button>
          <button type="button" className="btn ghost small-btn" onClick={onResetPhase}>
            ⟲ {t.turn.resetPhase}
          </button>
        </div>
      </section>

      {!ready ? (
        <p className="hint">{t.turn.needSeats}</p>
      ) : game.phase === 'strategy' ? (
        <StrategyPanel {...turnProps} play={play} onAdvance={onAdvance} />
      ) : game.phase === 'action' ? (
        <ActionPanel {...turnProps} play={play} now={now} onAdvance={onAdvance} onAct={onAct} fullTable={fullTable} techs={techs} />
      ) : game.phase === 'status' ? (
        <StatusPanel {...turnProps} rules={rules} onAdvance={onAdvance} />
      ) : (
        <AgendaPanel {...turnProps} onAdvance={onAdvance} />
      )}

      {game.phase === 'agenda' && (
        <section className="card">
          <h2>{t.whatToDo}</h2>
          {!me && <p className="muted">{t.game.pickMeHint}</p>}
          <div className="quick-actions">
            <button type="button" className="btn big" disabled={!me} onClick={() => onAct('agenda')}>
              ⚖ {t.voteAgenda}
            </button>
          </div>
        </section>
      )}

      <section className="card">
        <h2>{t.game.watchPhase}</h2>
        {table.length === 0 ? (
          <p className="muted">{t.game.pickTableHint}</p>
        ) : phaseSteps.length === 0 ? (
          <p className="muted">{t.game.noPhaseEffects(phase.label)}</p>
        ) : (
          phaseSteps.map((s) => (
            <div key={s.id} className="phase-step">
              <h3>{s.title}</h3>
              <div className="callouts">
                {(interactions.get(s.id) ?? []).map((h) => (
                  <InteractionCallout key={h.ability.id} interaction={h} />
                ))}
              </div>
            </div>
          ))
        )}
      </section>

      {table.length > 0 && (
        <section className="card">
          <div className="row-between">
            <h2>{t.game.vp}</h2>
            <div className="segmented" role="radiogroup" aria-label={t.game.vpGoal}>
              {[10, 14].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={game.goal === n} className={game.goal === n ? 'active' : ''} onClick={() => update({ goal: n })}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          {reached && (
            <div className="reached" style={{ '--player': colorOf(game, byId.get(reached)) } as CSSProperties}>
              <span>{t.turn.reached(nameOf(byId, reached), game.vp[reached] ?? 0)}</span>
              <button type="button" className="btn" onClick={() => update({ finished: true })}>
                {t.turn.endGame}
              </button>
            </div>
          )}
          <ul className="vp-list">
            {(game.seats.length ? game.seats.flatMap((id) => byId.get(id) ?? []) : table).map((f) => {
              const vp = game.vp[f.id] ?? 0;
              return (
                <li key={f.id} className={f.id === game.me ? 'me' : ''} style={{ '--faction': colorOf(game, f) } as CSSProperties}>
                  <span className="vp-name">
                    <FactionIcon id={f.id} className="tag-icon" />
                    {f.shortName}
                    {f.id === game.speaker && <span className="badge">Speaker</span>}
                  </span>
                  <span className="vp-bar" aria-hidden>
                    <span style={{ width: `${Math.min(100, (vp / game.goal) * 100)}%` }} />
                  </span>
                  <button type="button" className="icon-btn" aria-label={t.game.vpMinus(f.shortName)} onClick={() => setVp(f.id, -1)}>
                    −
                  </button>
                  <strong className="vp-value">{vp}</strong>
                  <button type="button" className="icon-btn" aria-label={t.game.vpPlus(f.shortName)} onClick={() => setVp(f.id, 1)}>
                    +
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {fullTable.length > 0 && <TechTracker game={game} update={update} players={seatedFull} techs={techs} />}
      {fullTable.length > 0 && <LeaderTracker game={game} update={update} players={seatedFull} />}

      <TurnOptions game={game} update={update} />
      <GameBackup game={game} update={update} canRestore={share.isCreator} />

      {share.isCreator ? (
        <button type="button" className="btn ghost danger-text full" onClick={newGame}>
          {t.game.newGame}
        </button>
      ) : (
        <p className="muted small center-text">{t.share.creatorOnly}</p>
      )}
    </div>
  );
}
