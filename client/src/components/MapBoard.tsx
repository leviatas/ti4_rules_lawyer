import { ANOMALY_LABEL, LegendaryNotes, SystemHex, WORMHOLE_SYMBOL } from './SliceMini';
import { GameIcon, TechIcon } from './TechIcon';
import type { MapCell } from '../draft';
import { useI18n } from '../i18n';
import type { Faction, SystemTile } from '../types';

const SIZE = 50; // radio del hexágono, en unidades del viewBox
const SQRT3 = Math.sqrt(3);

export { ANOMALY_LABEL, WORMHOLE_SYMBOL } from './SliceMini';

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
  /** Los jugadores del draft: nombre, facción (o home system) y lugar en el orden de speaker. */
  players: MapPlayer[];
  /** Nucleus: los lugares libres son asientos, no lugares en el orden de speaker. */
  seatLabels?: boolean;
  factionsById: Map<string, Faction>;
  selected: string | null;
  onSelect: (key: string | null) => void;
  /** Clases extra por sistema (edición: el elegido y los que no se pueden intercambiar). */
  tileClass?: (id: number) => string;
}

export interface MapPlayer {
  name: string;
  faction: string | null;
  position: number | null;
}

/** El mapa de 6 jugadores: Mecatol Rex al medio, los home systems en las puntas. */
export function MapBoard({ cells, players, seatLabels, factionsById, selected, onSelect, tileClass }: Props) {
  const { t } = useI18n();
  const w = SIZE * 11;
  const h = SIZE * SQRT3 * 7;

  return (
    <svg className="map-board" viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} role="img" aria-label={t.map.mapLabel}>
      {[...cells.entries()].map(([key, cell]) => {
        const [x, y] = center(key);
        const active = key === selected;
        const player = 'player' in cell && cell.player !== null ? players[cell.player] : null;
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

        if (cell.kind === 'hyperlane') {
          return (
            <g key={key} className="hex hyperlane">
              <polygon points={corners(x, y)} />
              <line x1={x - 30} y1={y + 18} x2={x + 30} y2={y - 18} />
              <line x1={x - 30} y1={y - 18} x2={x + 30} y2={y + 18} />
            </g>
          );
        }

        if (cell.kind === 'open') {
          return (
            <g key={key} className="hex open">
              <polygon points={corners(x, y)} />
              <text x={x} y={y + 5} className="hex-title">
                {seatLabels ? t.map.seat(cell.position) : t.map.position(cell.position)}
              </text>
            </g>
          );
        }

        if (cell.kind === 'empty') {
          return (
            <g
              key={key}
              className={`hex empty${cell.available ? ' available' : ''}${active ? ' active' : ''}`}
              onClick={cell.available ? () => onSelect(active ? null : key) : undefined}
            >
              <polygon points={corners(x, y)} />
              {cell.available && (
                <text x={x} y={y + 8} className="hex-title">
                  +
                </text>
              )}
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

        return (
          <SystemHex
            key={key}
            tile={cell.tile}
            x={x}
            y={y}
            extraClass={`${cell.player === null ? ' nucleus' : ''}${active ? ' active' : ''}${tileClass?.(cell.tile.id) ?? ''}`}
            onClick={() => onSelect(active ? null : key)}
          />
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
        {tile.anomaly2 ? ` + ${ANOMALY_LABEL[tile.anomaly2]}` : ''}
      </strong>
      {tile.planets.length ? (
        <ul>
          {tile.planets.map((p) => (
            <li key={p.name}>
              {p.tech && <TechIcon color={p.tech} size={16} title={t.map.techName[p.tech]} />}
              {p.name} · {p.resources}/{p.influence}
              {p.trait && (
                <>
                  {' · '}
                  <GameIcon name={p.trait} size={14} /> {t.map.trait[p.trait]}
                </>
              )}
              {p.trait2 && (
                <>
                  {' + '}
                  <GameIcon name={p.trait2} size={14} /> {t.map.trait[p.trait2]}
                </>
              )}
              {p.legendary && (
                <>
                  {' · '}
                  <GameIcon name="legendary" size={14} /> {t.map.legendary}
                </>
              )}
              {p.station ? ` · ${t.map.station}` : ''}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted small">{t.map.noPlanets}</p>
      )}
      <LegendaryNotes
        names={tile.planets.filter((p) => p.legendary).map((p) => p.name)}
        scar={tile.anomaly === 'entropic-scar' || tile.anomaly2 === 'entropic-scar'}
      />
    </div>
  );
}
