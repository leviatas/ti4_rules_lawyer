# CLAUDE.md

Reglamento vivo de Twilight Imperium 4. Ver README.md para la idea y el stack.

## Reglas de trabajo

- **Versionado en cada cambio de código**: subir la versión en `client/package.json` **y** `server/package.json`, al mismo número (MAJOR.MINOR.PATCH), en el mismo cambio y sin que lo pidan. Contenido nuevo de reglas/facciones = MINOR; correcciones de texto o estilos = PATCH. Cambios sólo de documentación no suben versión.
- **Rebuild después de cada cambio**: `docker compose up -d --build` (cliente en http://localhost:8210).
- **Contenido**: después de tocar `server/src/data/*.ts`, correr `cd server && npm run check`. Los ids de pasos (`rules.ts`) son estables porque las facciones los referencian.
- **Textos**: resúmenes propios en castellano rioplatense, nunca copiar el texto oficial de FFG ni datos de otros repos. Los términos del juego van en inglés, como en los componentes (ships, units, speaker, trade goods, command tokens, strategy/fleet/tactic pool, reinforcements, Space Cannon, Sustain Damage, flagship, promissory note, strategy cards…); el resto del texto, en castellano.
- **Idiomas** (castellano, inglés, italiano): el contenido base está en castellano (`rules.ts`, `factions.ts`, `technologies.ts`) y las traducciones en `server/src/i18n/<lang>.rules.ts`, `<lang>.factions.ts` y `<lang>.techs.ts`, por id. Todo texto nuevo o cambiado en la base se actualiza también en cada idioma (`npm run check` falla si falta alguno). Los textos de la interfaz están en `client/src/i18n.tsx`. Los términos del juego quedan en inglés en todos los idiomas.
- **Tipos**: `server/src/types.ts` y `client/src/types.ts` son espejo; cambiar los dos.
- **Datos del servidor**: la IP, el usuario y las llaves del servidor de producción **nunca** van al repo (ni en docs, ni en scripts, ni en workflows). El deploy usa un runner self-hosted justamente para no necesitarlos.
- **Deploy**: pushear a `main` despliega solo. No correr `deploy.sh` a mano en local: hace `git reset --hard`.
- **Nada a `main` sin pedido**: al terminar un cambio, dejarlo en el working tree, probado con Docker local, y avisar. No commitear ni pushear a `main` hasta que el usuario pida "PR y merge"; recién ahí: rama, PR y merge (eso despliega).
- **Expansiones**: el juego base siempre; PoK, Codex y Thunder's Edge se apagan desde Partida (Thunder's Edge y las facciones de Codex necesitan PoK; sin PoK se ocultan mechs y líderes). Lo que es de una expansión opcional se marca con `expansion` (facción, paso o habilidad), `variant` (texto que cambia con la expansión: cartas revisadas, technologies Ω) o `replacedIn` (componente que la expansión saca). El filtro está en `client/src/content.ts`.
- **Turnero**: el estado de la partida está en `client/src/game.ts` (localStorage `ti4rl.game`; `load()` mezcla con los valores por defecto para migrar partidas guardadas) y las reglas de turnos en `client/src/turns.ts`, como funciones puras que devuelven un patch. Todo cambio pasa por `update(patch)`: en una partida compartida (`client/src/room.ts` + `server/src/rooms.ts`) los patches se reaplican sobre el estado del server si otro dispositivo cambió algo en el medio, así que conviene que sean funciones del estado (`(g) => …`) y no valores calculados de antemano. `me` es de cada dispositivo; el resto de `GameState` se comparte. Las pantallas están en `client/src/components/turn/`.
- **Draft del mapa**: los sistemas están en `server/src/data/tiles.ts` (cargados a mano desde las losetas; `/api/tiles`, sin traducción porque los nombres van en inglés). La lógica (geometría, slices, orden serpiente, armado del mapa) está en `client/src/draft.ts` como funciones puras; el estado vive en `GameState.draft`, así que se comparte como el resto. El mapa se calcula igual en todos los dispositivos: no meter azar en `buildMap`.
- **Mobile**: la app se usa en la mesa desde el celular; todo cambio de UI tiene que verse bien a ~380px.
- Nada de `window.confirm`/`alert`.
