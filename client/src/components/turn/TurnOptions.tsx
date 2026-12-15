import { useEffect, useState } from 'react';
import { useI18n } from '../../i18n';
import type { TurnProps } from './common';

const DECISION = [0, 30, 60, 90, 120, 180];
const IDLE = [0, 2, 5, 10, 15];

export function TurnOptions({ game, update }: Omit<TurnProps, 'byId'>) {
  const { t } = useI18n();
  const [full, setFull] = useState(() => Boolean(document.fullscreenElement));

  useEffect(() => {
    const onChange = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => {});
  };

  const setOption = (patch: Partial<typeof game.options>) => update((g) => ({ options: { ...g.options, ...patch } }));

  return (
    <details className="card options">
      <summary>
        <h2>{t.turn.options}</h2>
      </summary>
      <h3 className="field-label">{t.turn.decisionBar}</h3>
      <div className="segmented wrap" role="radiogroup" aria-label={t.turn.decisionBar}>
        {DECISION.map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={game.options.decisionSeconds === s}
            className={game.options.decisionSeconds === s ? 'active' : ''}
            onClick={() => setOption({ decisionSeconds: s })}
          >
            {s ? t.turn.seconds(s) : t.turn.off}
          </button>
        ))}
      </div>
      <h3 className="field-label">{t.turn.idle}</h3>
      <div className="segmented wrap" role="radiogroup" aria-label={t.turn.idle}>
        {IDLE.map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={game.options.idleMinutes === m}
            className={game.options.idleMinutes === m ? 'active' : ''}
            onClick={() => setOption({ idleMinutes: m })}
          >
            {m ? t.turn.minutes(m) : t.turn.off}
          </button>
        ))}
      </div>
      {document.fullscreenEnabled && (
        <label className="toggle">
          <input type="checkbox" checked={full} onChange={toggleFull} />
          {t.turn.fullscreen}
        </label>
      )}
    </details>
  );
}
