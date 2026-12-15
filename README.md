# ti4_rules_lawyer

La idea es armar un reglamento "vivo" con las interacciones de cada raza. Vos le ponés a la app todas las razas en juego y el reglamento señala los lugares donde las razas aplican su habilidad, sobre las reglas básicas del juego.

## Cómo funciona

- El reglamento base está resumido en `server/src/data/rules.ts`, ordenado como se juega (preparación → estrategia → acción → acción táctica → estado → agenda). Cada paso tiene un id estable.
- Las facciones están en `server/src/data/factions.ts`. Cada habilidad dice en qué pasos aplica (`appliesTo`) y, si hace falta, una nota de cómo cambia la regla en ese paso (`notes`).
- En la app elegís las facciones de la mesa y cada paso del reglamento muestra las habilidades que lo modifican. La selección queda en la URL (`?f=sardakk,jolnar`) para compartir la mesa.

Los textos son resúmenes propios, no el texto oficial: ante la duda manda el Living Rules Reference y la hoja de facción. Para revisar ventanas de disparo se usó como referencia el bot [AsyncTI4](https://github.com/AsyncTI4/TI4_map_generator_bot).

### Agregar o corregir contenido

1. Editá `rules.ts` o `factions.ts`.
2. `cd server && npm run check`: valida que toda habilidad apunte a pasos existentes. El build de Docker corre lo mismo y falla si algo quedó colgando.

## Stack

- **client/**: React + TypeScript + Vite, servido por nginx (que también proxea `/api` al server).
- **server/**: Node + Express + TypeScript. Sirve el contenido por `/api/rules` y `/api/factions`.
- **Docker Compose** + **Cloudflare Tunnel** (servicio `cloudflared`, profile `cloudflare`).

## Desarrollo

```bash
# Con Docker (como en producción): http://localhost:8210
cp .env.example .env
docker compose up -d --build

# Sin Docker
cd server && npm install && npm run dev      # :4000
cd client && npm install && npm run dev      # :5173, proxea /api a :4000
```

## Deploy

Al pushear a `main`, el workflow `.github/workflows/deploy.yml` corre en un runner **self-hosted** instalado en el servidor, que ejecuta `deploy.sh`: `git fetch` + `reset --hard origin/main` + `docker compose up -d --build`.

El host, el usuario y las llaves del servidor **no están en el repo** ni en GitHub: el runner corre en el propio servidor y se conecta hacia afuera.

Puesta en marcha (una sola vez, en el servidor):

1. Clonar el repo en `~/proyectos/MisProyectos/ti4_rules_lawyer` (o definir la variable `DEPLOY_DIR` en GitHub → Settings → Secrets and variables → Actions → Variables).
2. `cp .env.example .env`, completar `CLOUDFLARE_TUNNEL_TOKEN` y descomentar `COMPOSE_PROFILES=cloudflare`.
3. En Cloudflare Zero Trust, el Public Hostname del túnel apunta a `http://client:80`.
4. Registrar un runner self-hosted para este repo (GitHub → Settings → Actions → Runners) e instalarlo como servicio.
