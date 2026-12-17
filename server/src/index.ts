import express from 'express';
import { readFileSync } from 'node:fs';
import { validateData } from './checkData.js';
import { LANGS, contentFor, parseLang } from './i18n/index.js';
import { roomsRouter } from './rooms.js';
import { tiles } from './data/tiles.js';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
  version: string;
};

// Un contenido roto (una habilidad que apunta a un paso que no existe) tiene que
// frenar el arranque, no aparecer como una llamada huérfana en la UI.
const errors = validateData();
if (errors.length) {
  console.error('Contenido inválido:\n' + errors.join('\n'));
  process.exit(1);
}

const app = express();
app.disable('x-powered-by');

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, version, langs: LANGS });
});

// ?lang=es|en|it (castellano si falta o no se conoce).
app.get('/api/rules', (req, res) => {
  res.set('Cache-Control', 'no-cache'); // revalida con ETag: un deploy se ve al instante
  res.json(contentFor(parseLang(req.query.lang)).rules);
});

app.get('/api/factions', (req, res) => {
  res.set('Cache-Control', 'no-cache'); // revalida con ETag: un deploy se ve al instante
  res.json(contentFor(parseLang(req.query.lang)).factions);
});

app.get('/api/technologies', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(contentFor(parseLang(req.query.lang)).technologies);
});

// Cartas del draft de Twilight's Fall (?lang=…; los nombres van en inglés).
app.get('/api/twilight', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(contentFor(parseLang(req.query.lang)).twilight);
});

// Sistemas para el draft del mapa (los nombres van en inglés en todos los idiomas).
app.get('/api/tiles', (_req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(tiles);
});

// Partidas compartidas entre dispositivos (ver rooms.ts).
app.use('/api/rooms', roomsRouter());

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'No encontrado' });
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
  console.log(`ti4-rules-lawyer server v${version} escuchando en :${port}`);
});
