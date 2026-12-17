import { useEffect, type CSSProperties } from 'react';
import { PHASES, type GameState, type Update } from '../../game';
import { TECH_COLORS, TECH_COLOR_HEX, isGained, phasesOf } from '../../content';
import { useI18n } from '../../i18n';
import { KIND_LABEL } from '../../lib';
import type { Faction, TechColor, Technology } from '../../types';
import { TechIcon } from '../TechIcon';

interface Props {
  faction: Faction;
  game: GameState;
  update: Update;
  techs: Technology[];
  onClose: () => void;
}

const PHASE_LABEL = new Map(PHASES.map((p) => [p.id, p.label]));

/** Fases donde se dispara el efecto, como etiquetas chicas. */
function PhaseTags({ appliesTo }: { appliesTo: string[] }) {
  const { t } = useI18n();
  const phases = phasesOf(appliesTo);
  return (
    <span className="phase-tags">
      {phases.length ? phases.map((p) => <span key={p}>{PHASE_LABEL.get(p)}</span>) : <span>{t.techs.general}</span>}
    </span>
  );
}

/** Lista para marcar las technologies que tiene un jugador. Tocar agrega o saca. */
export function TechPicker({ faction, game, update, techs, onClose }: Props) {
  const { t } = useI18n();
  const owned = game.techs[faction.id] ?? [];
  const own = game.techMode === 'tracked' ? faction.abilities.filter(isGained) : [];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const toggle = (id: string) =>
    update((g) => {
      const cur = g.techs[faction.id] ?? [];
      return { techs: { ...g.techs, [faction.id]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] } };
    });

  const row = (id: string, name: string, appliesTo: string[], color: string, extra?: string, prereqs: TechColor[] = []) => {
    const on = owned.includes(id);
    return (
      <li key={id}>
        <button type="button" className={`tech-row${on ? ' on' : ''}`} aria-pressed={on} onClick={() => toggle(id)}>
          <span className="tech-check" aria-hidden>
            {on ? '✓' : ''}
          </span>
          <span className="tech-color" style={{ background: color }} aria-hidden />
          <span className="tech-name">
            {name}
            {extra && <span className="muted small"> · {extra}</span>}
            {prereqs.length > 0 && (
              <span className="prereqs" title={prereqs.join(', ')}>
                {prereqs.map((c, i) => (
                  <TechIcon key={i} color={c} size={13} />
                ))}
              </span>
            )}
          </span>
          <PhaseTags appliesTo={appliesTo} />
        </button>
      </li>
    );
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal sheet"
        role="dialog"
        aria-modal="true"
        aria-label={t.techs.addFor(faction.shortName)}
        style={{ '--player': faction.color } as CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{t.techs.addFor(faction.shortName)}</h2>
        <div className="sheet-body">
          {own.length > 0 && (
            <>
              <h3 className="field-label">{t.techs.ofFaction}</h3>
              <ul className="tech-list">
                {own.map((a) => row(a.id, a.name, a.appliesTo, faction.color, KIND_LABEL[a.kind]))}
              </ul>
            </>
          )}
          {TECH_COLORS.map((color) => {
            const list = techs.filter((tech) => tech.color === color);
            if (!list.length) return null;
            return (
              <div key={color}>
                <h3 className="field-label">
                  {color !== 'unit' && <TechIcon color={color} size={16} />} {color === 'unit' ? 'Unit upgrades' : color[0].toUpperCase() + color.slice(1)}
                </h3>
                <ul className="tech-list">
                  {list.map((tech) =>
                    row(tech.id, tech.name, tech.appliesTo, TECH_COLOR_HEX[tech.color], undefined, tech.prereqs),
                  )}
                </ul>
              </div>
            );
          })}
        </div>
        <button type="button" className="btn full" onClick={onClose}>
          {t.techs.done}
        </button>
      </div>
    </div>
  );
}
