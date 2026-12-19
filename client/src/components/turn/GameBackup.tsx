import { useState } from 'react';
import { useConfirm } from '../ConfirmDialog';
import { exportGame, importGame, type GameState, type Update } from '../../game';
import { useI18n } from '../../i18n';

/** Copia de la partida: un texto para guardar y, pegándolo, volver a ese punto. */
export function GameBackup({ game, update, canRestore }: { game: GameState; update: Update; canRestore: boolean }) {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [paste, setPaste] = useState('');
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const generate = async () => {
    const text = await exportGame(game);
    setCode(text);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sin portapapeles: el texto queda a la vista para copiarlo a mano.
    }
  };

  const restore = async () => {
    const state = await importGame(paste);
    if (!state) return setMessage({ ok: false, text: t.game.backup.invalid });
    if (!(await confirm(t.game.backup.restoreAsk, t.game.backup.restoreOk))) return;
    // El reloj sigue desde ahora: el tiempo entre la copia y hoy no se le carga a nadie.
    update((g) => ({ ...state, me: g.me, creator: g.creator, clock: { ...state.clock, since: state.clock.since === null ? null : Date.now() } }), { undoable: true });
    setPaste('');
    setMessage({ ok: true, text: t.game.backup.restored });
  };

  return (
    <details className="card options backup">
      <summary>
        <h2>{t.game.backup.title}</h2>
      </summary>
      <p className="muted small">{t.game.backup.hint}</p>
      <button type="button" className="btn full" onClick={() => void generate()}>
        {copied ? `✓ ${t.game.backup.copied}` : t.game.backup.copy}
      </button>
      {code && <textarea className="backup-text" readOnly value={code} rows={4} onFocus={(e) => e.currentTarget.select()} aria-label={t.game.backup.title} />}

      {canRestore ? (
        <>
          <h3 className="field-label">{t.game.backup.restoreLabel}</h3>
          <textarea
            className="backup-text"
            value={paste}
            rows={4}
            placeholder={t.game.backup.placeholder}
            aria-label={t.game.backup.restoreLabel}
            onChange={(e) => {
              setPaste(e.target.value);
              setMessage(null);
            }}
          />
          {message && <p className={message.ok ? 'muted small' : 'share-error'}>{message.text}</p>}
          <button type="button" className="btn ghost full" disabled={!paste.trim()} onClick={() => void restore()}>
            {t.game.backup.restore}
          </button>
        </>
      ) : (
        <p className="muted small">{t.share.creatorOnly}</p>
      )}
    </details>
  );
}
