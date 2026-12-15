import type { CSSProperties } from 'react';
import { PLAYER_COLORS, POK_COLORS, type PlayerColor } from '../../game';
import { useI18n } from '../../i18n';
import { Player, type TurnProps } from './common';

/** Orden horario de la mesa y color de cada jugador. */
export function SeatsEditor({ game, update, byId }: TurnProps) {
  const { t } = useI18n();
  // Naranja y rosa son de PoK: sin PoK se ofrecen sólo si alguien ya los tenía.
  const colors = (Object.keys(PLAYER_COLORS) as PlayerColor[]).filter(
    (c) => game.expansions.includes('pok') || !POK_COLORS.includes(c) || game.seats.some((s) => game.colors[s] === c),
  );
  const move = (i: number, d: number) =>
    update((g) => {
      const seats = [...g.seats];
      const j = i + d;
      if (j < 0 || j >= seats.length) return {};
      [seats[i], seats[j]] = [seats[j], seats[i]];
      return { seats };
    });

  return (
    <details className="seats">
      <summary>
        <h3 className="field-label">{t.turn.seats}</h3>
      </summary>
      <p className="muted small">{t.turn.seatsHint}</p>
      <ol className="seat-list">
        {game.seats.map((id, i) => {
          const f = byId.get(id);
          return (
            <li key={id}>
              <span className="seat-n">{i + 1}</span>
              <Player game={game} faction={f} />
              <div className="swatches" role="radiogroup" aria-label={t.turn.colorOf(f?.shortName ?? id)}>
                {colors.map((c) => {
                  const takenBy = game.seats.find((s) => s !== id && game.colors[s] === c);
                  return (
                    <button
                      key={c}
                      type="button"
                      role="radio"
                      aria-checked={game.colors[id] === c}
                      aria-label={c}
                      title={c}
                      className={`swatch${game.colors[id] === c ? ' active' : ''}${takenBy ? ' taken' : ''}`}
                      style={{ '--swatch': PLAYER_COLORS[c] } as CSSProperties}
                      onClick={() => update((g) => ({ colors: { ...g.colors, [id]: c } }))}
                    />
                  );
                })}
              </div>
              <div className="seat-move">
                <button type="button" className="icon-btn small" aria-label={t.turn.moveUp(f?.shortName ?? id)} disabled={i === 0} onClick={() => move(i, -1)}>
                  ↑
                </button>
                <button
                  type="button"
                  className="icon-btn small"
                  aria-label={t.turn.moveDown(f?.shortName ?? id)}
                  disabled={i === game.seats.length - 1}
                  onClick={() => move(i, 1)}
                >
                  ↓
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </details>
  );
}
