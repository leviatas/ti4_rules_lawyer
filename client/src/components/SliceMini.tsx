import type { Hex } from '../draft';
import { useI18n } from '../i18n';
import { GameIcon, TechGlyph, TechIcon } from './TechIcon';
import type { Anomaly, Planet, PlanetTrait, SystemTile, TechColor } from '../types';

// Mini mapa de una slice (o de un asiento de Nucleus): el home abajo y los
// sistemas alrededor tal como van a quedar en la mesa, con cada planeta como
// un círculo del color de su trait y sus resources/influence adentro.

/** Nombres de las anomalies: términos del juego, en inglés en todos los idiomas. */
export const ANOMALY_LABEL: Record<Anomaly, string> = {
  'asteroid-field': 'Asteroid field',
  'gravity-rift': 'Gravity rift',
  nebula: 'Nebula',
  supernova: 'Supernova',
  'entropic-scar': 'Entropic Scar',
};

export const WORMHOLE_SYMBOL = { alpha: 'α', beta: 'β' } as const;

const S = 50;
const SQRT3 = Math.sqrt(3);

const center = (h: Hex): [number, number] => [S * 1.5 * h[0], S * SQRT3 * (h[1] + h[0] / 2)];

function corners(x: number, y: number, size = S - 2): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(x + size * Math.cos(a)).toFixed(1)},${(y + size * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

export const TRAIT_FILL: Record<PlanetTrait, string> = { cultural: '#2456a8', hazardous: '#a8322c', industrial: '#2c7a3a' };

const ANOMALY_SHORT: Record<Anomaly, string> = {
  'asteroid-field': 'Asteroids',
  'gravity-rift': 'Rift',
  nebula: 'Nebula',
  supernova: 'Supernova',
  'entropic-scar': 'Scar',
};

/** Dónde va cada planeta adentro del hexágono. */
function planetSpots(n: number): [number, number, number][] {
  if (n <= 1) return [[0, -2, 17]];
  if (n === 2) return [[-17, -4, 14], [17, -4, 14]];
  // Dos arriba y uno abajo, con lugar para el nombre debajo de cada uno.
  return [[-18, -15, 11], [18, -15, 11], [0, 20, 11]];
}

export interface MiniCell {
  hex: Hex;
  tile?: SystemTile;
  /** home: el home system; mecatol: Mecatol Rex; slot: lugar de la slice (en los asientos de Nucleus). */
  kind?: 'home' | 'mecatol' | 'slot';
  /** Resaltado (edición: el sistema elegido para intercambiar). */
  picked?: boolean;
  /** Atenuado (edición: no se puede intercambiar con el elegido). */
  dim?: boolean;
}

function PlanetDot({ p, x, y, r, showName, nameWidth }: { p: Planet; x: number; y: number; r: number; showName: boolean; nameWidth: number }) {
  return (
    <g>
      {p.station && <ellipse cx={x} cy={y} rx={r + 6} ry={r * 0.5} className="mini-station-ring" transform={`rotate(-20 ${x} ${y})`} />}
      {p.trait && p.trait2 && !p.station ? (
        <>
          {/* Dos traits: mitad y mitad, como en la loseta. */}
          <path d={`M${x} ${y - r} A${r} ${r} 0 0 0 ${x} ${y + r} Z`} fill={TRAIT_FILL[p.trait]} />
          <path d={`M${x} ${y - r} A${r} ${r} 0 0 1 ${x} ${y + r} Z`} fill={TRAIT_FILL[p.trait2]} />
          <circle cx={x} cy={y} r={r} fill="none" stroke={p.legendary ? '#f5c542' : '#0b1020'} strokeWidth={p.legendary ? 2.5 : 1.5} />
        </>
      ) : (
        <circle
          cx={x}
          cy={y}
          r={r}
          fill={p.station ? '#6b7280' : p.trait ? TRAIT_FILL[p.trait] : '#555c70'}
          stroke={p.legendary ? '#f5c542' : '#0b1020'}
          strokeWidth={p.legendary ? 2.5 : 1.5}
        />
      )}
      <text x={x} y={y + 4.5} className="mini-ri" style={{ fontSize: r > 15 ? 14 : 12 }}>
        <tspan className="mini-r">{p.resources}</tspan>
        <tspan className="mini-i" dx={3}>
          {p.influence}
        </tspan>
      </text>
      {p.tech && <TechGlyph color={p.tech} x={x + r * 0.78} y={y - r * 0.78} size={r > 15 ? 13 : 11} />}
      {p.legendary && (
        <text x={x - r * 0.8} y={y - r * 0.55} className="mini-star">
          ★
        </text>
      )}
      {showName && (
        <text x={x} y={y + r + 8} className="mini-name" {...(p.name.length * 4.4 > nameWidth ? { textLength: nameWidth, lengthAdjust: 'spacingAndGlyphs' } : {})}>
          {p.name}
        </text>
      )}
    </g>
  );
}

/** Dibujo de fondo de cada anomaly, para reconocerla sin leer: rocas, nube, agujero negro, estrella o grieta. */
function AnomalyArt({ a, x, y, planets, wormhole }: { a: Anomaly; x: number; y: number; planets: boolean; wormhole: boolean }) {
  switch (a) {
    case 'asteroid-field':
      return (
        <g className="art asteroids">
          {[
            [-24, -16, 4],
            [-10, -28, 3],
            [14, -24, 5],
            [28, -6, 3],
            [22, 18, 4],
            [6, 28, 3],
            [-16, 22, 5],
            [-30, 4, 3],
            [-4, 8, 2.5],
            [10, -6, 2],
          ].map(([dx, dy, r], i) => (
            <circle key={i} cx={x + dx} cy={y + dy} r={r} />
          ))}
        </g>
      );
    case 'nebula':
      return (
        <g className="art nebula">
          <ellipse cx={x - 10} cy={y - 8} rx={26} ry={16} />
          <ellipse cx={x + 12} cy={y + 6} rx={24} ry={14} />
          <ellipse cx={x - 4} cy={y + 18} rx={18} ry={10} />
        </g>
      );
    case 'gravity-rift': {
      const [cx, cy, r] = planets ? [x + 26, y - 16, 9] : wormhole ? [x - 16, y - 2, 12] : [x, y - 2, 15];
      return (
        <g className="art rift">
          <circle cx={cx} cy={cy} r={r + 4} className="rift-glow" />
          <circle cx={cx} cy={cy} r={r} className="rift-hole" />
        </g>
      );
    }
    case 'supernova':
      return (
        <g className="art supernova">
          <circle cx={x} cy={y - 2} r={30} className="nova-1" />
          <circle cx={x} cy={y - 2} r={20} className="nova-2" />
          <circle cx={x} cy={y - 2} r={10} className="nova-3" />
        </g>
      );
    case 'entropic-scar':
      return (
        <g className="art scar">
          <polyline points={`${x - 30},${y - 20} ${x - 12},${y - 8} ${x - 18},${y + 4} ${x + 2},${y + 10} ${x - 2},${y + 26}`} />
          <polyline points={`${x + 28},${y - 22} ${x + 12},${y - 10} ${x + 20},${y + 2} ${x + 6},${y + 12}`} />
        </g>
      );
  }
}

/** Un sistema: fondo según sus anomalies, planetas, wormhole y número. Se usa en las slices y en el mapa. */
export function SystemHex({
  tile,
  x,
  y,
  extraClass = '',
  onClick,
}: {
  tile: SystemTile;
  x: number;
  y: number;
  extraClass?: string;
  onClick?: () => void;
}) {
  const { t } = useI18n();
  const spots = planetSpots(tile.planets.length);
  const anomalies = [tile.anomaly, tile.anomaly2].filter((a): a is Anomaly => !!a);
  const hasPlanets = tile.planets.length > 0;
  return (
    <g
      className={`sys-hex${anomalies.length ? ' anomaly' : ''}${!hasPlanets && !anomalies.length ? ' empty' : ''}${onClick ? ' clickable' : ''}${extraClass}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={`${tile.id}`}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') onClick();
            }
          : undefined
      }
    >
      <polygon points={corners(x, y)} />
      {anomalies.map((a) => (
        <AnomalyArt key={a} a={a} x={x} y={y} planets={hasPlanets} wormhole={!!tile.wormhole} />
      ))}
      <text x={x} y={y - S * 0.62} className="mini-num">
        {tile.id}
      </text>
      {tile.planets.map((p, j) => (
        <PlanetDot key={p.name} p={p} x={x + spots[j][0]} y={y + spots[j][1]} r={spots[j][2]} showName nameWidth={tile.planets.length === 1 ? 60 : tile.planets.length === 3 && j === 2 ? 44 : 27} />
      ))}
      {tile.wormhole && (
        <g>
          <circle cx={x + (hasPlanets ? 26 : anomalies.length ? 16 : 0)} cy={y + (hasPlanets ? 22 : -4)} r={hasPlanets ? 9 : 13} className={`mini-wormhole ${tile.wormhole}`} />
          <text x={x + (hasPlanets ? 26 : anomalies.length ? 16 : 0)} y={y + (hasPlanets ? 26 : 2)} className="mini-wormhole-text" style={{ fontSize: hasPlanets ? 11 : 15 }}>
            {WORMHOLE_SYMBOL[tile.wormhole]}
          </text>
        </g>
      )}
      {anomalies.length > 0 && (
        <text x={x} y={y + S * 0.74} className="mini-anomaly">
          {anomalies.map((a) => ANOMALY_SHORT[a]).join(' + ')}
        </text>
      )}
      {!hasPlanets && !anomalies.length && !tile.wormhole && (
        <text x={x} y={y + 4} className="mini-name">
          {t.map.emptySystem}
        </text>
      )}
    </g>
  );
}

/** Centro en el SVG de un hexágono en coordenadas axiales (mismo tamaño que el mapa). */
export const hexCenter = center;
export const hexCorners = corners;

export function SliceMini({ cells, onTile, label }: { cells: MiniCell[]; onTile?: (id: number) => void; label: string }) {
  const pts = cells.map((c) => center(c.hex));
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const minX = Math.min(...xs) - S;
  const minY = Math.min(...ys) - (S * SQRT3) / 2;
  const w = Math.max(...xs) + S - minX;
  const h = Math.max(...ys) + (S * SQRT3) / 2 - minY;
  return (
    <svg className="slice-mini" viewBox={`${minX} ${minY} ${w} ${h}`} role="img" aria-label={label}>
      {cells.map((c, i) => {
        const [x, y] = pts[i];
        if (c.kind) {
          return (
            <g key={i} className={`mini-hex ${c.kind}`}>
              <polygon points={corners(x, y)} />
              {c.kind === 'mecatol' && (
                <text x={x} y={y + 4} className="mini-name">
                  Mecatol Rex
                </text>
              )}
            </g>
          );
        }
        const tile = c.tile;
        if (!tile) return null;
        return (
          <SystemHex
            key={i}
            tile={tile}
            x={x}
            y={y}
            extraClass={`${c.picked ? ' picked' : ''}${c.dim ? ' dim' : ''}`}
            onClick={onTile ? () => onTile(tile.id) : undefined}
          />
        );
      })}
    </svg>
  );
}


/** Lo importante de una slice, de un vistazo: especialidades, legendary, wormholes y anomalies. */
export function SliceFeatures({
  techs,
  wormholes,
  legendary,
  anomalies,
  stations = 0,
}: {
  techs: TechColor[];
  wormholes: ('alpha' | 'beta')[];
  legendary: number;
  anomalies: Anomaly[];
  stations?: number;
}) {
  const { t } = useI18n();
  if (!techs.length && !wormholes.length && !legendary && !anomalies.length && !stations) return <span className="slice-features muted small">—</span>;
  return (
    <span className="slice-features">
      {techs.map((c, i) => (
        <span key={`t${i}`} className="feat tech">
          <TechIcon color={c} title={t.map.techName[c]} />
        </span>
      ))}
      {Array.from({ length: legendary }, (_, i) => (
        <span key={`l${i}`} className="feat legendary" title={t.map.legendary}>
          <GameIcon name="legendary" size={18} title={t.map.legendary} />
        </span>
      ))}
      {wormholes.map((w, i) => (
        <span key={`w${i}`} className={`feat wormhole ${w}`} title={`${WORMHOLE_SYMBOL[w]} wormhole`}>
          {WORMHOLE_SYMBOL[w]}
        </span>
      ))}
      {Array.from({ length: stations }, (_, i) => (
        <span key={`s${i}`} className="feat station" title={t.map.stationHint}>
          +1 {t.map.commodity}
        </span>
      ))}
      {anomalies.map((a, i) => (
        <span key={`a${i}`} className={`feat anomaly ${a}`} title={ANOMALY_LABEL[a]}>
          {ANOMALY_SHORT[a]}
        </span>
      ))}
    </span>
  );
}

/** Óptimo: resources (amarillo), influence (azul), flex (violeta) y el total. */
export function OptimalBadges({ r, i, flex }: { r: number; i: number; flex: number }) {
  const { t } = useI18n();
  return (
    <span className="optimal-badges" title={t.map.optimalHint}>
      <span className="opt r">{r}</span>
      <span className="opt i">{i}</span>
      <span className="opt flex">{flex}</span>
      <span className="muted">({r + i + flex})</span>
    </span>
  );
}

/** Las habilidades de los planetas legendary de una slice y, si hay, qué hace una entropic scar. */
export function LegendaryNotes({ names, scar = false }: { names: string[]; scar?: boolean }) {
  const { t } = useI18n();
  if (!names.length && !scar) return null;
  return (
    <span className="legendary-notes">
      {scar && (
        <span>
          <strong>{t.map.scarNote.title}</strong>
          {' · '}
          {t.map.scarNote.text}
        </span>
      )}
      {names.map((name) => {
        const a = t.map.legendaryAbility[name];
        return (
          <span key={name}>
            <strong>★ {name}</strong>
            {a ? (
              <>
                {' · '}
                <em>{a.card}</em>: {a.text}
              </>
            ) : null}
          </span>
        );
      })}
    </span>
  );
}
