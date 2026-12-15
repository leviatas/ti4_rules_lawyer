import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useI18n } from '../i18n';

// Reemplazo de window.confirm: el diálogo nativo se silencia en Chrome de
// Android y puede no mostrarse dentro de un WebView.

interface Request {
  message: string;
  confirmLabel: string;
  resolve: (ok: boolean) => void;
}

type Confirm = (message: string, confirmLabel?: string) => Promise<boolean>;

const ConfirmContext = createContext<Confirm>(() => Promise.resolve(false));

export function useConfirm(): Confirm {
  return useContext(ConfirmContext);
}

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [request, setRequest] = useState<Request | null>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  const confirm = useCallback<Confirm>(
    (message, confirmLabel = t.confirm) =>
      new Promise<boolean>((resolve) => setRequest({ message, confirmLabel, resolve })),
    [t],
  );

  const close = (ok: boolean) => {
    request?.resolve(ok);
    setRequest(null);
  };

  useEffect(() => {
    if (!request) return;
    confirmRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {request && (
        <div className="modal-backdrop" onClick={() => close(false)}>
          <div
            className="modal"
            role="alertdialog"
            aria-modal="true"
            aria-label={request.message}
            onClick={(e) => e.stopPropagation()}
          >
            <p>{request.message}</p>
            <div className="modal-actions">
              <button type="button" className="btn ghost" onClick={() => close(false)}>
                {t.cancel}
              </button>
              <button type="button" className="btn danger" ref={confirmRef} onClick={() => close(true)}>
                {request.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}
