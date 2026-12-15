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
  onClear: () => void;
}

export function FactionPicker({ factions, selected, onToggle, onClear }: Props) {
  return (
    <section className="picker" aria-label="Facciones en juego">
      <div className="picker-head">
        <h2>
          Facciones en juego <span className="count">{selected.length}</span>
        </h2>
        {selected.length > 0 && (
          <button type="button" className="link-btn" onClick={onClear}>
            Limpiar
          </button>
        )}
      </div>
      {GROUPS.map((group) => {
        const list = factions.filter((f) => f.expansion === group.id);
        if (!list.length) return null;
        return (
          <div key={group.id} className="picker-group">
            <h3>{group.label}</h3>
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
    </section>
  );
}
