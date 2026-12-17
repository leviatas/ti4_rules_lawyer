import type { CSSProperties } from 'react';
import { useI18n } from '../i18n';
import { KIND_LABEL, KIND_ORDER } from '../lib';
import type { Faction, RuleChapter, RuleStep } from '../types';
import { FactionIcon } from '../components/TechIcon';

interface Props {
  table: Faction[];
  me: string | null;
  steps: Map<string, { chapter: RuleChapter; step: RuleStep }>;
  onGoTo: (stepId: string) => void;
  onGoToGame: () => void;
}

export function FactionsView({ table, me, steps, onGoTo, onGoToGame }: Props) {
  const { t } = useI18n();
  if (table.length === 0) {
    return (
      <div className="view">
        <section className="card center">
          <h2>{t.factions.emptyTitle}</h2>
          <p className="muted">{t.factions.emptyHint}</p>
          <button type="button" className="btn" onClick={onGoToGame}>
            {t.goToGame}
          </button>
        </section>
      </div>
    );
  }

  // La propia primero.
  const ordered = [...table].sort((a, b) => Number(b.id === me) - Number(a.id === me));

  return (
    <div className="view factions">
      {ordered.map((f, i) => (
        <details key={f.id} className="card faction-card" open={i === 0} style={{ '--faction': f.color } as CSSProperties}>
          <summary>
            <h2>
              <FactionIcon id={f.id} className="title-icon" />
              {f.shortName}
              {f.id === me && <span className="badge">{t.you}</span>}
            </h2>
            <span className="muted">
              {f.name} · {t.factions.commodities(f.commodities)}
            </span>
          </summary>
          {KIND_ORDER.map((kind) => {
            const items = f.abilities.filter((a) => a.kind === kind);
            if (!items.length) return null;
            return (
              <div key={kind} className="kind-group">
                <h3 className={`kind-title kind-${kind}`}>{KIND_LABEL[kind]}</h3>
                {items.map((a) => (
                  <div key={a.id} className="faction-item">
                    <h4>{a.name}</h4>
                    <p>{a.text}</p>
                    {a.unlock && (
                      <p className="callout-unlock">
                        {t.unlocks} {a.unlock}
                      </p>
                    )}
                    <div className="applies">
                      {a.appliesTo.map((id) => {
                        const s = steps.get(id);
                        return (
                          <button key={id} type="button" className="step-link" onClick={() => onGoTo(id)}>
                            {s ? `${s.chapter.title}: ${s.step.title}` : id}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </details>
      ))}
    </div>
  );
}
