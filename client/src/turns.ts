import { NEW_AGENDA, currentPicker, type AgendaKind, type GameState } from './game';

// Reglas del turnero, como funciones puras sobre GameState. Las que cambian el
// estado devuelven un parche para useGame().update.

export const CARD_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8];
const NAALU = 'naalu';
const ARGENT = 'argent';
const NEKRO = 'nekro';

export function cardsOf(g: GameState, faction: string): number[] {
  return g.picks.filter((p) => p.faction === faction).map((p) => p.card).sort((a, b) => a - b);
}

export function ownerOf(g: GameState, card: number): string | null {
  return g.picks.find((p) => p.card === card)?.faction ?? null;
}

/** Quién tiene el "0" de Naalu: si nadie lo cambió, Naalu (si está en la mesa). '' = nadie. */
export function zeroHolder(g: GameState): string | null {
  if (g.zero !== null) return g.zero || null;
  return g.seats.includes(NAALU) ? NAALU : null;
}

export function initiativeOf(g: GameState, faction: string): number {
  if (zeroHolder(g) === faction && g.picks.length) return 0;
  const cards = cardsOf(g, faction);
  return cards.length ? cards[0] : 99;
}

/** Orden de juego de la ronda: por iniciativa; sin cartas, por la mesa. */
export function initiativeOrder(g: GameState): string[] {
  return [...g.seats].sort((a, b) => initiativeOf(g, a) - initiativeOf(g, b));
}

// ───── Strategy phase

export function pickCard(card: number) {
  return (g: GameState): Partial<GameState> => {
    const faction = currentPicker(g);
    if (!faction || g.picks.some((p) => p.card === card)) return {};
    return {
      picks: [...g.picks, { faction, card, tg: g.bonusTg[card] ?? 0 }],
      bonusTg: { ...g.bonusTg, [card]: 0 },
    };
  };
}

/** Intercambia los dueños de dos cartas (Quantum Datahub Node, Imperial Arbiter…). */
export function swapCards(a: number, b: number) {
  return (g: GameState): Partial<GameState> => {
    const ownerA = ownerOf(g, a);
    const ownerB = ownerOf(g, b);
    return {
      picks: g.picks.map((p) =>
        p.card === a && ownerB ? { ...p, faction: ownerB } : p.card === b && ownerA ? { ...p, faction: ownerA } : p,
      ),
    };
  };
}

export function strategyDone(g: GameState): boolean {
  return g.seats.length > 0 && currentPicker(g) === null;
}

// ───── Action phase

export function canPass(g: GameState, faction: string): boolean {
  return cardsOf(g, faction).every((c) => g.used.includes(c));
}

function nextActive(g: GameState, from: string | null, passed: string[]): string | null {
  const order = initiativeOrder(g);
  const start = from ? order.indexOf(from) : -1;
  for (let i = 1; i <= order.length; i++) {
    const f = order[(start + i + order.length) % order.length];
    if (!passed.includes(f)) return f;
  }
  return null;
}

export type TurnAction = { kind: 'strategic'; card: number } | { kind: 'tactical' } | { kind: 'pass' };

export function takeAction(action: TurnAction) {
  return (g: GameState): Partial<GameState> => {
    const me = g.active;
    if (!me) return {};
    const used = action.kind === 'strategic' ? [...g.used, action.card] : g.used;
    const passed = action.kind === 'pass' ? [...g.passed, me] : g.passed;
    return { used, passed, active: nextActive(g, me, passed) };
  };
}

export function actionDone(g: GameState): boolean {
  return g.seats.length > 0 && g.seats.every((f) => g.passed.includes(f));
}

// ───── Cambios de fase

function newRound(g: GameState): Partial<GameState> {
  return {
    round: g.round + 1,
    phase: 'strategy',
    picks: [],
    zero: null,
    active: null,
    used: [],
    passed: [],
    statusDone: [],
    agenda: NEW_AGENDA,
  };
}

