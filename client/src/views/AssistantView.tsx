import { useMemo, useState, type CSSProperties } from 'react';
import { ACTION_LABEL, STRATEGY_CARDS, buildPlan, countEffects, type ActionKind, type StepPlan } from '../assistant';
import { FactionChoice } from '../components/FactionPicker';
import { InteractionCallout } from '../components/InteractionCallout';
import type { Faction, Interaction, RuleChapter, RuleStep } from '../types';

export interface AssistantState {
  kind: ActionKind;
  target: string | null;
  spaceCombat: boolean;
  invasion: boolean;
  card: string;
}

interface Props {
  table: Faction[];
  me: Faction | null;
  rules: RuleChapter[];
  state: AssistantState;
  setState: (patch: Partial<AssistantState>) => void;
  onGoToGame: () => void;
}

function Group({ title, color, items, showFaction }: { title: string; color?: string; items: Interaction[]; showFaction: boolean }) {
  if (!items.length) return null;
  return (
    <div className="group" style={color ? ({ '--faction': color } as CSSProperties) : undefined}>
      <h4>{title}</h4>
      {items.map((h) => (
        <InteractionCallout key={h.faction.id + h.ability.id} interaction={h} showFaction={showFaction} />
      ))}
    </div>
  );
}

function StepCard({ plan, step, me, target }: { plan: StepPlan; step: RuleStep; me: Faction; target?: Faction }) {
  const total = plan.mine.length + plan.theirs.length + plan.others.length + plan.promissory.length;
  if (total === 0) {
    return (
      <div className="plan-step empty-step">
        <span>{step.title}</span>
        <span className="muted">sin efectos de facción</span>
      </div>
    );
  }
  return (
    <article className="plan-step">
      <header>
        <h3>{step.title}</h3>
        <span className="hit-badge">{total}</span>
      </header>
      <details className="rule-text">
        <summary>Ver regla</summary>
        {step.text.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </details>
      <Group title={`Vos · ${me.shortName}`} color={me.color} items={plan.mine} showFaction={false} />
      {target && <Group title={target.shortName} color={target.color} items={plan.theirs} showFaction={false} />}
      <Group title={target ? 'Terceros en la mesa' : 'Resto de la mesa'} items={plan.others} showFaction />
      <Group title="Promissory notes que pueden aparecer" items={plan.promissory} showFaction />
    </article>
  );
}

export function AssistantView({ table, me, rules, state, setState, onGoToGame }: Props) {
  const [hideEmpty, setHideEmpty] = useState(false);
  const steps = useMemo(() => {
    const m = new Map<string, RuleStep>();
    for (const c of rules) for (const s of c.steps) m.set(s.id, s);
    return m;
  }, [rules]);

  if (!me) {
    return (
      <div className="view">
        <section className="card center">
          <h2>¿Quién sos?</h2>
          <p className="muted">Para usar el asistente, elegí las facciones de la mesa y la tuya.</p>
          <button type="button" className="btn" onClick={onGoToGame}>
            Ir a Partida
          </button>
        </section>
      </div>
    );
  }

  const rivals = table.filter((f) => f.id !== me.id);
  const tactical = state.kind === 'attack' || state.kind === 'move';
  // El rival sólo existe en tactical actions; en estrategia y agenda participa toda la mesa.
  const target = tactical ? rivals.find((f) => f.id === state.target) : undefined;
  const needsTarget = state.kind === 'attack';
  const plan =
    needsTarget && !target
      ? null
      : buildPlan({
          kind: state.kind,
          me,
          table,
          target,
          spaceCombat: state.spaceCombat,
          invasion: state.invasion,
          card: state.card,
        });
  const totals = plan ? countEffects(plan) : null;

  return (
    <div className="view assistant">
      <section className="card">
        <h2>¿Qué querés hacer?</h2>
        <div className="segmented wrap" role="radiogroup" aria-label="Tipo de acción">
          {(Object.keys(ACTION_LABEL) as ActionKind[]).map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={state.kind === k}
              className={state.kind === k ? 'active' : ''}
              onClick={() => setState({ kind: k })}
            >
              {ACTION_LABEL[k]}
            </button>
          ))}
        </div>

        {(state.kind === 'attack' || state.kind === 'move') && (
          <>
            <h3 className="field-label">{state.kind === 'attack' ? '¿A quién atacás?' : '¿Hay units de otro jugador en el sistema o al lado?'}</h3>
            {rivals.length ? (
              <FactionChoice
                factions={rivals}
                value={target?.id ?? null}
                onChange={(id) => setState({ target: id })}
                allowNone={state.kind === 'move'}
                noneLabel="Nadie"
              />
            ) : (
              <p className="muted">No hay otras facciones en la mesa.</p>
            )}
          </>
        )}

        {state.kind === 'attack' && (
          <div className="toggles">
            <label className="toggle">
              <input type="checkbox" checked={state.spaceCombat} onChange={(e) => setState({ spaceCombat: e.target.checked })} />
              Hay space combat
            </label>
            <label className="toggle">
              <input type="checkbox" checked={state.invasion} onChange={(e) => setState({ invasion: e.target.checked })} />
              Invado un planeta
            </label>
          </div>
        )}

        {state.kind === 'strategy' && (
          <>
            <h3 className="field-label">¿Qué carta?</h3>
            <div className="chips">
              {STRATEGY_CARDS.map((c) => (
                <button key={c.id} type="button" className={`chip${state.card === c.id ? ' active' : ''}`} aria-pressed={state.card === c.id} onClick={() => setState({ card: c.id })}>
                  {c.label}
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      {plan && totals && (
        <>
          <section className="summary-bar" aria-live="polite">
            <span>
              <strong>{totals.mine}</strong> tuyos
            </span>
            {target && (
              <span>
                <strong>{totals.theirs}</strong> de {target.shortName}
              </span>
            )}
            <span>
              <strong>{totals.others}</strong> de terceros
            </span>
            <span>
              <strong>{totals.promissory}</strong> promissory notes
            </span>
            <label className="toggle small">
              <input type="checkbox" checked={hideEmpty} onChange={(e) => setHideEmpty(e.target.checked)} />
              Ocultar pasos vacíos
            </label>
          </section>

          {plan.map((section) => {
            const visible = section.steps.filter(
              (p) => !hideEmpty || p.mine.length + p.theirs.length + p.others.length + p.promissory.length > 0,
            );
            if (!visible.length) return null;
            return (
              <section key={section.title} className="plan-section">
                <h2>{section.title}</h2>
                {visible.map((p) => {
                  const step = steps.get(p.stepId);
                  return step ? <StepCard key={p.stepId} plan={p} step={step} me={me} target={target} /> : null;
                })}
              </section>
            );
          })}
          <p className="disclaimer">
            Los agents tienen que estar preparados; commanders y heroes, desbloqueados; y las technologies, investigadas. El asistente muestra lo que <em>puede</em> pasar.
          </p>
        </>
      )}

      {needsTarget && !target && rivals.length > 0 && <p className="empty">Elegí a quién atacás para ver la secuencia.</p>}
    </div>
  );
}
