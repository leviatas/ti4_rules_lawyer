import { useState } from 'react';
import { RuleBook } from '../components/RuleBook';
import { flashTo } from '../lib';
import type { Interaction, RuleChapter } from '../types';

interface Props {
  rules: RuleChapter[];
  interactions: Map<string, Interaction[]>;
}

export function RulesView({ rules, interactions }: Props) {
  const [query, setQuery] = useState('');
  const [onlyInteractions, setOnlyInteractions] = useState(false);

  const count = (c: RuleChapter) => c.steps.reduce((n, s) => n + (interactions.get(s.id)?.length ?? 0), 0);

  return (
    <div className="view rules">
      <div className="rules-tools">
        <input type="search" placeholder="Buscar regla o efecto…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar" />
        <label className="toggle">
          <input type="checkbox" checked={onlyInteractions} onChange={(e) => setOnlyInteractions(e.target.checked)} />
          Sólo pasos con efectos de la mesa
        </label>
        <nav className="chapter-chips" aria-label="Capítulos">
          {rules.map((c) => (
            <button key={c.id} type="button" className="chip" onClick={() => flashTo(`chapter-${c.id}`)}>
              {c.title}
              {count(c) > 0 && <span className="hit-badge">{count(c)}</span>}
            </button>
          ))}
        </nav>
      </div>
      <RuleBook rules={rules} interactions={interactions} query={query} onlyInteractions={onlyInteractions} />
    </div>
  );
}
