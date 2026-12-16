import { randomInt } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Request, Response, Router } from 'express';
import express from 'express';

// Partidas compartidas: el estado del turnero de una mesa, guardado con un
// código corto para que varios dispositivos lo vean y lo toquen a la vez.
//
// El server no interpreta el estado (es el GameState del cliente, sin lo que es
// de cada dispositivo): sólo lo guarda con un número de revisión. Cada cambio se
// manda con la revisión sobre la que se hizo; si en el medio otro dispositivo
// cambió algo, se rechaza (409) con el estado nuevo y el cliente rehace su
// cambio encima. Los cambios se avisan en vivo por Server-Sent Events.
//
// Todo vive en memoria y se guarda en un JSON en DATA_DIR (un volumen de Docker),
// así un redeploy no borra las partidas en curso.

interface Room {
  rev: number;
  state: unknown;
  updatedAt: number;
  /** Último cambio aplicado por cada dispositivo: hace idempotentes los reintentos. */
  seqs: Record<string, number>;
}

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sin 0/O ni 1/I
const CODE_LENGTH = 5;
const MAX_ROOMS = 5000;
const MAX_SEQS = 50;
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // una partida sin cambios en 30 días se borra
const HEARTBEAT_MS = 25_000; // Cloudflare corta conexiones inactivas a los 100 s

const DATA_DIR = process.env.DATA_DIR ?? join(process.cwd(), 'data');
const FILE = join(DATA_DIR, 'rooms.json');

const rooms = new Map<string, Room>();
const listeners = new Map<string, Set<Response>>();

function load(): void {
  try {
    const saved = JSON.parse(readFileSync(FILE, 'utf8')) as Record<string, Room>;
    for (const [code, room] of Object.entries(saved)) rooms.set(code, room);
    console.log(`Partidas compartidas cargadas: ${rooms.size}`);
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'ENOENT') console.error('No se pudieron leer las partidas:', e);
  }
}

let saveTimer: NodeJS.Timeout | null = null;
/** Guarda en disco como mucho una vez por segundo (escritura atómica: tmp + rename). */
function scheduleSave(): void {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      mkdirSync(DATA_DIR, { recursive: true });
      writeFileSync(`${FILE}.tmp`, JSON.stringify(Object.fromEntries(rooms)));
      renameSync(`${FILE}.tmp`, FILE);
    } catch (e) {
      console.error('No se pudieron guardar las partidas:', e);
    }
  }, 1000);
}

function prune(): void {
  const limit = Date.now() - TTL_MS;
  let removed = 0;
  for (const [code, room] of rooms) {
    if (room.updatedAt < limit && !listeners.get(code)?.size) {
      rooms.delete(code);
      removed++;
    }
  }
  if (removed) scheduleSave();
}

function newCode(): string {
  for (;;) {
    let code = '';
    for (let i = 0; i < CODE_LENGTH; i++) code += CODE_CHARS[randomInt(CODE_CHARS.length)];
    if (!rooms.has(code)) return code;
  }
}

function normalize(code: unknown): string {
  return String(code ?? '').trim().toUpperCase();
}

function isState(x: unknown): boolean {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

function broadcast(code: string, payload: object): void {
  const data = `data: ${JSON.stringify(payload)}\n\n`;
  for (const res of listeners.get(code) ?? []) res.write(data);
}

export function roomsRouter(): Router {
  load();
  prune();
  setInterval(prune, 60 * 60 * 1000).unref();

  const router = express.Router();
  router.use(express.json({ limit: '256kb' }));

  // Crear: { state } → { code, rev }
  router.post('/', (req: Request, res: Response) => {
    const { state } = (req.body ?? {}) as { state?: unknown };
    if (!isState(state)) return void res.status(400).json({ error: 'Falta el estado de la partida' });
    if (rooms.size >= MAX_ROOMS) prune();
    if (rooms.size >= MAX_ROOMS) return void res.status(503).json({ error: 'No hay lugar para más partidas' });
    const code = newCode();
    rooms.set(code, { rev: 0, state, updatedAt: Date.now(), seqs: {} });
    scheduleSave();
    res.status(201).json({ code, rev: 0 });
  });

  router.get('/:code', (req, res) => {
    const room = rooms.get(normalize(req.params.code));
    if (!room) return void res.status(404).json({ error: 'No existe esa partida' });
    res.set('Cache-Control', 'no-store');
    res.json({ rev: room.rev, state: room.state });
  });

  // Cambiar: { rev, state, by, seq } → { rev } | 409 { rev, state }
  router.put('/:code', (req, res) => {
    const code = normalize(req.params.code);
    const room = rooms.get(code);
    if (!room) return void res.status(404).json({ error: 'No existe esa partida' });
    const { rev, state, by, seq } = (req.body ?? {}) as { rev?: unknown; state?: unknown; by?: unknown; seq?: unknown };
    if (typeof rev !== 'number' || !isState(state) || typeof by !== 'string' || by.length > 64 || typeof seq !== 'number') {
      return void res.status(400).json({ error: 'Cambio inválido' });
    }
    // Reintento de un cambio que ya se aplicó (se perdió la respuesta).
    if ((room.seqs[by] ?? -1) >= seq) return void res.json({ rev: room.rev, state: room.state, dup: true });
    if (rev !== room.rev) return void res.status(409).json({ rev: room.rev, state: room.state });

    room.rev += 1;
    room.state = state;
    room.updatedAt = Date.now();
    delete room.seqs[by]; // reinsertado al final: los más viejos quedan primero
    room.seqs[by] = seq;
    const devices = Object.keys(room.seqs);
    for (const old of devices.slice(0, Math.max(0, devices.length - MAX_SEQS))) delete room.seqs[old];
    scheduleSave();
    broadcast(code, { rev: room.rev, state, by, seq });
    res.json({ rev: room.rev });
  });

  // Cambios en vivo. Al conectarse (o reconectarse) llega el estado actual.
  router.get('/:code/events', (req, res) => {
    const code = normalize(req.params.code);
    const room = rooms.get(code);
    if (!room) return void res.status(404).json({ error: 'No existe esa partida' });
    res.set({
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no', // que nginx no lo acumule
    });
    res.flushHeaders();
    res.write(`retry: 3000\ndata: ${JSON.stringify({ rev: room.rev, state: room.state })}\n\n`);

    const set = listeners.get(code) ?? new Set<Response>();
    set.add(res);
    listeners.set(code, set);
    const ping = setInterval(() => res.write(': ping\n\n'), HEARTBEAT_MS);
    req.on('close', () => {
      clearInterval(ping);
      set.delete(res);
      if (!set.size) listeners.delete(code);
    });
  });

  return router;
}
