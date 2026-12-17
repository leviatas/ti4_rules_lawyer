import type { CSSProperties } from 'react';
import type { PlanetTrait, TechColor } from '../types';

// Íconos del juego (especialidades tecnológicas, traits, legendary y
// facciones), en PNG con fondo transparente en /icons. Los de las facciones
// son blancos y se pintan con el color de la facción usando una máscara.

const DARK = '#0b1020';

export type GameIconName = TechColor | PlanetTrait | 'legendary';

export function iconUrl(name: GameIconName): string {
  return `/icons/${name}.png`;
}

/** El ícono adentro de un SVG (mapa, slices), con un círculo oscuro atrás para que se lea. */
export function TechGlyph({ color, x, y, size = 11 }: { color: TechColor; x: number; y: number; size?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={size * 0.55} fill={DARK} opacity={0.55} />
      <image href={iconUrl(color)} x={x - size / 2} y={y - size / 2} width={size} height={size} />
    </g>
  );
}

/** El ícono suelto, en texto (chips, listas). */
export function GameIcon({ name, size = 18, title }: { name: GameIconName; size?: number; title?: string }) {
  return <img className="tech-icon" src={iconUrl(name)} width={size} height={size} alt={title ?? ''} title={title} />;
}

export function TechIcon({ color, size = 18, title }: { color: TechColor; size?: number; title?: string }) {
  return <GameIcon name={color} size={size} title={title} />;
}

/** Facciones con ícono. Las de Thunder's Edge salen del repo del bot de AsyncTI4 (AsyncTI4/TI4_map_generator_bot), pasadas a silueta. */
const FACTION_ICONS = new Set([
  'arborec', 'letnev', 'saar', 'muaat', 'hacan', 'sol', 'creuss', 'l1z1x', 'mentak', 'naalu', 'nekro', 'sardakk', 'jolnar',
  'winnu', 'xxcha', 'yin', 'yssaril', 'argent', 'empyrean', 'mahact', 'naazrokha', 'nomad', 'titans', 'cabal', 'keleres',
  'bastion', 'crimson', 'deepwrought', 'firmament', 'ralnel',
]);

/**
 * Símbolo de la facción, del color que se le pase (por defecto, `--faction`).
 * Si la facción no tiene ícono queda el punto de color de siempre.
 */
export function FactionIcon({ id, color, className = 'dot' }: { id: string | undefined; color?: string; className?: string }) {
  const has = !!id && FACTION_ICONS.has(id);
  const style = {
    ...(color ? { background: color } : {}),
    ...(has ? { '--icon': `url(/icons/factions/${id}.png)` } : {}),
  } as CSSProperties;
  return <span className={`${className}${has ? ' faction-icon' : ''}`} style={style} aria-hidden />;
}
