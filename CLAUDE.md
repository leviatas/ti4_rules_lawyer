# CLAUDE.md

Reglamento vivo de Twilight Imperium 4. Ver README.md para la idea y el stack.

## Reglas de trabajo

- **Versionado en cada cambio de código**: subir la versión en `client/package.json` **y** `server/package.json`, al mismo número (MAJOR.MINOR.PATCH), en el mismo cambio y sin que lo pidan. Contenido nuevo de reglas/facciones = MINOR; correcciones de texto o estilos = PATCH. Cambios sólo de documentación no suben versión.
- **Rebuild después de cada cambio**: `docker compose up -d --build` (cliente en http://localhost:8210).
- **Contenido**: después de tocar `server/src/data/*.ts`, correr `cd server && npm run check`. Los ids de pasos (`rules.ts`) son estables porque las facciones los referencian.
- **Textos**: resúmenes propios en castellano rioplatense, nunca copiar el texto oficial de FFG ni datos de otros repos. Los términos del juego van en inglés, como en los componentes (ships, units, speaker, trade goods, command tokens, strategy/fleet/tactic pool, reinforcements, Space Cannon, Sustain Damage, flagship, promissory note, strategy cards…); el resto del texto, en castellano.
- **Tipos**: `server/src/types.ts` y `client/src/types.ts` son espejo; cambiar los dos.
- **Datos del servidor**: la IP, el usuario y las llaves del servidor de producción **nunca** van al repo (ni en docs, ni en scripts, ni en workflows). El deploy usa un runner self-hosted justamente para no necesitarlos.
- **Deploy**: pushear a `main` despliega solo. No correr `deploy.sh` a mano en local: hace `git reset --hard`.
- **Nada a `main` sin pedido**: al terminar un cambio, dejarlo en el working tree, probado con Docker local, y avisar. No commitear ni pushear a `main` hasta que el usuario pida "PR y merge"; recién ahí: rama, PR y merge (eso despliega).
- **Mobile**: la app se usa en la mesa desde el celular; todo cambio de UI tiene que verse bien a ~380px.
- Nada de `window.confirm`/`alert`.
