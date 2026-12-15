import { useState, type CSSProperties } from 'react';
import { currentPicker } from '../../game';
import { useI18n } from '../../i18n';
import { CARD_NUMBERS, ownerOf, pickCard, strategyDone, swapCards, zeroHolder } from '../../turns';
import { Player, cardName, colorOf, nameOf, type TurnProps } from './common';

interface Props extends TurnProps {
  /** Jugada que se puede deshacer (arranca el reloj si estaba en cero). */
  play: (patch: Parameters<TurnProps['update']>[0]) => void;
  onAdvance: () => void;
}

export function StrategyPanel({ game, update, byId, play, onAdvance }: Props) {
  const { t } = useI18n();
  const [swapFrom, setSwapFrom] = useState<number | null>(null);
  const [swapping, setSwapping] = useState(false);
  const picker = currentPicker(game);
  const done = strategyDone(game);
  const last = game.picks[game.picks.length - 1];
  const zero = zeroHolder(game);

  const onCard = (card: number) => {
    if (swapping) {
      if (!ownerOf(game, card)) return;
      if (swapFrom === null) setSwapFrom(card);
      else {
        if (swapFrom !== card) play(swapCards(swapFrom, card));
        setSwapFrom(null);
        setSwapping(false);
      }
      return;
    }
    if (!ownerOf(game, card) && picker) play(pickCard(card));
  };

  return (
    <section className="card turn-panel">
      {!game.speaker && <p className="hint">{t.turn.needSpeaker}</p>}
      <div className="turn-banner" style={{ '--player': colorOf(game, byId.get(picker ?? '')) } as CSSProperties}>
        {picker ? (
          <>
            <strong>{t.turn.picking(nameOf(byId, picker))}</strong>
            <span className="muted">{t.turn.pickHint}</span>
          </>
        ) : (
          <strong>{t.turn.allPicked}</strong>
        )}
      </div>
      {last && last.tg > 0 && <p className="tg-note">{t.turn.tookTg(nameOf(byId, last.faction), last.tg)}</p>}

      {swapping && <p className="hint">{t.turn.swapHint}</p>}
      <div className="card-grid">
        {CARD_NUMBERS.map((card) => {
          const owner = ownerOf(game, card);
          const bonus = game.bonusTg[card] ?? 0;
          const f = owner ? byId.get(owner) : undefined;
          const disabled = swapping ? !owner : Boolean(owner) || !picker;
          return (
            <button
              key={card}
              type="button"
              className={`strat-card${owner ? ' taken' : ''}${swapFrom === card ? ' selected' : ''}`}
              style={owner ? ({ '--player': colorOf(game, f) } as CSSProperties) : undefined}
              disabled={disabled}
              onClick={() => onCard(card)}
            >
              <span className="strat-n">{card}</span>
              <span className="strat-name">{cardName(card)}</span>
              {owner ? <Player game={game} faction={f} /> : bonus > 0 && <span className="tg-badge">{t.turn.tgOnCard(bonus)}</span>}
            </button>
          );
        })}
      </div>

      {game.picks.length > 0 && (
        <button
          type="button"
          className="btn ghost small-btn"
          onClick={() => {
            setSwapping((s) => !s);
            setSwapFrom(null);
          }}
        >
          ⇄ {swapping ? t.cancel : t.turn.swap}
        </button>
      )}

      {(game.seats.includes('naalu') || game.zero) && (
        <>
          <h3 className="field-label">{t.turn.zeroToken}</h3>
          <p className="muted small">{t.turn.zeroHint}</p>
          <div className="chips" role="radiogroup" aria-label={t.turn.zeroToken}>
            <button
              type="button"
              role="radio"
              aria-checked={zero === null}
              className={`chip${zero === null ? ' active' : ''}`}
              onClick={() => update({ zero: '' })}
            >
              {t.assistant.nobody}
            </button>
            {game.seats.map((id) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={zero === id}
                className={`chip${zero === id ? ' active' : ''}`}
                style={{ '--faction': colorOf(game, byId.get(id)) } as CSSProperties}
                onClick={() => update({ zero: id })}
              >
                <span className="dot" />
                {nameOf(byId, id)}
              </button>
            ))}
          </div>
        </>
      )}

      {done && (
        <button type="button" className="btn big full" onClick={onAdvance}>
          {t.turn.startAction}
        </button>
      )}
    </section>
  );
}
