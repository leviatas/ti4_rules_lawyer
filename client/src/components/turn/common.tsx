import type { CSSProperties, ReactNode } from 'react';
import { STRATEGY_CARDS } from '../../assistant';
import { PLAYER_COLORS, type GameState, type Update } from '../../game';
import type { Faction } from '../../types';
import { FactionIcon } from '../TechIcon';

/** Lo que reciben todos los paneles del turnero. */
export interface TurnProps {
  game: GameState;
  update: Update;
  /** Facciones de la mesa por id. */
  byId: Map<string, Faction>;
}

/** Color del jugador en la mesa (el de plástico si lo eligieron; si no, el de la facción). */
export function colorOf(game: GameState, faction: Faction | undefined): string {
  if (!faction) return 'var(--muted)';
  const c = game.colors[faction.id];
  return c ? PLAYER_COLORS[c] : faction.color;
}

export function nameOf(byId: Map<string, Faction>, id: string | null | undefined): string {
  return (id && byId.get(id)?.shortName) || '—';
}

export function cardName(card: number): string {
  return STRATEGY_CARDS[card - 1]?.label.split(' · ')[1] ?? String(card);
}

export function Player({ game, faction, children }: { game: GameState; faction: Faction | undefined; children?: ReactNode }) {
  return (
    <span className="player" style={{ '--player': colorOf(game, faction) } as CSSProperties}>
      <FactionIcon id={faction?.id} className="player-dot" />
      {faction?.shortName ?? '—'}
      {children}
    </span>
  );
}
