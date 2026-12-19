import { useState, type FormEvent } from 'react';
import type { RoomControls } from '../../game';
import { useI18n } from '../../i18n';
import { inviteUrl } from '../../lib';
import { normalizeCode } from '../../room';

export interface ShareProps extends RoomControls {
  /** Código de un link de invitación todavía sin aceptar. */
  invite: string | null;
  dismissInvite: () => void;
}

/** Compartir la partida con los demás jugadores (o unirse a una) y ver el estado de la conexión. */
export function SharePanel({ room, isCreator, hasCreator, create, join, leave, invite, dismissInvite }: ShareProps) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [askCode, setAskCode] = useState(false);

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await task();
    } catch {
      setError(t.share.error);
    } finally {
      setBusy(false);
    }
  };

  const doJoin = (value: string) =>
    run(async () => {
      if (!(await join(value))) setError(t.share.notFound);
    });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = normalizeCode(code);
    if (value) void doJoin(value);
  };

  const shareLink = async (value: string) => {
    const url = inviteUrl(value);
    try {
      if (navigator.share) {
        await navigator.share({ title: 'TI4 Rules Lawyer', text: t.share.inviteText(value), url });
        return;
      }
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') return; // el usuario cerró el menú
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sin portapapeles (http fuera de localhost): el link queda a la vista para copiarlo a mano.
    }
  };

  if (invite) {
    return (
      <section className="card share invite">
        <h3 className="field-label first">{t.share.title}</h3>
        <p>
          {t.share.invite} <strong className="room-code">{invite}</strong>
        </p>
        <p className="muted small">{t.share.inviteHint}</p>
        {error && <p className="share-error">{error}</p>}
        <div className="share-actions">
          <button type="button" className="btn" disabled={busy} onClick={() => void doJoin(invite)}>
            {t.share.join}
          </button>
          <button type="button" className="btn ghost" disabled={busy} onClick={dismissInvite}>
            {t.share.notNow}
          </button>
        </div>
      </section>
    );
  }

  if (room) {
    return (
      <section className="card share">
        <div className="row-between">
          <h3 className="field-label first">{t.share.title}</h3>
          <span className={`room-status ${room.status}`}>
            <span className="dot" aria-hidden />
            {t.share.status[room.status]}
          </span>
        </div>
        <p className="share-code">
          <span className="muted">{t.share.code}</span> <strong className="room-code">{room.code}</strong>
        </p>
        <p className="muted small share-url">{inviteUrl(room.code)}</p>
        {hasCreator && <p className="muted small">{isCreator ? `👑 ${t.share.youCreated}` : t.share.otherCreated}</p>}
        <div className="share-actions">
          {room.status !== 'gone' && (
            <button type="button" className="btn" onClick={() => void shareLink(room.code)}>
              {copied ? `✓ ${t.share.copied}` : t.share.shareLink}
            </button>
          )}
          <button type="button" className="btn ghost" onClick={leave}>
            {t.share.leave}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card share">
      <h3 className="field-label first">{t.share.title}</h3>
      <p className="muted small">{t.share.hint}</p>
      {error && <p className="share-error">{error}</p>}
      <div className="share-actions">
        <button
          type="button"
          className="btn"
          disabled={busy}
          onClick={() =>
            void run(async () => {
              await create();
            })
          }
        >
          {t.share.start}
        </button>
        {!askCode && (
          <button type="button" className="btn ghost" onClick={() => setAskCode(true)}>
            {t.share.haveCode}
          </button>
        )}
      </div>
      {askCode && (
        <form className="share-join" onSubmit={onSubmit}>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t.share.codePlaceholder}
            aria-label={t.share.code}
            autoCapitalize="characters"
            autoComplete="off"
            spellCheck={false}
            maxLength={8}
          />
          <button type="submit" className="btn" disabled={busy || !normalizeCode(code)}>
            {t.share.join}
          </button>
        </form>
      )}
    </section>
  );
}
