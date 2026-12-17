import type { TechColor } from '../types';

// Íconos de las especialidades tecnológicas, dibujados a mano en SVG (no son
// los del juego): biotic = racimo verde, propulsion = chevrones azules,
// cybernetic = triángulo amarillo con un ojo, warfare = óvalo rojo con dos
// puntas arriba.
// Coordenadas en una caja de 20×20.

const DARK = '#0b1020';

function Glyph({ color }: { color: TechColor }) {
  switch (color) {
    case 'biotic':
      return (
        <g fill="#3fae4a" stroke="#14501c" strokeWidth={1.2}>
          <circle cx={6.5} cy={6.5} r={4.5} />
          <circle cx={13.5} cy={6.5} r={4.5} />
          <circle cx={10} cy={12.5} r={6} />
        </g>
      );
    case 'propulsion':
      return (
        <g stroke="#0b3b66" strokeWidth={1.2} strokeLinejoin="round">
          <path d="M1.5 2.5 H18.5 L10 18.5 Z" fill="#2196e8" />
          <path d="M5.5 2.5 H14.5 L10 11 Z" fill="#0f5fa3" />
        </g>
      );
    case 'cybernetic':
      return (
        <g stroke="#6b5a00" strokeWidth={1.2} strokeLinejoin="round">
          <path d="M1 2 H19 L10 19 Z" fill="#f2cf2b" />
          <ellipse cx={10} cy={8.2} rx={4.6} ry={4.2} fill="#9c8400" />
        </g>
      );
    case 'warfare':
      return (
        <g stroke="#5e0f0d" strokeWidth={1.1} strokeLinejoin="round">
          <ellipse cx={10} cy={12.6} rx={6.6} ry={6.9} fill="#d93a3a" />
          <path d="M10 8.2 L7.4 14.5 H12.6 Z" fill="#8f1717" />
          <path d="M9.3 1 V9.4 L2.2 5.2 Z" fill="#ff6b6b" />
          <path d="M10.7 1 V9.4 L17.8 5.2 Z" fill="#ff6b6b" />
        </g>
      );
  }
}

/** El ícono dentro de un SVG (planetas del mapa), centrado en (x, y). */
export function TechGlyph({ color, x, y, size = 11 }: { color: TechColor; x: number; y: number; size?: number }) {
  const k = size / 20;
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${k})`}>
      <circle cx={10} cy={10} r={11} fill={DARK} opacity={0.55} />
      <Glyph color={color} />
    </g>
  );
}

/** El ícono suelto, en texto (chips, listas). */
export function TechIcon({ color, size = 18, title }: { color: TechColor; size?: number; title?: string }) {
  return (
    <svg className="tech-icon" width={size} height={size} viewBox="0 0 20 20" role="img" aria-label={title}>
      {title && <title>{title}</title>}
      <Glyph color={color} />
    </svg>
  );
}
