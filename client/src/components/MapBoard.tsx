import { TECH_COLOR_HEX } from '../content';
import { draftMode, type DraftState, type MapCell } from '../draft';
import { useI18n } from '../i18n';
import type { Anomaly, Faction, SystemTile } from '../types';

const SIZE = 50; // radio del hexágono, en unidades del viewBox
const SQRT3 = Math.sqrt(3);

/** Nombres de las anomalies: términos del juego, en inglés en todos los idiomas. */
export const ANOMALY_LABEL: Record<Anomaly, string> = {
  'asteroid-field': 'Asteroid field',
  'gravity-rift': 'Gravity rift',
  nebula: 'Nebula',
  supernova: 'Supernova',
  'entropic-scar': 'Entropic Scar',
};

const ANOMALY_SHORT: Record<Anomaly, string> = {
  'asteroid-field': 'Asteroids',
  'gravity-rift': 'Rift',
  nebula: 'Nebula',
  supernova: 'Supernova',
  'entropic-scar': 'Scar',
};

export const WORMHOLE_SYMBOL = { alpha: 'α', beta: 'β' } as const;

/** Achica la letra de los textos largos para que entren en el hexágono. */
function fit(text: string, size: number, maxChars: number): number {
  return text.length > maxChars ? (size * maxChars) / text.length : size;
}

function center(key: string): [number, number] {
  const [q, r] = key.split(',').map(Number);
  return [SIZE * 1.5 * q, SIZE * SQRT3 * (r + q / 2)];
}

function corners(x: number, y: number, size = SIZE - 2): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(x + size * Math.cos(a)).toFixed(1)},${(y + size * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

interface Props {
  cells: Map<string, MapCell>;
  draft: DraftState;
  factionsById: Map<string, Faction>;
  selected: string | null;
  onSelect: (key: string | null) => void;
}

/** El mapa de 6 jugadores: Mecatol Rex al medio, los home systems en las puntas. */
export function MapBoard({ cells, draft, factionsById, selected, onSelect }: Props) {
  const { t } = useI18n();
  const w = SIZE * 11;
  const h = SIZE * SQRT3 * 7;

  return (
    <svg className="map-board" viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} role="img" aria-label={t.map.mapLabel}>
      {[...cells.entries()].map(([key, cell]) => {
        const [x, y] = center(key);
        const active = key === selected;
        const player = 'player' in cell && cell.player !== null ? draft.players[cell.player] : null;
        const faction = player?.faction ? factionsById.get(player.faction) : undefined;

        if (cell.kind === 'mecatol') {
          return (
            <g key={key} className="hex mecatol">
              <polygon points={corners(x, y)} />
              <text x={x} y={y - 6} className="hex-title">
                Mecatol Rex
              </text>
              <text x={x} y={y + 14} className="hex-value">
                1/6
              </text>
            </g>
          );
        }

        if (cell.kind === 'open') {
          return (
            <g key={key} className="hex open">
              <polygon points={corners(x, y)} />
              <text x={x} y={y + 5} className="hex-title">
                {draftMode(draft) === 'nucleus' ? t.map.seat(cell.position) : t.map.position(cell.position)}
              </text>
            </g>
          );
        }

        if (cell.kind === 'home') {
          return (
            <g key={key} className="hex home" style={faction ? { ['--faction' as string]: faction.color } : undefined}>
              <polygon points={corners(x, y)} />
              <text x={x} y={y - 8} className="hex-title" style={{ fontSize: fit(faction?.shortName ?? '?', 15, 9) }}>
                {faction?.shortName ?? '?'}
              </text>
              <text x={x} y={y + 12} className="hex-player" style={{ fontSize: fit(player?.name ?? '', 13, 11) }}>
                {player?.name}
              </text>
              {player?.position && (
                <text x={x} y={y + 30} className="hex-small">
                  {t.map.position(player.position)}
                </text>
              )}
            </g>
          );
        }

        const tile = cell.tile;
        const lines = tile.planets.length;
        const top = y - ((lines - 1) * 15) / 2 + 5;
        return (
          <g
            key={key}
            className={`hex system${tile.anomaly || !tile.planets.length ? ' red' : ''}${cell.player === null ? ' nucleus' : ''}${active ? ' active' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${tile.id}`}
            onClick={() => onSelect(active ? null : key)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelect(active ? null : key);
            }}
          >
            <polygon points={corners(x, y)} />
            {tile.planets.map((p, i) => (
              <g key={p.name}>
                {p.tech && <circle cx={x - 20} cy={top + i * 15 - 4} r={4} fill={TECH_COLOR_HEX[p.tech]} />}
                <text x={x + 2} y={top + i * 15} className="hex-value">
                  {p.resources}/{p.influence}
                  {p.legendary ? '★' : ''}
                </text>
              </g>
            ))}
            {tile.anomaly && (
              <text x={x} y={lines ? y + 32 : y + 5} className="hex-small">
                {ANOMALY_SHORT[tile.anomaly]}
              </text>
            )}
            {tile.wormhole && (
              <text x={x - 24} y={y - 18} className="hex-wormhole">
                {WORMHOLE_SYMBOL[tile.wormhole]}
              </text>
            )}
            <text x={x + 24} y={y - 22} className="hex-number">
              {tile.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Detalle de un sistema: planetas con sus valores, trait y especialidad. */
export function TileInfo({ tile }: { tile: SystemTile }) {
  const { t } = useI18n();
  return (
    <div className="tile-info">
      <strong>
        #{tile.id}
        {tile.wormhole ? ` · ${WORMHOLE_SYMBOL[tile.wormhole]} wormhole` : ''}
        {tile.anomaly ? ` · ${ANOMALY_LABEL[tile.anomaly]}` : ''}
      </strong>
      {tile.planets.length ? (
        <ul>
          {tile.planets.map((p) => (
            <li key={p.name}>
              {p.tech && <span className="tech-dot" style={{ background: TECH_COLOR_HEX[p.tech] }} />}
              {p.name} · {p.resources}/{p.influence}
              {p.trait ? ` · ${t.map.trait[p.trait]}` : ''}
              {p.legendary ? ` · ${t.map.legendary}` : ''}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted small">{t.map.noPlanets}</p>
      )}
    </div>
  );
}
