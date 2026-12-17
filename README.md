# ti4_rules_lawyer

La idea es armar un reglamento "vivo" con las interacciones de cada raza. Vos le ponés a la app todas las razas en juego y el reglamento señala los lugares donde las razas aplican su habilidad, sobre las reglas básicas del juego.

## Cómo funciona

- El reglamento base está resumido en `server/src/data/rules.ts`, ordenado como se juega (preparación → estrategia → acción → acción táctica → estado → agenda). Cada paso tiene un id estable.
- Las facciones están en `server/src/data/factions.ts`. Cada habilidad dice en qué pasos aplica (`appliesTo`) y, si hace falta, una nota de cómo cambia la regla en ese paso (`notes`).
- Las technologies que no son de facción están en `server/src/data/technologies.ts`, con los mismos `appliesTo`.
- Expansiones: el juego base siempre; Prophecy of Kings (facciones, mechs, líderes, exploration, technologies nuevas), Codex y Thunder's Edge (sus 5 facciones, breakthroughs, Entropic Scar, expeditions, The Fracture, coexistir y las strategy cards revisadas) se prenden o apagan desde Partida.
- Cada efecto (habilidad, tecnología, nave insignia, mech, agente, comandante, héroe o pagaré) dice además quién lo usa en una acción táctica (`roles`: `actor` = quien activa, `defender` = el atacado, `others` = terceros; por defecto actor y defensor). Si en un paso puntual cambia, se pisa con `stepRoles`. En los pagarés, el rol es el de quien lo tiene. Comandantes y héroes llevan su condición de desbloqueo (`unlock`).
- La app tiene cuatro pestañas (abajo en el celular, arriba en escritorio):
  - **Partida**: facciones de la mesa, la tuya y el speaker; ronda y fase; qué efectos de la mesa se disparan en la fase actual; puntos de victoria. Se guarda en el dispositivo (localStorage), sin login.
  - **Commanders y heroes**: en Partida se marca cuándo cada jugador desbloquea su commander y su hero (y cuándo se purga el hero); sus efectos sólo aparecen en el reglamento, las fases y el asistente mientras están activos. También se pueden dejar todos en juego.
  - **Technologies**: a cada jugador se le asignan las technologies genéricas que consigue (con la fase donde se disparan) y sus efectos aparecen en las fases y el asistente. Las de facción y los breakthroughs se toman todos en juego o se van asignando a medida que se consiguen.
  - **Turnero de mesa** (pensado para un solo dispositivo en el centro de la mesa), dentro de Partida:
    - Lugares en orden horario con color por jugador y speaker al azar.
    - Strategy phase: elección de cartas desde el speaker (dos vueltas con 3 o 4 jugadores), trade goods acumulados en las cartas que nadie eligió, token 0 de Naalu e intercambio de cartas.
    - Action phase: turnos por iniciativa, strategy/tactical/pass (no deja pasar si le queda una strategy card), component actions de la facción activa y atajos al asistente.
    - Status phase como checklist y agenda phase con votación (orden de voto, abstención, Nekro no vota, empates).
    - Reloj de partida y por jugador, pausa, deshacer, reiniciar fase, barra de decisión, aviso de inactividad y pantalla final con ranking.
  - **Acción**: elegís qué vas a hacer (atacar/invadir a alguien, mover, jugar una carta de estrategia, votar una agenda) y te arma la secuencia de pasos con lo tuyo, lo del rival, lo de terceros y los pagarés que pueden aparecer.
  - **Reglas**: el reglamento completo con los efectos de la mesa marcados en cada paso.
  - **Facciones**: todo lo de cada facción de la mesa, con links a los pasos donde aplica.
- **Mapa (draft)**: Milty draft para 6 jugadores. Arma slices parejas de 5 sistemas (3 azules y 2 rojos, como mucho un wormhole y un legendary por slice) con los sistemas del juego base y PoK; cada jugador elige en orden serpiente una slice, una facción y su lugar en el orden de speaker. Muestra el mapa que va quedando, el map string para Tabletop Simulator y, al terminar, carga facciones, lugares y speaker en Partida. Tiene parámetros de balance (diferencia máxima de valor entre slices, rango de valor por slice y pesos para cada legendary, anomaly, wormhole y especialidad tecnológica) y, antes de la primera elección, se pueden editar las slices a mano intercambiando sistemas. En una partida compartida cada jugador elige su nombre y sólo puede elegir cuando le toca; el celular vibra y la pestaña Mapa se marca cuando es su turno.
- **Partida compartida**: "Compartir partida" la sube al server con un código de 5 letras y da un link (`?p=CÓDIGO`). Cada jugador que lo abre ve y toca la misma partida en vivo (Server-Sent Events); su facción queda en su celular. Las partidas se guardan en el volumen `rooms` de Docker y se borran solas tras 30 días sin cambios.
- Sin partida compartida, la selección de facciones queda en la URL (`?f=sardakk,jolnar`) para compartir la mesa.
- **Idioma**: castellano, inglés o italiano, desde el selector de arriba (se guarda en el dispositivo; la primera vez toma el idioma del navegador). Los términos del juego quedan en inglés en todos, como en los componentes.

Los textos son resúmenes propios, no el texto oficial: ante la duda manda el Living Rules Reference y la hoja de facción. Para revisar ventanas de disparo se usó como referencia el bot [AsyncTI4](https://github.com/AsyncTI4/TI4_map_generator_bot).

### Agregar o corregir contenido

1. Editá `rules.ts`, `factions.ts` o `technologies.ts`.
2. Actualizá la traducción en `server/src/i18n/` (`en.*.ts`, `it.*.ts`), por id.
3. `cd server && npm run check`: valida que toda habilidad apunte a pasos existentes y que cada idioma tenga todos los textos. El build de Docker corre lo mismo y falla si algo quedó colgando.

### Agregar un idioma

1. En el server: `server/src/i18n/<lang>.rules.ts`, `<lang>.factions.ts` y `<lang>.techs.ts` (copiando la forma de `en.*`) y sumarlo a `LANGS` y `TRANSLATIONS` en `server/src/i18n/index.ts`.
2. En el cliente: sumarlo a `LANGS` y escribir su diccionario en `client/src/i18n.tsx` (TypeScript marca las claves que falten).

## Stack

- **client/**: React + TypeScript + Vite, servido por nginx (que también proxea `/api` al server).
- **server/**: Node + Express + TypeScript. Sirve el contenido por `/api/rules?lang=` y `/api/factions?lang=` (`es`, `en`, `it`).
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

## Íconos

Los íconos de `client/public/icons` son de terceros y no tienen licencia libre: los de facciones del juego base, PoK y Keleres, technologies, traits y legendary vienen del pack "TI4 Icons" (2022-06-30); los de las facciones de Thunder's Edge, del repo del bot de AsyncTI4 (`AsyncTI4/TI4_map_generator_bot`, cuya licencia excluye el arte), pasados a silueta. Los símbolos del juego son de Fantasy Flight Games.
