import { useState } from 'react';
import { TECH_COLOR_HEX, isGained } from '../../content';
import type { GameState, Update } from '../../game';
import { useI18n } from '../../i18n';
import type { Faction, Technology } from '../../types';
import { Player } from './common';
import { TechPicker } from './TechPicker';
import { TechIcon } from '../TechIcon';

interface Props {
  game: GameState;
  update: Update;
  /** Facciones de la mesa, con todos sus componentes (no sólo los conseguidos). */
  players: Faction[];
  techs: Technology[];
}

/** Tarjeta de Partida: modo de technologies de facción y lo que tiene cada jugador. */
export function TechTracker({ game, update, players, techs }: Props) {
  const { t } = useI18n();
  const [open, setOpen] = useState<string | null>(null);
  const byId = new Map(techs.map((tech) => [tech.id, tech]));
  const picking = players.find((f) => f.id === open);

  return (
    <section className="card techs">
      <h2>{t.techs.title}</h2>
      <p className="muted small">{t.techs.hint}</p>

      <h3 className="field-label">{t.techs.factionMode}</h3>
      <div className="segmented wrap" role="radiogroup" aria-label={t.techs.factionMode}>
        {(['all', 'tracked'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={game.techMode === mode}
            className={game.techMode === mode ? 'active' : ''}
            onClick={() => update({ techMode: mode })}
          >
            {mode === 'all' ? t.techs.modeAll : t.techs.modeTracked}
          </button>
        ))}
      </div>
      {game.techMode === 'tracked' && <p className="muted small">{t.techs.trackedHint}</p>}

      <ul className="tech-players">
        {players.map((f) => {
          const owned = game.techs[f.id] ?? [];
          const own = new Map(f.abilities.filter(isGained).map((a) => [a.id, a]));
          const chips = owned.flatMap((id) => {
            const tech = byId.get(id);
            if (tech) return [{ id, name: tech.name, color: TECH_COLOR_HEX[tech.color], icon: tech.color === 'unit' ? undefined : tech.color }];
            const ability = game.techMode === 'tracked' ? own.get(id) : undefined;
            return ability ? [{ id, name: ability.name, color: f.color, icon: undefined }] : [];
          });
          return (
            <li key={f.id}>
              <div className="row-between">
                <Player game={game} faction={f} />
                <button type="button" className="btn ghost small-btn" onClick={() => setOpen(f.id)}>
                  {t.techs.add}
                </button>
              </div>
              {chips.length ? (
                <div className="tech-chips">
                  {chips.map((c) => (
                    <button key={c.id} type="button" className="tech-chip" onClick={() => setOpen(f.id)}>
                      {c.icon ? <TechIcon color={c.icon} size={16} /> : <span className="tech-color" style={{ background: c.color }} aria-hidden />}
                      {c.name}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="muted small">{t.techs.noneYet}</p>
              )}
            </li>
          );
        })}
      </ul>

      {picking && <TechPicker faction={picking} game={game} update={update} techs={techs} onClose={() => setOpen(null)} />}
    </section>
  );
}
