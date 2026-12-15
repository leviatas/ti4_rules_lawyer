import type { CSSProperties } from 'react';
import { KIND_LABEL } from '../lib';
import type { Interaction } from '../types';

export function InteractionCallout({ interaction, showFaction = true }: { interaction: Interaction; showFaction?: boolean }) {
  const { faction, ability, note, holder } = interaction;
  return (
    <aside className="callout" style={{ '--faction': faction.color } as CSSProperties}>
      <header>
        {showFaction && <span className="callout-faction">{faction.shortName}</span>}
        <span className="callout-name">{ability.name}</span>
        <span className={`kind kind-${ability.kind}`}>{KIND_LABEL[ability.kind]}</span>
      </header>
      {holder && <p className="callout-holder">{holder}</p>}
      {note && <p className="callout-note">{note}</p>}
      <p className="callout-text">{ability.text}</p>
      {ability.unlock && <p className="callout-unlock">Se desbloquea: {ability.unlock}</p>}
    </aside>
  );
}
