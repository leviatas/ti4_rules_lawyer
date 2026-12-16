import { TECH_COLOR_HEX } from '../content';
import type { Hex } from '../draft';
import { useI18n } from '../i18n';
import type { Anomaly, Planet, PlanetTrait, SystemTile, TechColor } from '../types';
import { ANOMALY_LABEL, WORMHOLE_SYMBOL } from './MapBoard';

// Mini mapa de una slice (o de un asiento de Nucleus): el home abajo y los
// sistemas alrededor tal como van a quedar en la mesa, con cada planeta como
// un círculo del color de su trait y sus resources/influence adentro.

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
  return [[-17, -13, 12], [17, -13, 12], [0, 13, 12]];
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
      <circle cx={x} cy={y} r={r} fill={p.trait ? TRAIT_FILL[p.trait] : '#555c70'} stroke={p.legendary ? '#f5c542' : '#0b1020'} strokeWidth={p.legendary ? 2.5 : 1.5} />
      <text x={x} y={y + 4.5} className="mini-ri" style={{ fontSize: r > 15 ? 14 : 12 }}>
        <tspan className="mini-r">{p.resources}</tspan>
        <tspan className="mini-i" dx={3}>{p.influence}</tspan>
      </text>
      {p.tech && <circle cx={x + r * 0.75} cy={y - r * 0.75} r={4.5} fill={TECH_COLOR_HEX[p.tech]} stroke="#0b1020" strokeWidth={1} />}
      {p.legendary && (
        <text x={x - r * 0.8} y={y - r * 0.55} className="mini-star">
          ★
        </text>
      )}
      {showName && (
        <text
          x={x}
          y={y + r + 8}
          className="mini-name"
          {...(p.name.length * 4.4 > nameWidth ? { textLength: nameWidth, lengthAdjust: 'spacingAndGlyphs' } : {})}
        >
          {p.name}
        </text>
      )}
    </g>
  );
}

export function SliceMini({ cells, onTile, label }: { cells: MiniCell[]; onTile?: (id: number) => void; label: string }) {
  const { t } = useI18n();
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
        const spots = planetSpots(tile.planets.length);
        const click = onTile ? () => onTile(tile.id) : undefined;
        return (
          <g
            key={i}
            className={`mini-hex system${tile.anomaly ? ' anomaly' : ''}${!tile.planets.length ? ' empty' : ''}${c.picked ? ' picked' : ''}${c.dim ? ' dim' : ''}${click ? ' clickable' : ''}`}
            onClick={click}
            role={click ? 'button' : undefined}
            tabIndex={click ? 0 : undefined}
            aria-label={click ? String(tile.id) : undefined}
            onKeyDown={
              click
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') click();
                  }
                : undefined
            }
          >
            <polygon points={corners(x, y)} />
            <text x={x} y={y - S * 0.62} className="mini-num">
              {tile.id}
            </text>
            {tile.planets.map((p, j) => (
              <PlanetDot key={p.name} p={p} x={x + spots[j][0]} y={y + spots[j][1]} r={spots[j][2]} showName={tile.planets.length < 3} nameWidth={tile.planets.length > 1 ? 27 : 60} />
            ))}
            {tile.wormhole && (
              <g>
                <circle cx={x + (tile.planets.length ? 26 : 0)} cy={y + (tile.planets.length ? 22 : -4)} r={tile.planets.length ? 9 : 13} className="mini-wormhole" />
                <text x={x + (tile.planets.length ? 26 : 0)} y={y + (tile.planets.length ? 26 : 2)} className="mini-wormhole-text" style={{ fontSize: tile.planets.length ? 11 : 15 }}>
                  {WORMHOLE_SYMBOL[tile.wormhole]}
                </text>
              </g>
            )}
            {tile.anomaly && (
              <text x={x} y={y + S * 0.72} className="mini-anomaly">
                {ANOMALY_SHORT[tile.anomaly]}
              </text>
            )}
            {!tile.planets.length && !tile.anomaly && !tile.wormhole && (
              <text x={x} y={y + 4} className="mini-name">
                {t.map.emptySystem}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

const TECH_LETTER: Record<TechColor, string> = { biotic: 'B', propulsion: 'P', cybernetic: 'C', warfare: 'W' };

/** Lo importante de una slice, de un vistazo: especialidades, legendary, wormholes y anomalies. */
export function SliceFeatures({ techs, wormholes, legendary, anomalies }: { techs: TechColor[]; wormholes: ('alpha' | 'beta')[]; legendary: number; anomalies: Anomaly[] }) {
  const { t } = useI18n();
  if (!techs.length && !wormholes.length && !legendary && !anomalies.length) return <span className="slice-features muted small">—</span>;
  return (
    <span className="slice-features">
      {techs.map((c, i) => (
        <span key={`t${i}`} className="feat tech" style={{ background: TECH_COLOR_HEX[c] }} title={t.map.techName[c]}>
          {TECH_LETTER[c]}
        </span>
      ))}
      {Array.from({ length: legendary }, (_, i) => (
        <span key={`l${i}`} className="feat legendary" title={t.map.legendary}>
          ★
        </span>
      ))}
      {wormholes.map((w, i) => (
        <span key={`w${i}`} className="feat wormhole" title={`${WORMHOLE_SYMBOL[w]} wormhole`}>
          {WORMHOLE_SYMBOL[w]}
        </span>
      ))}
      {anomalies.map((a, i) => (
        <span key={`a${i}`} className="feat anomaly" title={ANOMALY_LABEL[a]}>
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
