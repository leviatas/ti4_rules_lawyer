import type { CSSProperties } from 'react';
import type { Faction } from '../types';

interface Props {
  factions: Faction[];
  titles: Map<string, { chapter: string; title: string }>;
  onGoTo: (stepId: string) => void;
}

export function FactionSummary({ factions, titles, onGoTo }: Props) {
  if (factions.length === 0) {
    return <p className="empty">Elegí las facciones en juego para ver sus habilidades.</p>;
  }
  return (
    <div className="summary">
      {factions.map((f) => (
        <section key={f.id} className="summary-card" style={{ '--faction': f.color } as CSSProperties}>
          <h2>
            {f.name}
            <span className="commodities" title="Mercancías">
              {f.commodities} merc.
            </span>
          </h2>
          {f.abilities.map((a) => (
            <div key={a.id} className="summary-ability">
              <h3>{a.name}</h3>
              <p>{a.text}</p>
              <div className="applies">
                Aplica en:
                {a.appliesTo.map((stepId) => {
                  const t = titles.get(stepId);
                  return (
                    <button key={stepId} type="button" className="step-link" onClick={() => onGoTo(stepId)}>
                      {t ? `${t.chapter} › ${t.title}` : stepId}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
