import { useState, type CSSProperties } from 'react';
import type { AgendaKind, Vote } from '../../game';
import { useI18n } from '../../i18n';
import { cannotVote, chooseAgendaKind, resolveAgenda, tally, voteOrder } from '../../turns';
import { Player, colorOf, nameOf, type TurnProps } from './common';

const KINDS: AgendaKind[] = ['forAgainst', 'player', 'planet', 'law', 'objective', 'other'];
const ADD = [1, 2, 3, 4, 6];

interface Props extends TurnProps {
  onAdvance: () => void;
}

export function AgendaPanel({ game, update, byId, onAdvance }: Props) {
  const { t } = useI18n();
  const [draft, setDraft] = useState('');
  const { agenda } = game;

  if (agenda.index >= 2) {
    return (
      <section className="card turn-panel">
        <h3 className="field-label">{t.turn.results}</h3>
        <ol className="results">
          {agenda.results.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ol>
        <button type="button" className="btn big full" onClick={onAdvance}>
          {t.turn.nextRound}
        </button>
      </section>
    );
  }

  const setAgenda = (patch: Partial<typeof agenda>) => update((g) => ({ agenda: { ...g.agenda, ...patch } }));
  const setVote = (id: string, patch: Partial<Vote>) =>
    update((g) => {
      const cur = g.agenda.votes[id] ?? { outcome: null, amount: 0 };
      return { agenda: { ...g.agenda, votes: { ...g.agenda.votes, [id]: { ...cur, ...patch } } } };
    });

  const pickKind = (kind: AgendaKind) => {
    const outcomes =
      kind === 'forAgainst'
        ? [t.turn.forOutcome, t.turn.againstOutcome]
        : kind === 'player'
          ? game.seats.map((id) => nameOf(byId, id))
          : [];
    update(chooseAgendaKind(kind, outcomes));
  };

  const addOutcome = () => {
    const name = draft.trim();
    if (!name || agenda.outcomes.includes(name)) return;
    setAgenda({ outcomes: [...agenda.outcomes, name] });
    setDraft('');
  };

  const { totals, winners } = tally(game);
  const free = agenda.kind !== null && agenda.kind !== 'forAgainst' && agenda.kind !== 'player';
  // Con empate (o sin votes) el speaker elige entre las opciones empatadas (o entre todas).
  const choices = winners.length ? winners : agenda.outcomes.map((_, i) => i);

  return (
    <section className="card turn-panel">
      <div className="turn-banner">
        <strong>{t.turn.agendaN(agenda.index + 1)}</strong>
        {agenda.results.length > 0 && <span className="muted small">1: {agenda.results[0]}</span>}
      </div>

      <ul className="checklist compact">
        {t.turn.agendaSteps.map((label, i) => (
          <li key={i}>
            <label className="toggle">
              <input
                type="checkbox"
                checked={agenda.steps.includes(i)}
                onChange={() => setAgenda({ steps: agenda.steps.includes(i) ? agenda.steps.filter((s) => s !== i) : [...agenda.steps, i] })}
              />
              {i + 1}. {label}
            </label>
          </li>
        ))}
      </ul>

      <h3 className="field-label">{t.turn.agendaKind}</h3>
      <div className="chips">
        {KINDS.map((k) => (
          <button key={k} type="button" className={`chip${agenda.kind === k ? ' active' : ''}`} aria-pressed={agenda.kind === k} onClick={() => pickKind(k)}>
            {t.turn.agendaKinds[k]}
          </button>
        ))}
      </div>

      {free && (
        <form
          className="add-outcome"
          onSubmit={(e) => {
            e.preventDefault();
            addOutcome();
          }}
        >
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={t.turn.outcomePlaceholder} aria-label={t.turn.outcomePlaceholder} />
          <button type="submit" className="btn">
            {t.turn.addOutcome}
          </button>
        </form>
      )}

      {agenda.outcomes.length > 0 && (
        <>
          <h3 className="field-label">{t.turn.voting}</h3>
          <p className="muted small">{t.turn.voteOrderHint}</p>
          <ul className="voters">
            {voteOrder(game).map((id) => {
              const f = byId.get(id);
              const v = agenda.votes[id] ?? { outcome: null, amount: 0 };
              if (cannotVote(id)) {
                return (
                  <li key={id} className="voter muted-row">
                    <Player game={game} faction={f} />
                    <span className="muted small">{t.turn.noVote}</span>
                  </li>
                );
              }
              return (
                <li key={id} className="voter" style={{ '--player': colorOf(game, f) } as CSSProperties}>
                  <div className="row-between">
                    <Player game={game} faction={f} />
                    <strong className="vote-amount">{v.outcome === -1 ? '—' : v.amount}</strong>
                  </div>
                  <div className="chips">
                    {agenda.outcomes.map((o, i) => (
                      <button key={o} type="button" className={`chip small${v.outcome === i ? ' active' : ''}`} onClick={() => setVote(id, { outcome: i })}>
                        {o}
                      </button>
                    ))}
                    <button type="button" className={`chip small${v.outcome === -1 ? ' active' : ''}`} onClick={() => setVote(id, { outcome: -1, amount: 0 })}>
                      {t.turn.abstain}
                    </button>
                  </div>
                  {v.outcome !== null && v.outcome >= 0 && (
                    <div className="vote-add">
                      {ADD.map((n) => (
                        <button key={n} type="button" className="icon-btn" onClick={() => setVote(id, { amount: v.amount + n })}>
                          +{n}
                        </button>
                      ))}
                      <button type="button" className="icon-btn wide" onClick={() => setVote(id, { amount: 0 })}>
                        {t.turn.clearVotes}
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <ul className="tally">
            {agenda.outcomes.map((o, i) => (
              <li key={o} className={winners.includes(i) ? 'lead' : ''}>
                <span>{o}</span>
                <strong>{totals[i]}</strong>
              </li>
            ))}
          </ul>
          {winners.length === 0 && <p className="muted small">{t.turn.noVotesYet}</p>}
          {winners.length > 1 && <p className="hint">{t.turn.tie}</p>}
          <div className="turn-actions">
            {choices.map((i) => (
              <button key={i} type="button" className="btn" onClick={() => update(resolveAgenda(agenda.outcomes[i]))}>
                {t.turn.resolve(agenda.outcomes[i])}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
