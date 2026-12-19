import type { CSSProperties } from 'react';
import { formatTime, liveClock } from '../../game';
import { useI18n } from '../../i18n';
import { ranking } from '../../turns';
import { Player, colorOf, nameOf, type TurnProps } from './common';

interface Props extends TurnProps {
  now: number;
  /** null: sólo quien creó la partida compartida puede empezar otra. */
  onNewGame: (() => void) | null;
}

export function EndGame({ game, update, byId, now, onNewGame }: Props) {
  const { t } = useI18n();
  const order = ranking(game);
  const clock = liveClock(game, now);

  return (
    <div className="view game">
      <section className="card end-game">
        <h2>{t.turn.endTitle}</h2>
        <p className="winner" style={{ '--player': colorOf(game, byId.get(order[0])) } as CSSProperties}>
          {t.turn.winner(nameOf(byId, order[0]))}
        </p>
        <table className="ranking">
          <thead>
            <tr>
              <th />
              <th />
              <th>VP</th>
              <th>{t.turn.time}</th>
            </tr>
          </thead>
          <tbody>
            {order.map((id, i) => (
              <tr key={id}>
                <td>{i + 1}</td>
                <td>
                  <Player game={game} faction={byId.get(id)}>
                    {id === game.speaker && <span className="badge">Speaker</span>}
                  </Player>
                </td>
                <td>
                  <strong>{game.vp[id] ?? 0}</strong>
                </td>
                <td>{formatTime(clock.player(id))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted">
          {t.turn.duration}: <strong>{formatTime(clock.game)}</strong> · {t.turn.rounds}: <strong>{game.round}</strong>
        </p>
        <div className="turn-actions">
          <button type="button" className="btn ghost" onClick={() => update({ finished: false })}>
            {t.turn.backToGame}
          </button>
          {onNewGame && (
            <button type="button" className="btn danger" onClick={onNewGame}>
              {t.game.newGame}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
