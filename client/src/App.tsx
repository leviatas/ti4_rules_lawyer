import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from './api';
import { STRATEGY_CARDS, type ActionKind } from './assistant';
import { isBlankGame, useGame } from './game';
import { LANGS, useI18n, type Lang } from './i18n';
import { buildInteractions, flashTo, readInvite, stepIndex, writeUrl } from './lib';
import { activeExpansions, factionsFor, hasExpansion, inPlay, rulesFor, techsFor } from './content';
import type { Faction, RuleChapter, SystemTile, Technology, TwilightContent } from './types';
import { AssistantView, type AssistantState } from './views/AssistantView';
import { FactionsView } from './views/FactionsView';
import { GameView } from './views/GameView';
import { currentName } from './draft';
import { EVERYONE, MapView, isMyDraftTurn, useDraftTurnAlert, useDrafter } from './views/MapView';
import { isMyTfTurn } from './views/TwilightDraft';
import type { ShareProps } from './components/turn/SharePanel';
import { RulesView } from './views/RulesView';

type Tab = 'game' | 'map' | 'assist' | 'rules' | 'factions';

const TABS: { id: Tab; icon: string }[] = [
  { id: 'game', icon: '⬢' },
  { id: 'map', icon: '⬡' },
  { id: 'assist', icon: '⚔' },
  { id: 'rules', icon: '☰' },
  { id: 'factions', icon: '◎' },
];

