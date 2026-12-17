import type { Planet, PlanetTrait, SystemTile, TechColor } from '../types.js';

// Sistemas que se reparten en un draft de mapa (Milty): los azules (con
// planetas) y los rojos (anomalies, wormholes sin planetas y sistemas vacíos).
// No están los home systems, Mecatol Rex, Creuss Gate, Mallice, las hyperlanes
// ni la supernova del hero de Muaat.
//
// Cargado a mano desde las losetas: número impreso, planetas con resources e
// influence, trait, especialidad tecnológica, legendary, wormhole y anomaly.
// Ante cualquier duda vale la loseta.

const TRAIT: Record<string, PlanetTrait> = { C: 'cultural', H: 'hazardous', I: 'industrial' };
const TECH: Record<string, TechColor> = { G: 'biotic', B: 'propulsion', Y: 'cybernetic', R: 'warfare' };

/** `kind`: trait (C/H/I, uno o dos) y, si tiene, especialidad (G/B/Y/R), legendary (L) y space station (S). Ej. 'IY', 'CL', 'CH', 'S'. */
function p(name: string, resources: number, influence: number, kind = ''): Planet {
  const [trait, trait2] = [...kind].map((c) => TRAIT[c]).filter(Boolean);
  const tech = [...kind].map((c) => TECH[c]).find(Boolean);
  return {
    name,
    resources,
    influence,
    ...(trait ? { trait } : {}),
    ...(trait2 ? { trait2 } : {}),
    ...(tech ? { tech } : {}),
    ...(kind.includes('L') ? { legendary: true } : {}),
    ...(kind.includes('S') ? { station: true } : {}),
  };
}

