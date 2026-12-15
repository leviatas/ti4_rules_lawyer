import { useState, type CSSProperties } from 'react';
import type { ActionKind } from '../../assistant';
import { formatTime, liveClock } from '../../game';
import { useI18n } from '../../i18n';
import { actionDone, canPass, cardsOf, initiativeOf, initiativeOrder, takeAction } from '../../turns';
import { InteractionCallout } from '../InteractionCallout';
import type { Faction, Technology } from '../../types';
import { Player, cardName, colorOf, type TurnProps } from './common';
import { TechPicker } from './TechPicker';

interface Props extends TurnProps {
  play: (patch: Parameters<TurnProps['update']>[0]) => void;
  now: number;
  onAdvance: () => void;
  /** Abre el asistente para la facción activa. */
  onAct: (kind: ActionKind, faction: string, card?: number) => void;
  /** Para asignar technologies al jugador activo. */
  fullTable: Faction[];
  techs: Technology[];
}

export function ActionPanel({ game, update, byId, play, now, onAdvance, onAct, fullTable, techs }: Props) {
  const { t } = useI18n();
  const [picking, setPicking] = useState(false);
  const order = initiativeOrder(game);
  const clock = liveClock(game, now);
  const active = game.active ? byId.get(game.active) : undefined;
  const done = actionDone(game);
  const unused = active ? cardsOf(game, active.id).filter((c) => !game.used.includes(c)) : [];
  const passOk = active ? canPass(game, active.id) : false;
  const components = active?.abilities.filter((a) => a.appliesTo.includes('action.component')) ?? [];

  const D = game.options.decisionSeconds * 1000;
  const decision = D ? (clock.turn % D) / D : 0;

  return (
    <section className="card turn-panel">
      <ol className="turn-order">
        {order.map((id) => {
          const f = byId.get(id);
          const passed = game.passed.includes(id);
          return (
            <li
              key={id}
              className={`${id === game.active ? 'active' : ''}${passed ? ' passed' : ''}`}
              style={{ '--player': colorOf(game, f) } as CSSProperties}
            >
              <span className="init" title={t.turn.initiative}>
                {initiativeOf(game, id)}
              </span>
              <Player game={game} faction={f} />
              <span className="mini-cards">
                {cardsOf(game, id).map((c) => (
                  <span key={c} className={`mini-card${game.used.includes(c) ? ' used' : ''}`} title={cardName(c)}>
                    {c}
                  </span>
                ))}
              </span>
              {passed && <span className="badge">{t.turn.passed}</span>}
              <span className="ptime">{formatTime(clock.player(id))}</span>
            </li>
          );
        })}
      </ol>

      {done ? (
        <>
          <p className="turn-banner">
            <strong>{t.turn.allPassed}</strong>
          </p>
          <button type="button" className="btn big full" onClick={onAdvance}>
            {t.turn.goStatus}
          </button>
        </>
      ) : !active ? (
        <button type="button" className="btn big full" onClick={() => update((g) => ({ active: initiativeOrder(g).find((f) => !g.passed.includes(f)) ?? null }))}>
          {t.turn.startAction}
        </button>
      ) : (
        <div className="active-turn" style={{ '--player': colorOf(game, active) } as CSSProperties}>
          <div className="turn-banner">
            <strong>{t.turn.turnOf(active.shortName)}</strong>
            <span className="turn-time">{formatTime(clock.turn)}</span>
          </div>
          {D > 0 && (
            <button
              type="button"
              className="decision"
              aria-label={t.turn.decision}
              title={t.turn.decision}
              onClick={() => update((g) => ({ clock: { ...g.clock, turn: 0 } }))}
            >
              <span style={{ width: `${decision * 100}%` }} />
            </button>
          )}

          <div className="turn-actions">
            {unused.map((c) => (
              <button key={c} type="button" className="btn big" onClick={() => play(takeAction({ kind: 'strategic', card: c }))}>
                ✦ {c} · {cardName(c)}
              </button>
            ))}
            <button type="button" className="btn big ghost" onClick={() => play(takeAction({ kind: 'tactical' }))}>
              ⚔ {t.turn.tactical}
            </button>
            <button type="button" className="btn big ghost" disabled={!passOk} onClick={() => play(takeAction({ kind: 'pass' }))}>
              {t.turn.pass}
            </button>
          </div>
          {!passOk && <p className="muted small">{t.turn.cantPass}</p>}

          <h3 className="field-label">{t.turn.whatCanHappen}</h3>
          <div className="chips">
            <button type="button" className="chip" onClick={() => onAct('attack', active.id)}>
              ⚔ {t.actions.attack}
            </button>
            <button type="button" className="chip" onClick={() => onAct('move', active.id)}>
              ➜ {t.actions.move}
            </button>
            {unused.map((c) => (
              <button key={c} type="button" className="chip" onClick={() => onAct('strategy', active.id, c)}>
                ✦ {cardName(c)}
              </button>
            ))}
            <button type="button" className="chip" onClick={() => setPicking(true)}>
              {t.techs.add}
            </button>
          </div>
          {picking && fullTable.some((f) => f.id === active.id) && (
            <TechPicker
              faction={fullTable.find((f) => f.id === active.id)!}
              game={game}
              update={update}
              techs={techs}
              onClose={() => setPicking(false)}
            />
          )}

          {components.length > 0 && (
            <details className="components">
              <summary>
                {t.turn.componentActions(active.shortName)} <span className="hit-badge">{components.length}</span>
              </summary>
              <div className="callouts">
                {components.map((a) => (
                  <InteractionCallout key={a.id} interaction={{ faction: active, ability: a }} showFaction={false} />
                ))}
              </div>
            </details>
          )}
        </div>
      )}
    </section>
  );
}
