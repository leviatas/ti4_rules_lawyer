import { useState } from 'react';
import { MAX_NAME } from '../draft';
import { useI18n } from '../i18n';

interface Props {
  names: string[];
  /** Índice del jugador de este dispositivo (-1 = ninguno o elige por todos). */
  mine: number;
  /** Quien creó la partida (o sin compartir) cambia los nombres de todos; los demás, sólo el suyo. */
  all: boolean;
  /** Guarda los nombres cambiados (por índice). */
  onSave: (changes: Record<number, string>) => void;
}

/** Cambiar los nombres de los jugadores del draft, por ejemplo si quedaron los de otra partida. */
export function PlayerNames({ names, mine, all, onSave }: Props) {
  const { t } = useI18n();
  const [edits, setEdits] = useState<Record<number, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const editable = (i: number) => all || i === mine;
  const value = (i: number) => edits[i] ?? names[i];
  const changed = Object.entries(edits).filter(([i, v]) => v.trim() && v.trim() !== names[Number(i)]);

  const save = () => {
    const finals = names.map((n, i) => value(i).trim() || n);
    if (new Set(finals).size !== finals.length || finals.includes('*')) return setError(t.names.repeated);
    onSave(Object.fromEntries(changed.map(([i, v]) => [Number(i), v.trim()])));
    setEdits({});
    setError(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!all && mine < 0) return null;

  return (
    <details className="card options player-names">
      <summary>
        <h2>✎ {t.names.title}</h2>
      </summary>
      <p className="muted small">{all ? t.names.hintAll : t.names.hintMine}</p>
      <div className="draft-names">
        {names.map((name, i) =>
          editable(i) ? (
            <input
              key={i}
              value={value(i)}
              maxLength={MAX_NAME}
              aria-label={t.map.playerName(i + 1)}
              onChange={(e) => {
                const v = e.target.value;
                setEdits((cur) => ({ ...cur, [i]: v }));
                setError(null);
              }}
            />
          ) : (
            <span key={i} className="name-fixed">
              {name}
            </span>
          ),
        )}
      </div>
      {error && <p className="share-error">{error}</p>}
      <button type="button" className="btn full" disabled={!changed.length} onClick={save}>
        {saved ? `✓ ${t.names.saved}` : t.names.save}
      </button>
    </details>
  );
}
