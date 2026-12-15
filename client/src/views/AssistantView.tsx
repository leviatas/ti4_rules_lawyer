import { useMemo, useState, type CSSProperties } from 'react';
import { ACTION_KINDS, STRATEGY_CARDS, buildPlan, countEffects, type ActionKind, type StepPlan } from '../assistant';
import { FactionChoice } from '../components/FactionPicker';
import { InteractionCallout } from '../components/InteractionCallout';
import { useI18n } from '../i18n';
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
  const { t } = useI18n();
  const total = plan.mine.length + plan.theirs.length + plan.others.length + plan.promissory.length;
  if (total === 0) {
    return (
      <div className="plan-step empty-step">
        <span>{step.title}</span>
        <span className="muted">{t.assistant.noEffects}</span>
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
        <summary>{t.assistant.seeRule}</summary>
        {step.text.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </details>
      <Group title={t.assistant.mine(me.shortName)} color={me.color} items={plan.mine} showFaction={false} />
      {target && <Group title={target.shortName} color={target.color} items={plan.theirs} showFaction={false} />}
      <Group title={target ? t.assistant.thirdParties : t.assistant.restOfTable} items={plan.others} showFaction />
      <Group title={t.assistant.pnMayAppear} items={plan.promissory} showFaction />
    </article>
  );
}

export function AssistantView({ table, me, rules, state, setState, onGoToGame }: Props) {
  const { t } = useI18n();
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
          <h2>{t.assistant.whoAreYou}</h2>
          <p className="muted">{t.assistant.needMe}</p>
          <button type="button" className="btn" onClick={onGoToGame}>
            {t.goToGame}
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
          t,
        });
  const totals = plan ? countEffects(plan) : null;

  return (
    <div className="view assistant">
      <section className="card">
        <h2>{t.whatToDo}</h2>
        <div className="segmented wrap" role="radiogroup" aria-label={t.assistant.actionType}>
          {ACTION_KINDS.map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={state.kind === k}
              className={state.kind === k ? 'active' : ''}
              onClick={() => setState({ kind: k })}
            >
              {t.actions[k]}
            </button>
          ))}
        </div>

        {(state.kind === 'attack' || state.kind === 'move') && (
          <>
            <h3 className="field-label">{state.kind === 'attack' ? t.assistant.whoAttack : t.assistant.nearby}</h3>
            {rivals.length ? (
              <FactionChoice
                factions={rivals}
                value={target?.id ?? null}
                onChange={(id) => setState({ target: id })}
                allowNone={state.kind === 'move'}
                noneLabel={t.assistant.nobody}
              />
            ) : (
              <p className="muted">{t.assistant.noRivals}</p>
            )}
          </>
        )}

        {state.kind === 'attack' && (
          <div className="toggles">
            <label className="toggle">
              <input type="checkbox" checked={state.spaceCombat} onChange={(e) => setState({ spaceCombat: e.target.checked })} />
              {t.assistant.spaceCombat}
            </label>
            <label className="toggle">
              <input type="checkbox" checked={state.invasion} onChange={(e) => setState({ invasion: e.target.checked })} />
              {t.assistant.invade}
            </label>
          </div>
        )}

        {state.kind === 'strategy' && (
          <>
            <h3 className="field-label">{t.assistant.whichCard}</h3>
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
              <strong>{totals.mine}</strong> {t.assistant.sumMine}
            </span>
            {target && (
              <span>
                <strong>{totals.theirs}</strong> {t.assistant.sumTheirs(target.shortName)}
              </span>
            )}
            <span>
              <strong>{totals.others}</strong> {t.assistant.sumOthers}
            </span>
            <span>
              <strong>{totals.promissory}</strong> {t.assistant.sumPn}
            </span>
            <label className="toggle small">
              <input type="checkbox" checked={hideEmpty} onChange={(e) => setHideEmpty(e.target.checked)} />
              {t.assistant.hideEmpty}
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
            {t.assistant.disclaimer[0]}
            <em>{t.assistant.disclaimer[1]}</em>
            {t.assistant.disclaimer[2]}
          </p>
        </>
      )}

      {needsTarget && !target && rivals.length > 0 && <p className="empty">{t.assistant.pickTarget}</p>}
    </div>
  );
}
