import { isLeader } from '../../content';
import type { GameState, LeaderState, Update } from '../../game';
import { useI18n } from '../../i18n';
import type { Faction, FactionAbility } from '../../types';
import { Player } from './common';

interface Props {
  game: GameState;
  update: Update;
  /** Facciones de la mesa, con todos sus componentes. */
  players: Faction[];
}

/** Estado siguiente al tocar: commander bloqueado ↔ desbloqueado; hero bloqueado → desbloqueado → purgado → bloqueado. */
function nextState(ability: FactionAbility, state: LeaderState | undefined): LeaderState | undefined {
  if (!state) return 'unlocked';
  if (state === 'unlocked' && ability.kind === 'hero') return 'purged';
  return undefined;
}

/** Tarjeta de Partida: qué commanders y heroes desbloqueó cada jugador (y qué heroes ya se purgaron). */
export function LeaderTracker({ game, update, players }: Props) {
  const { t } = useI18n();
  const withLeaders = players.filter((f) => f.abilities.some(isLeader));
  if (!withLeaders.length) return null;

  const toggle = (factionId: string, ability: FactionAbility) =>
    update((g) => {
      const mine = { ...g.leaders[factionId] };
      const next = nextState(ability, mine[ability.id]);
      if (next) mine[ability.id] = next;
      else delete mine[ability.id];
      return { leaders: { ...g.leaders, [factionId]: mine } };
    });

  return (
    <section className="card leaders">
      <h2>{t.leaders.title}</h2>
      <p className="muted small">{t.leaders.hint}</p>

      <div className="segmented wrap" role="radiogroup" aria-label={t.leaders.title}>
        {(['tracked', 'all'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={game.leaderMode === mode}
            className={game.leaderMode === mode ? 'active' : ''}
            onClick={() => update({ leaderMode: mode })}
          >
            {mode === 'all' ? t.leaders.modeAll : t.leaders.modeTracked}
          </button>
        ))}
      </div>

      <ul className="leader-players">
        {withLeaders.map((f) => (
          <li key={f.id}>
            <Player game={game} faction={f} />
            {f.abilities.filter(isLeader).map((a) => {
              const state = game.leaders[f.id]?.[a.id];
              const active = state === 'purged' ? false : game.leaderMode === 'all' || state === 'unlocked';
              return (
                <button
                  key={a.id}
                  type="button"
                  className={`leader-row${state ? ` ${state}` : ''}${active ? ' active' : ''}`}
                  aria-pressed={!!state}
                  onClick={() => toggle(f.id, a)}
                >
                  <span className="leader-head">
                    <span className="leader-kind">{a.kind === 'hero' ? t.leaders.hero : t.leaders.commander}</span>
                    <strong>{a.name}</strong>
                    <span className="leader-state">{state === 'purged' ? t.leaders.purged : state === 'unlocked' ? `✓ ${t.leaders.unlocked}` : `🔒 ${t.leaders.locked}`}</span>
                  </span>
                  {a.unlock && !state && <span className="muted small">{t.leaders.unlockWhen(a.unlock)}</span>}
                </button>
              );
            })}
          </li>
        ))}
      </ul>
      <p className="muted small">{t.leaders.tapHint}</p>
    </section>
  );
}
