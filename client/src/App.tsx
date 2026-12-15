import { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import { FactionPicker } from './components/FactionPicker';
import { FactionSummary } from './components/FactionSummary';
import { RuleBook } from './components/RuleBook';
import { buildInteractions, readSelection, stepTitles, writeSelection } from './lib';
import type { Faction, RuleChapter } from './types';

type Tab = 'rules' | 'factions';

export default function App() {
  const [rules, setRules] = useState<RuleChapter[] | null>(null);
  const [factions, setFactions] = useState<Faction[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>(readSelection);
  const [query, setQuery] = useState('');
  const [onlyInteractions, setOnlyInteractions] = useState(false);
  const [tab, setTab] = useState<Tab>('rules');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    Promise.all([api.rules(), api.factions()])
      .then(([r, f]) => {
        setRules(r);
        setFactions(f);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  useEffect(() => writeSelection(selected), [selected]);

  // Respeta el orden de la lista de facciones, no el orden en que se tocaron.
  const selectedFactions = useMemo(
    () => (factions ?? []).filter((f) => selected.includes(f.id)),
    [factions, selected],
  );
  const interactions = useMemo(() => buildInteractions(selectedFactions), [selectedFactions]);
  const titles = useMemo(() => stepTitles(rules ?? []), [rules]);

  const chapterCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const chapter of rules ?? []) {
      counts.set(
        chapter.id,
        chapter.steps.reduce((n, s) => n + (interactions.get(s.id)?.length ?? 0), 0),
      );
    }
    return counts;
  }, [rules, interactions]);

  const toggle = (id: string) =>
    setSelected((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const goTo = (stepId: string) => {
    setTab('rules');
    setQuery('');
    setOnlyInteractions(false);
    // Esperar a que el reglamento se renderice antes de scrollear.
    requestAnimationFrame(() => {
      const el = document.getElementById(stepId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el?.classList.add('flash');
      setTimeout(() => el?.classList.remove('flash'), 1600);
    });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Sin permiso de portapapeles: la URL ya está en la barra del navegador.
    }
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo" aria-hidden>⬢</span>
          <div>
            <h1>TI4 Rules Lawyer</h1>
            <p>Reglamento vivo de Twilight Imperium 4</p>
          </div>
        </div>
        <div className="tools">
          <input
            type="search"
            placeholder="Buscar regla o habilidad…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Buscar"
          />
          <label className="toggle">
            <input
              type="checkbox"
              checked={onlyInteractions}
              onChange={(e) => setOnlyInteractions(e.target.checked)}
            />
            Sólo interacciones
          </label>
          <button type="button" className="btn" onClick={copyLink} disabled={!selected.length}>
            {copied ? '¡Copiado!' : 'Copiar link de la mesa'}
          </button>
        </div>
      </header>

      {error && <p className="error">No se pudo cargar el reglamento: {error}</p>}
      {!error && (!rules || !factions) && <p className="empty">Cargando…</p>}

      {rules && factions && (
        <div className="layout">
          <aside className="sidebar">
            <FactionPicker
              factions={factions}
              selected={selected}
              onToggle={toggle}
              onClear={() => setSelected([])}
            />
            <nav className="toc" aria-label="Índice">
              <h2>Índice</h2>
              {rules.map((c) => (
                <a
                  key={c.id}
                  href={`#chapter-${c.id}`}
                  onClick={() => setTab('rules')}
                >
                  {c.title}
                  {(chapterCounts.get(c.id) ?? 0) > 0 && (
                    <span className="hit-badge">{chapterCounts.get(c.id)}</span>
                  )}
                </a>
              ))}
            </nav>
          </aside>

          <main className="content">
            <div className="tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'rules'}
                className={tab === 'rules' ? 'active' : ''}
                onClick={() => setTab('rules')}
              >
                Reglamento
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'factions'}
                className={tab === 'factions' ? 'active' : ''}
                onClick={() => setTab('factions')}
              >
                Facciones en juego ({selectedFactions.length})
              </button>
            </div>

            {tab === 'rules' ? (
              <RuleBook
                rules={rules}
                interactions={interactions}
                query={query}
                onlyInteractions={onlyInteractions}
              />
            ) : (
              <FactionSummary factions={selectedFactions} titles={titles} onGoTo={goTo} />
            )}
          </main>
        </div>
      )}

      <footer className="footer">
        <span>v{__APP_VERSION__}</span>
        <span>
          Resumen no oficial hecho por fans. Twilight Imperium es marca de Fantasy Flight Games; ante la duda,
          consultá el Living Rules Reference.
        </span>
      </footer>
    </div>
  );
}