export default function App() {
  const { lang, setLang, t } = useI18n();
  const [rules, setRules] = useState<RuleChapter[] | null>(null);
  const [factions, setFactions] = useState<Faction[] | null>(null);
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [tiles, setTiles] = useState<SystemTile[]>([]);
  const [twilight, setTwilight] = useState<TwilightContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('game');
  const { game, update, undo, canUndo, clearUndo, room, isCreator, hasCreator, create, join, leave } = useGame();
  const [drafter, setDrafter] = useDrafter();
  // Si le cambiaron el nombre al jugador de este dispositivo, sigue siendo él con el nombre nuevo.
  const renamedTo = drafter && drafter !== EVERYONE ? currentName(game.twilight ?? game.draft ?? { players: [] }, drafter) : drafter;
  useEffect(() => {
    if (renamedTo !== drafter) setDrafter(renamedTo);
  }, [renamedTo, drafter, setDrafter]);
  const myDraftTurn = isMyDraftTurn(game.draft, drafter) || isMyTfTurn(game.twilight, drafter);
  const draftMoves = (game.draft?.picks.length ?? 0) + (game.twilight ? game.twilight.picks.length + game.twilight.placements.length : 0);
  useDraftTurnAlert(myDraftTurn, draftMoves, t.map.yourTurn, t.map.notifyBody);
  const selected = game.factions;
  // Invitación a una partida compartida que llegó por link (?p=…), hasta que se acepte o se descarte.
  const [invite, setInvite] = useState<string | null>(readInvite);
  const [assistant, setAssistant] = useState<AssistantState>({
    kind: 'attack',
    target: null,
    spaceCombat: true,
    invasion: true,
    card: 'card.leadership',
  });

  // Contenido según las expansiones elegidas.
  const enabled = useMemo(() => activeExpansions(game.expansions), [game.expansions]);
  const available = useMemo(() => factionsFor(factions ?? [], enabled), [factions, enabled]);
  const visibleRules = useMemo(() => (rules ? rulesFor(rules, enabled) : null), [rules, enabled]);
  const techs = useMemo(() => techsFor(technologies, enabled), [technologies, enabled]);
  const techById = useMemo(() => new Map(techs.map((tech) => [tech.id, tech])), [techs]);
  const activeTiles = useMemo(() => tiles.filter((tile) => hasExpansion(enabled, tile.expansion)), [tiles, enabled]);
  // Respeta el orden de la lista de facciones, no el orden en que se tocaron.
  const table = useMemo(() => available.filter((f) => selected.includes(f.id)), [available, selected]);
  // La mesa como está en la partida: con las technologies que tiene cada uno.
  const playing = useMemo(() => table.map((f) => inPlay(f, game, techById)), [table, game, techById]);
  const interactions = useMemo(() => buildInteractions(playing, t), [playing, t]);
  const steps = useMemo(() => stepIndex(visibleRules ?? []), [visibleRules]);
  const me = playing.find((f) => f.id === game.me) ?? null;
  const tableIds = table.map((f) => f.id).join();

  // Al cambiar de idioma se vuelve a pedir el contenido; mientras tanto queda el anterior.
  useEffect(() => {
    let cancelled = false;
    Promise.all([api.rules(lang), api.factions(lang), api.technologies(lang), api.twilight(lang)])
      .then(([r, f, tech, tf]) => {
        if (cancelled) return;
        setRules(r);
        setFactions(f);
        setTechnologies(tech);
        setTwilight(tf);
        setError(null);
      })
      .catch((e: unknown) => {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e));
      });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const roomCode = room?.code ?? null;
  const pendingInvite = invite && invite !== roomCode ? invite : null;
  // Los sistemas del mapa no dependen del idioma: se piden una vez.
  useEffect(() => {
    api.tiles().then(setTiles, (e: unknown) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  // Link de invitación: si este dispositivo ya estaba en otra partida compartida (que sigue en el server) o
  // no tiene nada cargado, se une directo, así no se ve la partida anterior. Si tiene una partida propia
  // sin compartir, se pregunta antes de reemplazarla (tarjeta de invitación).
  const [joining, setJoining] = useState<string | null>(null);
  const tried = useRef(new Set<string>());
  const blank = isBlankGame(game);
  useEffect(() => {
    if (!pendingInvite || tried.current.has(pendingInvite) || !(roomCode || blank)) return;
    tried.current.add(pendingInvite);
    setJoining(pendingInvite);
    join(pendingInvite)
      .then((ok) => {
        if (ok) setInvite(null);
      })
      .catch(() => {
        // Sin red: queda la tarjeta de invitación para reintentar.
      })
      .finally(() => setJoining(null));
  }, [pendingInvite, roomCode, blank, join]);

  useEffect(() => {
    writeUrl(selected, roomCode ?? pendingInvite);
  }, [selected, roomCode, pendingInvite]);

  // Si una facción sale de la mesa (o se apaga su expansión), deja de ser "yo", speaker o rival.
  useEffect(() => {
    if (!factions) return;
    const ids = tableIds.split(',');
    if (game.me && !ids.includes(game.me)) update({ me: null });
    if (game.speaker && !ids.includes(game.speaker)) update({ speaker: null });
    if (assistant.target && !ids.includes(assistant.target)) setAssistant((a) => ({ ...a, target: null }));
  }, [factions, tableIds, game.me, game.speaker, assistant.target, update]);

  // Los lugares del turnero siguen a la mesa: se conserva el orden y se suman al final las nuevas.
  useEffect(() => {
    if (!factions) return;
    const ids = tableIds ? tableIds.split(',') : [];
    const seats = [...game.seats.filter((id) => ids.includes(id)), ...ids.filter((id) => !game.seats.includes(id))];
    if (seats.join() !== game.seats.join()) update({ seats });
  }, [factions, tableIds, game.seats, update]);

  // Llave en bloque a propósito: en Chrome nuevo scrollTo devuelve una Promise y
  // React la tomaría como función de limpieza del efecto.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tab]);


  const toggle = (id: string) =>
    update((g) => ({ factions: g.factions.includes(id) ? g.factions.filter((x) => x !== id) : [...g.factions, id] }));

  /** Abre el asistente; desde el turnero, como la facción que tiene el turno. */
  const act = (kind: ActionKind, faction?: string, card?: number) => {
    if (faction) update({ me: faction });
    const cardId = card ? STRATEGY_CARDS[card - 1]?.id : undefined;
    setAssistant((a) => ({ ...a, kind, ...(cardId ? { card: cardId } : {}) }));
    setTab('assist');
  };

  const share: ShareProps = {
    room,
    isCreator,
    hasCreator,
    create,
    join: async (code) => {
      const ok = await join(code);
      if (ok) setInvite(null);
      return ok;
    },
    leave: () => {
      leave();
      setInvite(null);
    },
    invite: pendingInvite,
    dismissInvite: () => setInvite(null),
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
        <div className="topbar-actions">
          <button type="button" className="table-pill" onClick={() => setTab('game')} style={me ? { borderColor: me.color } : undefined}>
            {me ? me.shortName : t.noFaction} · R{game.round}
          </button>
          <select className="lang-select" value={lang} onChange={(e) => setLang(e.target.value as Lang)} aria-label={t.language} title={t.language}>
            {LANGS.map((l) => (
              <option key={l.id} value={l.id} aria-label={l.name}>
                {l.short}
              </option>
            ))}
          </select>
        </div>
      </header>

      <nav className="tabbar" aria-label={t.sections}>
        {TABS.map((item) => (
          <button key={item.id} type="button" className={tab === item.id ? 'active' : ''} aria-current={tab === item.id ? 'page' : undefined} onClick={() => setTab(item.id)}>
            <span className="tab-icon" aria-hidden>
              {item.icon}
              {item.id === 'map' && myDraftTurn && <span className="tab-alert" />}
            </span>
            <span className="tab-label">{t.tabs[item.id]}</span>
          </button>
        ))}
      </nav>

      <main className="content">
        {error && <p className="error">{t.loadError(error)}</p>}
        {!error && (!visibleRules || !factions) && <p className="empty">{t.loading}</p>}
        {joining && <p className="empty">{t.share.joining(joining)}</p>}

        {!joining && visibleRules && factions && tab === 'game' && (
          <GameView
            factions={available}
            table={playing}
            fullTable={table}
            techs={techs}
            selected={selected}
            onToggleFaction={toggle}
            rules={visibleRules}
            interactions={interactions}
            game={game}
            update={update}
            undo={undo}
            canUndo={canUndo}
            clearUndo={clearUndo}
            onAct={act}
            share={share}
          />
        )}
        {!joining && visibleRules && factions && tab === 'map' && (
          <MapView
            game={game}
            update={update}
            tiles={activeTiles}
            allTiles={tiles}
            factions={available}
            allFactions={factions}
            twilight={twilight}
            onGoToGame={() => setTab('game')}
            share={share}
            drafter={drafter}
            setDrafter={setDrafter}
          />
        )}
        {!joining && visibleRules && factions && tab === 'assist' && (
          <AssistantView
            table={playing}
            me={me}
            rules={visibleRules}
            state={assistant}
            setState={(patch) => setAssistant((a) => ({ ...a, ...patch }))}
            onGoToGame={() => setTab('game')}
          />
        )}
        {!joining && visibleRules && factions && tab === 'rules' && <RulesView rules={visibleRules} interactions={interactions} />}
        {!joining && visibleRules && factions && tab === 'factions' && (
          <FactionsView table={table} me={game.me} steps={steps} onGoTo={goToStep} onGoToGame={() => setTab('game')} />
        )}
      </main>

      <footer className="footer">
        <span>v{__APP_VERSION__}</span>
        <span>{t.footer}</span>
      </footer>
    </div>
  );
}
