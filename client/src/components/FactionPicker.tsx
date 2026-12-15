import type { CSSProperties } from 'react';
import type { Expansion, Faction } from '../types';

const GROUPS: { id: Expansion; label: string }[] = [
  { id: 'base', label: 'Juego base' },
  { id: 'pok', label: 'Prophecy of Kings' },
  { id: 'codex', label: 'Codex' },
];

interface Props {
  factions: Faction[];
  selected: string[];
  onToggle: (id: string) => void;
}

export function FactionPicker({ factions, selected, onToggle }: Props) {
  return (
    <div className="picker">
      {GROUPS.map((group) => {
        const list = factions.filter((f) => f.expansion === group.id);
        if (!list.length) return null;
        return (
          <div key={group.id} className="picker-group">
            <h4>{group.label}</h4>
            <div className="chips">
              {list.map((f) => {
                const active = selected.includes(f.id);
                return (
                  <button
                    key={f.id}
                    type="button"
                    className={`chip${active ? ' active' : ''}`}
                    style={{ '--faction': f.color } as CSSProperties}
                    aria-pressed={active}
                    title={f.name}
                    onClick={() => onToggle(f.id)}
                  >
                    <span className="dot" />
                    {f.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Fila de chips para elegir UNA facción de la mesa (mi facción, rival, speaker). */
export function FactionChoice({
  factions,
  value,
  onChange,
  allowNone,
  noneLabel = 'Ninguna',
}: {
  factions: Faction[];
  value: string | null;
  onChange: (id: string | null) => void;
  allowNone?: boolean;
  noneLabel?: string;
}) {
  return (
    <div className="chips" role="radiogroup">
      {allowNone && (
        <button
          type="button"
          role="radio"
          aria-checked={value === null}
          className={`chip${value === null ? ' active' : ''}`}
          onClick={() => onChange(null)}
        >
          {noneLabel}
        </button>
      )}
      {factions.map((f) => (
        <button
          key={f.id}
          type="button"
          role="radio"
          aria-checked={value === f.id}
          className={`chip${value === f.id ? ' active' : ''}`}
          style={{ '--faction': f.color } as CSSProperties}
          onClick={() => onChange(f.id)}
        >
          <span className="dot" />
          {f.shortName}
        </button>
      ))}
    </div>
  );
}
