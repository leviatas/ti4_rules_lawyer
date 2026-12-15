import { useI18n } from '../../i18n';
import { initiativeOrder } from '../../turns';
import type { RuleChapter } from '../../types';
import { nameOf, type TurnProps } from './common';

interface Props extends TurnProps {
  rules: RuleChapter[];
  onAdvance: () => void;
}

/** Los pasos de la status phase (del reglamento, en el idioma elegido) como lista para tildar. */
export function StatusPanel({ game, update, byId, rules, onAdvance }: Props) {
  const { t } = useI18n();
  const steps = rules.find((c) => c.id === 'status')?.steps ?? [];
  const toggle = (id: string) =>
    update((g) => ({ statusDone: g.statusDone.includes(id) ? g.statusDone.filter((s) => s !== id) : [...g.statusDone, id] }));

  return (
    <section className="card turn-panel">
      <p className="muted small">
        {t.turn.scoringOrder} <strong>{initiativeOrder(game).map((id) => nameOf(byId, id)).join(' → ')}</strong>
      </p>
      <ul className="checklist">
        {steps.map((s) => (
          <li key={s.id}>
            <label className="toggle">
              <input type="checkbox" checked={game.statusDone.includes(s.id)} onChange={() => toggle(s.id)} />
              <span>
                <strong>{s.title}</strong>
                <span className="muted small block">{s.text[0]}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <button type="button" className="btn big full" onClick={onAdvance}>
        {game.custodians ? t.turn.goAgenda : t.turn.nextRound}
      </button>
    </section>
  );
}