export const tiles: SystemTile[] = [
  // ───────────────────────── Juego base ─────────────────────────
  { id: 19, expansion: 'base', planets: [p('Wellon', 1, 2, 'IY')] },
  { id: 20, expansion: 'base', planets: [p('Vefut II', 2, 2, 'H')] },
  { id: 21, expansion: 'base', planets: [p('Thibah', 1, 1, 'IB')] },
  { id: 22, expansion: 'base', planets: [p("Tar'Mann", 1, 1, 'IG')] },
  { id: 23, expansion: 'base', planets: [p('Saudor', 2, 2, 'I')] },
  { id: 24, expansion: 'base', planets: [p('Mehar Xull', 1, 3, 'HR')] },
  { id: 25, expansion: 'base', planets: [p('Quann', 2, 1, 'C')], wormhole: 'beta' },
  { id: 26, expansion: 'base', planets: [p('Lodor', 3, 1, 'C')], wormhole: 'alpha' },
  { id: 27, expansion: 'base', planets: [p('New Albion', 1, 1, 'IG'), p('Starpoint', 3, 1, 'H')] },
  { id: 28, expansion: 'base', planets: [p("Tequ'ran", 2, 0, 'H'), p('Torkan', 0, 3, 'C')] },
  { id: 29, expansion: 'base', planets: [p("Qucen'n", 1, 2, 'I'), p('Rarron', 0, 3, 'C')] },
  { id: 30, expansion: 'base', planets: [p('Mellon', 0, 2, 'C'), p('Zohbat', 3, 1, 'H')] },
  { id: 31, expansion: 'base', planets: [p('Lazar', 1, 0, 'IY'), p('Sakulag', 2, 1, 'H')] },
  { id: 32, expansion: 'base', planets: [p('Dal Bootha', 0, 2, 'C'), p('Xxehan', 1, 1, 'C')] },
  { id: 33, expansion: 'base', planets: [p('Corneeq', 1, 2, 'C'), p('Resculon', 2, 0, 'C')] },
  { id: 34, expansion: 'base', planets: [p('Centauri', 1, 3, 'C'), p('Gral', 1, 1, 'IB')] },
  { id: 35, expansion: 'base', planets: [p('Bereg', 3, 1, 'H'), p('Lirta IV', 2, 3, 'H')] },
  { id: 36, expansion: 'base', planets: [p('Arnor', 2, 1, 'I'), p('Lor', 1, 2, 'I')] },
  { id: 37, expansion: 'base', planets: [p('Arinam', 1, 2, 'I'), p('Meer', 0, 4, 'HR')] },
  { id: 38, expansion: 'base', planets: [p('Abyz', 3, 0, 'H'), p('Fria', 2, 0, 'H')] },
  { id: 39, expansion: 'base', planets: [], wormhole: 'alpha' },
  { id: 40, expansion: 'base', planets: [], wormhole: 'beta' },
  { id: 41, expansion: 'base', planets: [], anomaly: 'gravity-rift' },
  { id: 42, expansion: 'base', planets: [], anomaly: 'nebula' },
  { id: 43, expansion: 'base', planets: [], anomaly: 'supernova' },
  { id: 44, expansion: 'base', planets: [], anomaly: 'asteroid-field' },
  { id: 45, expansion: 'base', planets: [], anomaly: 'asteroid-field' },
  { id: 46, expansion: 'base', planets: [] },
  { id: 47, expansion: 'base', planets: [] },
  { id: 48, expansion: 'base', planets: [] },
  { id: 49, expansion: 'base', planets: [] },
  { id: 50, expansion: 'base', planets: [] },

  // ───────────────────────── Prophecy of Kings ─────────────────────────
  { id: 59, expansion: 'pok', planets: [p('Archon Vail', 1, 3, 'HB')] },
  { id: 60, expansion: 'pok', planets: [p('Perimeter', 2, 1, 'I')] },
  { id: 61, expansion: 'pok', planets: [p('Ang', 2, 0, 'IR')] },
  { id: 62, expansion: 'pok', planets: [p('Sem-Lore', 3, 2, 'CY')] },
  { id: 63, expansion: 'pok', planets: [p('Vorhal', 0, 2, 'CG')] },
  { id: 64, expansion: 'pok', planets: [p('Atlas', 3, 1, 'H')], wormhole: 'beta' },
  { id: 65, expansion: 'pok', planets: [p('Primor', 2, 1, 'CL')] },
  { id: 66, expansion: 'pok', planets: [p("Hope's End", 3, 0, 'HL')] },
  { id: 67, expansion: 'pok', planets: [p('Cormund', 2, 0, 'H')], anomaly: 'gravity-rift' },
  { id: 68, expansion: 'pok', planets: [p('Everra', 3, 1, 'C')], anomaly: 'nebula' },
  { id: 69, expansion: 'pok', planets: [p('Accoen', 2, 3, 'I'), p('Jeol Ir', 2, 3, 'I')] },
  { id: 70, expansion: 'pok', planets: [p('Kraag', 2, 1, 'H'), p('Siig', 0, 2, 'H')] },
  { id: 71, expansion: 'pok', planets: [p("Ba'kal", 3, 2, 'I'), p('Alio Prima', 1, 1, 'C')] },
  { id: 72, expansion: 'pok', planets: [p('Lisis', 2, 2, 'I'), p('Velnor', 2, 1, 'IR')] },
  { id: 73, expansion: 'pok', planets: [p('Cealdri', 0, 2, 'CY'), p('Xanhact', 0, 1, 'H')] },
  { id: 74, expansion: 'pok', planets: [p('Vega Major', 2, 1, 'C'), p('Vega Minor', 1, 2, 'CB')] },
  { id: 75, expansion: 'pok', planets: [p('Loki', 1, 2, 'C'), p('Abaddon', 1, 0, 'C'), p('Ashtroth', 2, 0, 'H')] },
  { id: 76, expansion: 'pok', planets: [p('Rigel I', 0, 1, 'H'), p('Rigel II', 1, 2, 'I'), p('Rigel III', 1, 1, 'IG')] },
  { id: 77, expansion: 'pok', planets: [] },
  { id: 78, expansion: 'pok', planets: [] },
  { id: 79, expansion: 'pok', planets: [], wormhole: 'alpha', anomaly: 'asteroid-field' },
  { id: 80, expansion: 'pok', planets: [], anomaly: 'supernova' },

  // ───────────────────────── Thunder's Edge ─────────────────────────
  // Incompleto y A VERIFICAR contra las losetas: cargado sin tenerlas a mano
  // (capturas de otras herramientas de draft y wikis). Faltan, entre otros,
  // 107, 110, 112, The Fracture y las hyperlanes. Las space stations van como planetas con 'S'.
  { id: 97, expansion: 'te', planets: [p('Faunus', 1, 3, 'IGL')] },
  { id: 98, expansion: 'te', planets: [p('Garbozia', 2, 1, 'HL')] },
  { id: 99, expansion: 'te', planets: [p('Emelpar', 0, 2, 'CL')] },
  { id: 100, expansion: 'te', planets: [p('Tempesta', 1, 1, 'HBL')] },
  { id: 101, expansion: 'te', planets: [p('Olergodt', 2, 1, 'CH')] },
  { id: 102, expansion: 'te', planets: [p('Andeara', 1, 1, 'IB')], wormhole: 'alpha' },
  { id: 103, expansion: 'te', planets: [p('Vira-Pics III', 2, 3, 'CH')] },
  { id: 104, expansion: 'te', planets: [p('Lesab', 2, 1, 'IH')] },
  { id: 105, expansion: 'te', planets: [p('New Terra', 1, 1, 'IG'), p('Tinnes', 2, 1, 'IHG')] },
  { id: 106, expansion: 'te', planets: [p('Cresius', 0, 1, 'H'), p('Lazul Rex', 2, 2, 'CI')] },
  { id: 108, expansion: 'te', planets: [p('Kostboth', 0, 1, 'C'), p('Capha', 3, 0, 'H')] },
  { id: 109, expansion: 'te', planets: [p('Telos Station', 1, 1, 'S'), p('Bellatrix', 1, 2, 'C')] },
  { id: 111, expansion: 'te', planets: [p('Tarana', 1, 2, 'CI'), p('Oluz Station', 1, 1, 'S')] },
  { id: 113, expansion: 'te', planets: [], wormhole: 'beta', anomaly: 'gravity-rift' },
  { id: 114, expansion: 'te', planets: [], anomaly: 'entropic-scar' },
  { id: 115, expansion: 'te', planets: [p('Industrex', 2, 0, 'IRL')], anomaly: 'asteroid-field' },
  { id: 116, expansion: 'te', planets: [p('Lemox', 0, 3, 'I')], anomaly: 'entropic-scar' },
  { id: 117, expansion: 'te', planets: [p('The Watchtower', 1, 1, 'S')], anomaly: 'asteroid-field', anomaly2: 'gravity-rift' },
];
