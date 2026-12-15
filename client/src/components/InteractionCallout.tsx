import type { CSSProperties } from 'react';
import type { Interaction } from '../types';

const KIND_LABEL = { ability: 'Habilidad', unit: 'Unidad', setup: 'Preparación' } as const;

export function InteractionCallout({ interaction }: { interaction: Interaction }) {
  const { faction, ability, note } = interaction;
  return (
    <aside className="callout" style={{ '--faction': faction.color } as CSSProperties}>
      <header>
        <span className="callout-faction">{faction.shortName}</span>
        <span className="callout-name">{ability.name}</span>
        <span className="kind">{KIND_LABEL[ability.kind]}</span>
      </header>
      {note && <p className="callout-note">{note}</p>}
      <p className="callout-text">{ability.text}</p>
    </aside>
  );
}
