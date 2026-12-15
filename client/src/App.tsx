import { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import type { ActionKind } from './assistant';
import { useGame } from './game';
import { buildInteractions, flashTo, readSelection, stepIndex, writeSelection } from './lib';
import type { Faction, RuleChapter } from './types';
import { AssistantView, type AssistantState } from './views/AssistantView';
import { FactionsView } from './views/FactionsView';
import { GameView } from './views/GameView';
import { RulesView } from './views/RulesView';

type Tab = 'game' | 'assist' | 'rules' | 'factions';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'game', label: 'Partida', icon: '⬢' },
  { id: 'assist', label: 'Acción', icon: '⚔' },
  { id: 'rules', label: 'Reglas', icon: '☰' },
  { id: 'factions', label: 'Facciones', icon: '◎' },
];

export default function App() {
  const [rules, setRules] = useState<RuleChapter[] | null>(null);
  const [factions, setFactions] = useState<Faction[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>(readSelection);
  const [tab, setTab] = useState<Tab>('game');
  const [game, update] = useGame();
  const [assistant, setAssistant] = useState<AssistantState>({
    kind: 'attack',
    target: null,
    spaceCombat: true,
    invasion: true,
    card: 'card.leadership',
  });

  useEffect(() => {
    Promise.all([api.rules(), api.factions()])
      .then(([r, f]) => {
        setRules(r);
        setFactions(f);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  useEffect(() => {
    writeSelection(selected);
  }, [selected]);

  // Si sacan de la mesa a una facción, deja de ser "yo", speaker o rival.
  useEffect(() => {
    if (game.me && !selected.includes(game.me)) update({ me: null });
    if (game.speaker && !selected.includes(game.speaker)) update({ speaker: null });
    if (assistant.target && !selected.includes(assistant.target)) setAssistant((a) => ({ ...a, target: null }));
  }, [selected, game.me, game.speaker, assistant.target, update]);

  // Llave en bloque a propósito: en Chrome nuevo scrollTo devuelve una Promise y
  // React la tomaría como función de limpieza del efecto.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tab]);

  // Respeta el orden de la lista de facciones, no el orden en que se tocaron.
  const table = useMemo(() => (factions ?? []).filter((f) => selected.includes(f.id)), [factions, selected]);
  const interactions = useMemo(() => buildInteractions(table), [table]);
  const steps = useMemo(() => stepIndex(rules ?? []), [rules]);
  const me = table.find((f) => f.id === game.me) ?? null;

  const toggle = (id: string) =>
    setSelected((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const act = (kind: ActionKind) => {
    setAssistant((a) => ({ ...a, kind }));
    setTab('assist');
  };

  const goToStep = (stepId: string) => {
    setTab('rules');
    setTimeout(() => flashTo(stepId), 50);
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo" aria-hidden>
            ⬢
          </span>
          <h1>TI4 Rules Lawyer</h1>
        </div>
        <button type="button" className="table-pill" onClick={() => setTab('game')} style={me ? { borderColor: me.color } : undefined}>
          {me ? me.shortName : 'Sin facción'} · R{game.round}
        </button>
      </header>

      <nav className="tabbar" aria-label="Secciones">
        {TABS.map((t) => (
          <button key={t.id} type="button" className={tab === t.id ? 'active' : ''} aria-current={tab === t.id ? 'page' : undefined} onClick={() => setTab(t.id)}>
            <span className="tab-icon" aria-hidden>
              {t.icon}
            </span>
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </nav>

      <main className="content">
        {error && <p className="error">No se pudo cargar el reglamento: {error}</p>}
        {!error && (!rules || !factions) && <p className="empty">Cargando…</p>}

        {rules && factions && tab === 'game' && (
          <GameView
            factions={factions}
            table={table}
            selected={selected}
            onToggleFaction={toggle}
            rules={rules}
            interactions={interactions}
            game={game}
            update={update}
            onAct={act}
          />
        )}
        {rules && factions && tab === 'assist' && (
          <AssistantView
            table={table}
            me={me}
            rules={rules}
            state={assistant}
            setState={(patch) => setAssistant((a) => ({ ...a, ...patch }))}
            onGoToGame={() => setTab('game')}
          />
        )}
        {rules && factions && tab === 'rules' && <RulesView rules={rules} interactions={interactions} />}
        {rules && factions && tab === 'factions' && (
          <FactionsView table={table} me={game.me} steps={steps} onGoTo={goToStep} onGoToGame={() => setTab('game')} />
        )}
      </main>

      <footer className="footer">
        <span>v{__APP_VERSION__}</span>
        <span>Resumen no oficial hecho por fans. Twilight Imperium es marca de Fantasy Flight Games; ante la duda, consultá el Living Rules Reference.</span>
      </footer>
    </div>
  );
}
