import type { CSSProperties } from 'react';
import type { ActionKind } from '../assistant';
import { useConfirm } from '../components/ConfirmDialog';
import { FactionChoice, FactionPicker } from '../components/FactionPicker';
import { InteractionCallout } from '../components/InteractionCallout';
import { NEW_GAME, PHASES, nextPhase, type GameState } from '../game';
import type { Faction, Interaction, RuleChapter } from '../types';

interface Props {
  factions: Faction[];
  table: Faction[];
  selected: string[];
  onToggleFaction: (id: string) => void;
  rules: RuleChapter[];
  interactions: Map<string, Interaction[]>;
  game: GameState;
  update: (patch: Partial<GameState> | ((g: GameState) => Partial<GameState>)) => void;
  onAct: (kind: ActionKind) => void;
}

export function GameView({ factions, table, selected, onToggleFaction, rules, interactions, game, update, onAct }: Props) {
  const confirm = useConfirm();
  const me = table.find((f) => f.id === game.me) ?? null;
  const phase = PHASES.find((p) => p.id === game.phase)!;
  const chapter = rules.find((c) => c.id === phase.chapter);
  const phaseSteps = (chapter?.steps ?? []).filter((s) => (interactions.get(s.id) ?? []).length > 0);

  const newGame = async () => {
    const ok = await confirm('¿Empezar una partida nueva? Se borran la ronda, la fase y los puntos (las facciones quedan).', 'Empezar de nuevo');
    if (ok) update({ ...NEW_GAME, me: game.me, goal: game.goal });
  };

  const setVp = (id: string, delta: number) =>
    update((g) => ({ vp: { ...g.vp, [id]: Math.max(0, (g.vp[id] ?? 0) + delta) } }));

  return (
    <div className="view game">
      <section className="card">
        <details open={table.length < 2}>
          <summary>
            <h2>Mesa</h2>
            <span className="muted">
              {table.length ? table.map((f) => f.shortName).join(', ') : 'Elegí las facciones en juego'}
            </span>
          </summary>
          <FactionPicker factions={factions} selected={selected} onToggle={onToggleFaction} />
        </details>

        {table.length > 0 && (
          <>
            <h3 className="field-label">Tu facción</h3>
            <FactionChoice factions={table} value={game.me} onChange={(id) => update({ me: id })} />
            <h3 className="field-label">Orador</h3>
            <FactionChoice factions={table} value={game.speaker} onChange={(id) => update({ speaker: id })} allowNone noneLabel="Sin definir" />
          </>
        )}
      </section>

      <section className="card tracker">
        <div className="tracker-head">
          <div>
            <span className="muted">Ronda</span>
            <div className="round">
              <button type="button" className="icon-btn" aria-label="Ronda anterior" onClick={() => update((g) => ({ round: Math.max(1, g.round - 1) }))}>
                −
              </button>
              <strong>{game.round}</strong>
              <button type="button" className="icon-btn" aria-label="Ronda siguiente" onClick={() => update((g) => ({ round: g.round + 1 }))}>
                +
              </button>
            </div>
          </div>
          <button type="button" className="btn" onClick={() => update(nextPhase)}>
            Siguiente fase →
          </button>
        </div>

        <div className="phases" role="tablist" aria-label="Fase">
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
          Ya se retiró el token de custodios (hay fase de agenda)
        </label>
      </section>

      {(game.phase === 'action' || game.phase === 'agenda') && (
        <section className="card">
          <h2>¿Qué querés hacer?</h2>
          {!me && <p className="muted">Elegí tu facción arriba para que el asistente sepa quién sos.</p>}
          <div className="quick-actions">
            {game.phase === 'action' ? (
              <>
                <button type="button" className="btn big" disabled={!me} onClick={() => onAct('attack')}>
                  ⚔ Atacar / invadir
                </button>
                <button type="button" className="btn big ghost" disabled={!me} onClick={() => onAct('move')}>
                  ➜ Mover / activar
                </button>
                <button type="button" className="btn big ghost" disabled={!me} onClick={() => onAct('strategy')}>
                  ✦ Carta de estrategia
                </button>
              </>
            ) : (
              <button type="button" className="btn big" disabled={!me} onClick={() => onAct('agenda')}>
                ⚖ Votar una agenda
              </button>
            )}
          </div>
        </section>
      )}

      <section className="card">
        <h2>Ojo en esta fase</h2>
        {table.length === 0 ? (
          <p className="muted">Elegí las facciones de la mesa para ver qué se dispara en cada fase.</p>
        ) : phaseSteps.length === 0 ? (
          <p className="muted">Ninguna facción de la mesa tiene efectos propios en la fase de {phase.label.toLowerCase()}.</p>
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
            <h2>Puntos de victoria</h2>
            <div className="segmented" role="radiogroup" aria-label="Puntos para ganar">
              {[10, 14].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={game.goal === n} className={game.goal === n ? 'active' : ''} onClick={() => update({ goal: n })}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <ul className="vp-list">
            {table.map((f) => {
              const vp = game.vp[f.id] ?? 0;
              return (
                <li key={f.id} className={f.id === game.me ? 'me' : ''} style={{ '--faction': f.color } as CSSProperties}>
                  <span className="vp-name">
                    {f.shortName}
                    {f.id === game.speaker && <span className="badge">Orador</span>}
                  </span>
                  <span className="vp-bar" aria-hidden>
                    <span style={{ width: `${Math.min(100, (vp / game.goal) * 100)}%` }} />
                  </span>
                  <button type="button" className="icon-btn" aria-label={`Restar punto a ${f.shortName}`} onClick={() => setVp(f.id, -1)}>
                    −
                  </button>
                  <strong className="vp-value">{vp}</strong>
                  <button type="button" className="icon-btn" aria-label={`Sumar punto a ${f.shortName}`} onClick={() => setVp(f.id, 1)}>
                    +
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <button type="button" className="btn ghost danger-text full" onClick={newGame}>
        Nueva partida
      </button>
    </div>
  );
}
