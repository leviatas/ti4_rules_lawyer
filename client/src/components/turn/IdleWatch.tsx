import { useEffect, useRef, useState } from 'react';
import type { GameState, Update } from '../../game';
import { useI18n } from '../../i18n';

/** Si nadie toca la pantalla por N minutos con el reloj andando, pregunta si siguen. */
export function IdleWatch({ game, update, now }: { game: GameState; update: Update; now: number }) {
  const { t } = useI18n();
  const last = useRef(Date.now());
  const [, force] = useState(0);
  const minutes = game.options.idleMinutes;

  useEffect(() => {
    const touch = () => {
      last.current = Date.now();
    };
    window.addEventListener('pointerdown', touch);
    window.addEventListener('keydown', touch);
    return () => {
      window.removeEventListener('pointerdown', touch);
      window.removeEventListener('keydown', touch);
    };
  }, []);

  const watching = minutes > 0 && game.clock.since !== null && (game.phase === 'strategy' || game.phase === 'action') && !game.finished;
  if (!watching || now - last.current < minutes * 60_000) return null;

  const dismiss = () => {
    last.current = Date.now();
    force((n) => n + 1);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal" role="alertdialog" aria-modal="true" aria-label={t.turn.idleTitle}>
        <h2>{t.turn.idleTitle}</h2>
        <p>{t.turn.idleText(minutes)}</p>
        <div className="modal-actions">
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              update((g) => ({ clock: { ...g.clock, since: null } }));
              dismiss();
            }}
          >
            {t.turn.pause}
          </button>
          <button type="button" className="btn" onClick={dismiss}>
            {t.turn.keepGoing}
          </button>
        </div>
      </div>
    </div>
  );
}