/** "Siguiente fase", con lo que pasa al cerrar cada una. */
export function advance(g: GameState): Partial<GameState> {
  switch (g.phase) {
    case 'strategy': {
      // Las cartas que nadie eligió suman 1 trade good para la próxima ronda.
      const bonusTg = { ...g.bonusTg };
      for (const card of CARD_NUMBERS) if (!ownerOf(g, card)) bonusTg[card] = (bonusTg[card] ?? 0) + 1;
      const order = initiativeOrder(g);
      return { phase: 'action', bonusTg, used: [], passed: [], active: order[0] ?? null };
    }
    case 'action':
      return { phase: 'status', active: null, statusDone: [] };
    case 'status':
      return g.custodians ? { phase: 'agenda', agenda: NEW_AGENDA } : newRound(g);
    case 'agenda':
      return newRound(g);
  }
}

/** Vuelve a empezar la fase actual (devuelve los trade goods que se llevaron). */
export function resetPhase(g: GameState): Partial<GameState> {
  switch (g.phase) {
    case 'strategy': {
      const bonusTg = { ...g.bonusTg };
      for (const p of g.picks) bonusTg[p.card] = (bonusTg[p.card] ?? 0) + p.tg;
      return { picks: [], bonusTg, zero: null };
    }
    case 'action':
      return { used: [], passed: [], active: initiativeOrder(g)[0] ?? null };
    case 'status':
      return { statusDone: [] };
    case 'agenda':
      return { agenda: { ...NEW_AGENDA, index: g.agenda.index, results: g.agenda.results } };
  }
}

// ───── Agenda phase

/** Orden de votación: desde la izquierda del speaker, el speaker último. Argent (Zeal) siempre primero. */
export function voteOrder(g: GameState): string[] {
  const { seats } = g;
  const s = seats.indexOf(g.speaker ?? '');
  const order = s < 0 ? [...seats] : [...seats.slice(s + 1), ...seats.slice(0, s + 1)];
  return order.includes(ARGENT) ? [ARGENT, ...order.filter((f) => f !== ARGENT)] : order;
}

/** Nekro (Galactic Threat) no puede votar. */
export function cannotVote(faction: string): boolean {
  return faction === NEKRO;
}

export function chooseAgendaKind(kind: AgendaKind, outcomes: string[]) {
  return (g: GameState): Partial<GameState> => ({ agenda: { ...g.agenda, kind, outcomes, votes: {} } });
}

export function tally(g: GameState): { totals: number[]; abstain: number; winners: number[] } {
  const totals = g.agenda.outcomes.map(() => 0);
  let abstain = 0;
  for (const v of Object.values(g.agenda.votes)) {
    if (v.outcome === -1) abstain++;
    else if (v.outcome !== null && v.outcome < totals.length) totals[v.outcome] += v.amount;
  }
  const max = Math.max(0, ...totals);
  const winners = max > 0 ? totals.flatMap((t, i) => (t === max ? [i] : [])) : [];
  return { totals, abstain, winners };
}

export function resolveAgenda(result: string) {
  return (g: GameState): Partial<GameState> => ({
    agenda: { ...NEW_AGENDA, index: g.agenda.index + 1, results: [...g.agenda.results, result] },
  });
}

// ───── Fin de la partida

export function leader(g: GameState): string | null {
  const reached = g.seats.filter((f) => (g.vp[f] ?? 0) >= g.goal);
  return reached.sort((a, b) => (g.vp[b] ?? 0) - (g.vp[a] ?? 0))[0] ?? null;
}

/** Ranking final: puntos y, a igualdad, iniciativa (como en la status phase). */
export function ranking(g: GameState): string[] {
  const order = initiativeOrder(g);
  return [...g.seats].sort((a, b) => (g.vp[b] ?? 0) - (g.vp[a] ?? 0) || order.indexOf(a) - order.indexOf(b));
}
