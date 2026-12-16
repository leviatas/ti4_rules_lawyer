// Partida compartida: sincroniza el estado del turnero con el server para que
// varios dispositivos vean y toquen la misma partida (ver server/src/rooms.ts).
//
// Modelo: `base` es el último estado confirmado por el server y `pending` los
// cambios locales que todavía no se confirmaron. Lo que se ve es `base` con los
// cambios pendientes aplicados encima. Si otro dispositivo cambió algo en el
// medio, el server rechaza el envío con el estado nuevo y los cambios
// pendientes se vuelven a aplicar sobre él (son funciones del estado, así que
// "sumar un punto" sigue sumando uno). Se manda un cambio a la vez.

export type RoomStatus = 'connecting' | 'live' | 'offline' | 'gone';

export interface Snapshot<S> {
  rev: number;
  state: S;
}

interface Message<S> extends Snapshot<S> {
  by?: string;
  seq?: number;
}

export interface Host<S, P> {
  /** Aplica los cambios pendientes sobre un estado confirmado y lo muestra. */
  rebuild: (state: S, pending: P[]) => void;
  /** Lo que se ve ahora, en la forma que se comparte. */
  current: () => S;
  /** Llegó un cambio de otro dispositivo. */
  onRemote: () => void;
  onStatus: (status: RoomStatus) => void;
}

function deviceId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

async function request<T>(method: string, path: string, body?: unknown): Promise<{ status: number; data: T }> {
  const res = await fetch(`/api/rooms${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as T;
  return { status: res.status, data };
}

export async function createRoom<S>(state: S): Promise<string> {
  const { status, data } = await request<{ code: string }>('POST', '', { state });
  if (status !== 201) throw new Error(`HTTP ${status}`);
  return data.code;
}

/** null si no existe esa partida. */
export async function fetchRoom<S>(code: string): Promise<Snapshot<S> | null> {
  const { status, data } = await request<Snapshot<S>>('GET', `/${encodeURIComponent(code)}`);
  if (status === 404) return null;
  if (status !== 200) throw new Error(`HTTP ${status}`);
  return data;
}

export function normalizeCode(code: string): string {
  return code.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export class RoomSync<S, P> {
  private base: Snapshot<S>;
  private pending: P[] = [];
  private inflight: { seq: number; n: number; rev: number; state: S } | null = null;
  private seq = 0;
  private readonly id = deviceId();
  private events: EventSource | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  private closed = false;

  /** `base` con rev -1 = todavía no se sabe qué hay en el server: lo trae la conexión en vivo. */
  constructor(
    readonly code: string,
    base: Snapshot<S>,
    private readonly host: Host<S, P>,
  ) {
    this.base = base;
    this.connect();
  }

  push(patch: P): void {
    this.pending.push(patch);
    this.flush();
  }

  close(): void {
    this.closed = true;
    this.events?.close();
    clearTimeout(this.timer);
    clearTimeout(this.retryTimer);
  }

  private connect(): void {
    if (this.closed) return;
    this.host.onStatus('connecting');
    const events = new EventSource(`/api/rooms/${encodeURIComponent(this.code)}/events`);
    this.events = events;
    events.onopen = () => this.host.onStatus('live');
    events.onmessage = (e: MessageEvent<string>) => this.receive(JSON.parse(e.data) as Message<S>);
    events.onerror = () => {
      if (this.closed) return;
      this.host.onStatus('offline');
      // Cerrada del todo (ej. 404): ver si la partida sigue existiendo antes de reintentar.
      if (events.readyState === EventSource.CLOSED) {
        clearTimeout(this.timer);
        this.timer = setTimeout(() => void this.recheck(), 3000);
      }
    };
  }

  private async recheck(): Promise<void> {
    try {
      if ((await fetchRoom(this.code)) === null) return this.gone();
    } catch {
      // Sin red: se reintenta igual.
    }
    this.connect();
  }

  private gone(): void {
    this.close();
    this.host.onStatus('gone');
  }

  private receive(msg: Message<S>): void {
    if (msg.by === this.id) {
      // Nuestro propio cambio: confirma el envío aunque la respuesta del PUT no haya llegado.
      if (this.inflight && msg.seq === this.inflight.seq) this.confirm(msg);
      return;
    }
    if (msg.rev <= this.base.rev) return;
    const first = this.base.rev < 0;
    this.base = { rev: msg.rev, state: msg.state };
    if (!first) this.host.onRemote();
    this.host.rebuild(this.base.state, this.pending);
    this.flush();
  }

  private confirm(snapshot: Snapshot<S>): void {
    if (!this.inflight) return;
    this.pending.splice(0, this.inflight.n);
    this.inflight = null;
    if (snapshot.rev >= this.base.rev) this.base = snapshot;
    if (this.events?.readyState === EventSource.OPEN) this.host.onStatus('live');
    this.host.rebuild(this.base.state, this.pending);
    this.flush();
  }

  private flush(): void {
    // Sin el estado del server (rev -1) no hay sobre qué mandar: espera la conexión en vivo.
    if (this.closed || this.inflight || !this.pending.length || this.base.rev < 0) return;
    const req = { seq: ++this.seq, n: this.pending.length, rev: this.base.rev, state: this.host.current() };
    this.inflight = req;
    void this.send(req);
  }

  private async send(req: NonNullable<RoomSync<S, P>['inflight']>): Promise<void> {
    try {
      const { status, data } = await request<{ rev: number; state?: S; dup?: boolean }>('PUT', `/${encodeURIComponent(this.code)}`, {
        rev: req.rev,
        state: req.state,
        by: this.id,
        seq: req.seq,
      });
      if (this.inflight !== req) return; // ya lo confirmó la conexión en vivo
      if (status === 200) {
        // `dup`: ya se había aplicado (se perdió la respuesta); el server manda lo que tiene.
        return this.confirm(data.dup && data.state ? { rev: data.rev, state: data.state } : { rev: data.rev, state: req.state });
      }
      if (status === 409 && data.state) {
        this.inflight = null;
        if (data.rev > this.base.rev) {
          this.base = { rev: data.rev, state: data.state };
          this.host.onRemote();
        }
        this.host.rebuild(this.base.state, this.pending);
        return this.flush();
      }
      if (status === 404) return this.gone();
      throw new Error(`HTTP ${status}`);
    } catch {
      if (this.inflight !== req || this.closed) return;
      this.host.onStatus('offline');
      clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(() => {
        if (this.inflight === req) void this.send(req);
      }, 3000);
    }
  }
}
