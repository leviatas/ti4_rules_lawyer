import type { RuleChapter } from '../types.js';

// Resumen de las reglas base de Twilight Imperium 4ª edición (y de Prophecy of
// Kings, marcado con `expansion: 'pok'`), redactado con palabras propias y organizado en el orden en que las
// cosas pasan en la mesa. No reemplaza al Living Rules Reference oficial: ante
// la duda, manda el LRR.
//
// Los ids de los pasos son estables: las facciones los referencian en
// `appliesTo`. Si renombrás uno, corré `npm run check` en server/ para ver qué
// habilidades quedaron colgando.

export const rules: RuleChapter[] = [
  {
    id: 'setup',
    title: 'Preparación',
    intro: 'Antes de la primera ronda se arma la galaxia y cada jugador recibe los componentes de su facción.',
    steps: [
      {
        id: 'setup.board',
        title: 'Armar la galaxia',
        text: [
          'Mecatol Rex va en el centro y se le pone encima el custodians token. Cada jugador coloca su home system en la posición que le corresponde según la cantidad de jugadores.',
          'Después, por turnos, los jugadores colocan los sistemas restantes en anillos alrededor de Mecatol Rex. Dos sistemas con wormhole del mismo tipo no deberían quedar adyacentes, y lo mismo vale para dos anomalies.',
        ],
      },
      {
        id: 'setup.components',
        title: 'Componentes de facción',
        text: [
          'Cada jugador toma su hoja de facción, sus technologies iniciales, units iniciales, command tokens (3 en el tactic pool, 3 en el fleet pool y 2 en el strategy pool), marcadores de control, promissory notes de facción y, con Prophecy of Kings, sus líderes (agent, commander y hero).',
          'Además, cada jugador recibe una copia de los promissory notes genéricos en su color y roba secret objectives: se queda con uno.',
        ],
      },
    ],
  },
  {
    id: 'strategy',
    title: 'Strategy phase',
    intro: 'Cada ronda empieza con la elección de strategy cards, que fijan el initiative order y dan una strategic action.',
    steps: [
      {
        id: 'strategy.start',
        title: 'Inicio de la fase',
        text: ['Cualquier efecto "al inicio de la strategy phase" se resuelve antes de que el speaker elija.'],
      },
      {
        id: 'strategy.pick',
        title: 'Elegir strategy cards',
        text: [
          'Empezando por el speaker y siguiendo en sentido horario, cada jugador elige una strategy card. Con 3 o 4 jugadores, se hace una segunda vuelta y cada uno termina con dos cartas.',
          'Al terminar, se pone 1 trade good sobre cada carta que nadie eligió; quien la tome en una ronda futura se lleva esos trade goods.',
        ],
      },
      {
        id: 'strategy.initiative',
        title: 'Initiative order',
        text: [
          'El número de la strategy card define el initiative order: juega primero quien tenga el número más bajo. Con dos cartas, cuenta la de número menor.',
          'Ese orden se usa durante la action phase y en la status phase.',
        ],
      },
    ],
  },
  {
    id: 'action',
    title: 'Action phase',
    intro: 'En initiative order, cada jugador hace una acción por turno hasta que todos pasan.',
    steps: [
      {
        id: 'action.turn',
        title: 'Turnos y tipos de acción',
        text: [
          'En su turno, el jugador activo hace una sola acción: táctica, estratégica o de componente. Si no quiere o no puede, pasa.',
          'No se puede pasar mientras se tenga una strategy card sin usar: primero hay que hacer su strategic action.',
        ],
      },
      {
        id: 'action.strategic',
        title: 'Strategic action',
        text: [
          'El jugador activo resuelve la habilidad principal de una de sus strategy cards y la da vuelta. Después, en orden horario, los demás pueden resolver la habilidad secundaria gastando 1 token de su strategy pool (salvo que la carta diga otra cosa).',
        ],
      },
      {
        id: 'action.component',
        title: 'Component action',
        text: [
          'Es una habilidad que dice "ACCIÓN:" y está en una action card, una technology, un promissory note, un líder, una relic, una hoja de facción u otro componente. Usarla consume el turno.',
        ],
      },
      {
        id: 'action.pass',
        title: 'Pasar',
        text: [
          'Quien pasa no hace más acciones esta ronda, aunque todavía puede resolver habilidades secundarias de strategy cards y jugar efectos que no sean acciones.',
          'Cuando todos pasaron, la action phase termina.',
        ],
      },
    ],
  },
  {
    id: 'cards',
    title: 'Strategy cards',
    intro: 'Resumen de la habilidad principal y la secundaria de cada carta. La secundaria cuesta 1 token del strategy pool salvo que se indique.',
    steps: [
      {
        id: 'card.leadership',
        title: '1 · Leadership',
        text: [
          'Principal: ganás 3 command tokens y además podés gastar influence para ganar más (1 token cada 3 de influence).',
          'Secundaria: gastar influence para ganar tokens (1 cada 3). Esta secundaria no cuesta token del strategy pool.',
        ],
      },
      {
        id: 'card.diplomacy',
        title: '2 · Diplomacy',
        text: [
          'Principal: elegís un sistema (que no sea Mecatol Rex) que contenga un planeta tuyo; cada otro jugador pone un command token de sus reinforcements en ese sistema. Después preparás hasta 2 planetas agotados.',
          'Secundaria: preparar hasta 2 planetas agotados.',
        ],
      },
      {
        id: 'card.politics',
        title: '3 · Politics',
        text: [
          'Principal: elegís un nuevo speaker, robás 2 action cards y mirás las 2 cartas de arriba del mazo de agendas, devolviendo cada una arriba o abajo.',
          'Secundaria: robar 2 action cards.',
        ],
      },
      {
        id: 'card.construction',
        title: '4 · Construction',
        text: [
          'Principal: colocás 1 PDS o 1 space dock en un planeta tuyo, y podés colocar 1 PDS adicional en un planeta tuyo.',
          'Secundaria: colocar 1 PDS o 1 space dock en un planeta tuyo; además ponés un command token de tus reinforcements en ese sistema.',
        ],
        variant: {
          expansion: 'te',
          text: [
            'Principal (Thunder\'s Edge): colocás 1 structure en un planeta tuyo o usás la Production de 1 de tus space docks; después colocás 1 structure más en un planeta tuyo.',
            'Secundaria (Thunder\'s Edge): gastás 1 token del strategy pool para colocar 1 structure en un planeta tuyo. Ya no se pone un command token en ese sistema.',
          ],
        },
      },
      {
        id: 'card.trade',
        title: '5 · Trade',
        text: [
          'Principal: ganás 3 trade goods, reponés tus commodities y podés elegir jugadores que también repongan las suyas sin pagar la secundaria.',
          'Secundaria: reponer commodities.',
        ],
      },
      {
        id: 'card.warfare',
        title: '6 · Warfare',
        text: [
          'Principal: retirás 1 de tus command tokens del tablero y lo ponés en cualquier pool; después podés redistribuir tus tokens.',
          'Secundaria: resolver la habilidad de Production de 1 space dock en tu home system (no hace falta activarlo).',
        ],
        variant: {
          expansion: 'te',
          text: [
            'Principal (Thunder\'s Edge): hacés una tactical action en cualquier sistema sin poner command token, aunque ya tenga uno tuyo; el sistema igual cuenta como activado. Podés redistribuir tus command tokens antes y después.',
            'Secundaria (Thunder\'s Edge): gastás 1 token del strategy pool para usar la Production de todas tus units en tu home system.',
          ],
        },
      },
      {
        id: 'card.technology',
        title: '7 · Technology',
        text: [
          'Principal: investigás 1 technology, y podés gastar 6 resources para investigar otra.',
          'Secundaria: gastar 4 resources para investigar 1 technology.',
        ],
      },
      {
        id: 'card.imperial',
        title: '8 · Imperial',
        text: [
          'Principal: podés anotarte inmediatamente un public objective si cumplís sus requisitos. Después ganás 1 punto si controlás Mecatol Rex; si no, robás 1 secret objective.',
          'Secundaria: robar 1 secret objective.',
        ],
      },
    ],
  },
  {
    id: 'tactical',
    title: 'Tactical action',
    intro: 'La acción principal del juego: activar un sistema y resolver, en orden, movement, space combat, invasion y Production.',
    steps: [
      {
        id: 'tactical.activation',
        title: '1 · Activation',
        text: [
          'Ponés un token de tu tactic pool en un sistema que no tenga ya un token tuyo. Ese es el sistema activo.',
          'No podés activar un sistema que ya tenga tu token, ni siquiera para producir.',
        ],
      },
      {
        id: 'tactical.movement',
        title: '2 · Movement',
        text: [
          'Podés mover al sistema activo cualquier cantidad de ships que estén en sistemas sin tu command token, siempre que su valor de movement alcance para llegar.',
          'Una ship no puede atravesar sistemas con ships enemigas (sí terminar el movement ahí). Las ships con capacity pueden llevar fighters y ground forces; las ground forces pueden subir en el sistema activo, en el de partida o en sistemas sin tu token por los que pase la ship.',
        ],
      },
      {
        id: 'tactical.space-cannon-offense',
        title: '2b · Space Cannon Offense',
        text: [
          'Después del movement, los jugadores con units con Space Cannon (como los PDS) en el sistema activo, o en sistemas adyacentes si tienen alcance, pueden disparar contra las ships del otro jugador en el sistema activo.',
        ],
      },
      {
        id: 'space-combat.start',
        title: '3 · Space combat: inicio',
        text: [
          'Si en el sistema activo hay ships de dos jugadores, hay space combat. Los efectos "al inicio del space combat" se resuelven antes de la primera ronda.',
        ],
      },
      {
        id: 'space-combat.afb',
        title: '3a · Anti-Fighter Barrage',
        text: [
          'Sólo en la primera ronda: las units con Anti-Fighter Barrage tiran contra los fighters enemigos. Cada hit destruye un fighter; los hits que sobran se pierden.',
        ],
      },
      {
        id: 'space-combat.round-start',
        title: '3b · Inicio de cada ronda y anuncio de retirada',
        text: [
          'Se resuelven los efectos "al inicio de una ronda de combate". Después el defensor, y luego el atacante, pueden anunciar una retirada, que se hace al final de la ronda.',
        ],
      },
      {
        id: 'space-combat.rolls',
        title: '3c · Tirar dados',
        text: [
          'Cada jugador tira un dado por cada ship (algunas tiran más de uno). Cada resultado igual o mayor al valor de combate de la ship es un hit.',
        ],
      },
      {
        id: 'space-combat.hits',
        title: '3d · Asignar hits',
        text: [
          'Cada jugador asigna los hits que recibió a sus propias ships. Una ship con Sustain Damage puede anular un hit dándose vuelta como dañada; si no, queda destruida.',
        ],
      },
      {
        id: 'space-combat.round-end',
        title: '3e · Fin de la ronda y retirada',
        text: [
          'Si alguien anunció retirada, mueve todas sus ships a un sistema adyacente que tenga sus units o un planeta suyo (y que no tenga ships enemigas), y pone ahí un command token de sus reinforcements.',
          'Si los dos jugadores siguen teniendo ships, se juega otra ronda.',
        ],
      },
      {
        id: 'combat.end',
        title: 'Fin de un combate (espacial o terrestre)',
        text: [
          'El combate termina cuando uno o ambos jugadores no tienen units participando. Gana quien conserva units; si nadie, no hay ganador.',
          'Las units destruidas vuelven a los reinforcements de su dueño.',
        ],
      },
      {
        id: 'invasion.bombardment',
        title: '4a · Bombardment',
        text: [
          'Las units con Bombardment en el sistema activo pueden tirar contra un planeta y destruir ground forces. No se puede bombardear planetas con Planetary Shield (salvo con War Sun).',
        ],
      },
      {
        id: 'invasion.commit',
        title: '4b · Desembarcar ground forces',
        text: [
          'Podés bajar ground forces desde tus ships en el sistema activo a uno o más planetas de ese sistema.',
        ],
      },
      {
        id: 'invasion.space-cannon-defense',
        title: '4c · Space Cannon Defense',
        text: [
          'Las units con Space Cannon en un planeta invadido pueden disparar contra las ground forces que acaban de desembarcar ahí.',
        ],
      },
      {
        id: 'ground-combat.start',
        title: '4d · Ground combat: inicio',
        text: [
          'Si en un planeta hay ground forces de dos jugadores, se resuelve un ground combat. Los efectos "al inicio del ground combat" van antes de la primera ronda.',
        ],
      },
      {
        id: 'ground-combat.round-start',
        title: '4e · Inicio de cada ronda terrestre',
        text: ['Se resuelven los efectos "al inicio de una ronda de ground combat", antes de tirar dados.'],
      },
      {
        id: 'ground-combat.rolls',
        title: '4f · Tiradas y hits terrestres',
        text: [
          'Como en el espacio: cada jugador tira un dado por cada ground force, cuenta hits y los asigna a sus propias units. No hay retirada.',
        ],
      },
      {
        id: 'ground-combat.round-end',
        title: '4g · Fin de cada ronda terrestre',
        text: ['Se resuelven los efectos "al final de una ronda de ground combat". Si ambos conservan fuerzas, otra ronda.'],
      },
      {
        id: 'invasion.control',
        title: '4h · Tomar control del planeta',
        text: [
          'Si al final de la invasion tenés ground forces en un planeta que no controlabas, ganás su control: ponés tu marcador y lo tomás agotado. Las structures (PDS, space docks) de otro jugador que quedaran en el planeta se destruyen.',
          'Con Prophecy of Kings, la primera vez que ganás un planeta que nadie controlaba, lo explorás.',
        ],
      },
      {
        id: 'tactical.production',
        title: '5 · Production',
        text: [
          'Podés usar la habilidad Production de cada unit tuya en el sistema activo. El valor de Production es cuántas units se pueden construir; hay que pagar su costo en resources.',
          'Las ships aparecen en el espacio del sistema activo y las ground forces en el planeta del space dock. No podés producir ships en un sistema con ships enemigas.',
        ],
      },
      {
        id: 'tactical.end',
        title: 'Fin de la tactical action',
        text: ['Se resuelven los efectos "después de resolver una tactical action".'],
      },
    ],
  },
  {
    id: 'concepts',
    title: 'Conceptos generales',
    intro: 'Reglas que se consultan en varios momentos de la partida.',
    steps: [
      {
        id: 'concept.adjacency',
        title: 'Adyacencia y wormholes',
        text: [
          'Dos sistemas son adyacentes si sus hexágonos comparten un lado. Además, todos los sistemas con wormhole del mismo tipo (alfa con alfa, beta con beta) son adyacentes entre sí.',
        ],
      },
      {
        id: 'concept.anomalies',
        title: 'Anomalies',
        text: [
          'Cinturón de asteroides: las ships no pueden entrar ni atravesarlo. Supernova: igual, no se puede entrar ni atravesar.',
          'Nebula: una ship sólo puede entrar si es el sistema activo, y las que empiezan ahí tienen move 1. El defensor en una nebula suma +1 a sus tiradas de combate.',
          'Gravity rift: las ships que salen de uno o lo atraviesan ganan +1 de movement (una sola vez aunque atraviesen varios), pero cada una tira un dado y con 1-3 se retira del tablero junto con lo que transporta. También se tira al retirarse a través de uno.',
        ],
      },
      {
        id: 'concept.entropic-scar',
        title: 'Entropic Scar (Thunder\'s Edge)',
        expansion: 'te',
        text: [
          'Anomaly nueva. Ninguna unit ability (Sustain Damage, Production, Planetary Shield, Space Cannon, Bombardment, Deploy, Anti-Fighter Barrage) se puede usar ni por units que estén adentro ni contra ellas. Las habilidades de texto de las cartas sí funcionan.',
          'Si un wormhole se fuera a colocar en una Entropic Scar, se descarta. Al inicio de la status phase, quien tenga ships en una Entropic Scar puede gastar 1 token de su strategy pool para ganar una de sus technologies de facción.',
        ],
      },
      {
        id: 'concept.fleet-pool',
        title: 'Fleet pool y límite de ships',
        text: [
          'La cantidad de ships que no son fighters que podés tener en un mismo sistema es igual a la cantidad de tokens en tu fleet pool. Si te pasás, elegís y retirás el exceso.',
        ],
      },
      {
        id: 'concept.capacity',
        title: 'Capacity',
        text: [
          'Cada ship con capacity puede transportar esa cantidad de fighters y ground forces. Los fighters y las ground forces en el espacio que superen la capacity de un sistema se retiran.',
        ],
      },
      {
        id: 'concept.transactions',
        title: 'Transactions y vecinos',
        text: [
          'Durante tu turno podés hacer una transaction con cada vecino: intercambiar trade goods, commodities, promissory notes y, con Prophecy of Kings, fragmentos de relic. Los acuerdos verbales no obligan.',
          'Son vecinos los jugadores con units o planetas en sistemas adyacentes entre sí o en el mismo sistema. Las commodities recibidas se convierten en trade goods.',
        ],
      },
      {
        id: 'concept.action-cards',
        title: 'Action cards y límite de mano',
        text: [
          'El límite de mano es 7 action cards; si tenés más, descartás hasta 7. Se roban principalmente en la status phase y con la carta Politics.',
        ],
      },
      {
        id: 'concept.technology',
        title: 'Investigar technology',
        text: [
          'Para investigar una technology necesitás tener una technology del mismo color por cada símbolo de prerrequisito que tenga. Los planetas con especialidad tecnológica pueden usarse para ignorar un prerrequisito de ese color.',
          'Las unit upgrades reemplazan a la unit base en tu hoja de facción.',
        ],
      },
      {
        id: 'concept.custodians',
        title: 'Custodians token y Mecatol Rex',
        text: [
          'Para desembarcar ground forces en Mecatol Rex mientras el custodians token está ahí, tenés que gastar 6 de influence. El que retira el token gana 1 victory point y desde la ronda siguiente se juega la agenda phase.',
        ],
      },
      {
        id: 'concept.exploration',
        title: 'Exploration (PoK)',
        expansion: 'pok',
        text: [
          'Cuando ganás el control de un planeta que nadie había controlado, robás una carta del mazo de exploration de su tipo (cultural, peligroso o industrial) y la resolvés. Los sistemas frontier se exploran con un token cuando una ship tuya entra en ellos.',
          'Los fragmentos de relic se juntan para cambiarlos por relics.',
        ],
      },
      {
        id: 'concept.coexist',
        title: 'Coexistir (Thunder\'s Edge)',
        expansion: 'te',
        text: [
          'Algunos efectos permiten que tus units coexistan con las de otro jugador en un planeta: no hay ground combat y no ganás el control. Si ya lo controlabas, el control pasa al otro jugador, agotado. Las structures que coexisten siempre están bloqueadas.',
          'Lo que agregues después a ese planeta también coexiste. Las units que coexisten se pueden bombardear y se les puede iniciar combate desembarcando ahí. Si tus units quedan solas en el planeta, ganás su control.',
        ],
      },
      {
        id: 'concept.expeditions',
        title: 'Expedition a Thunder\'s Edge (Thunder\'s Edge)',
        expansion: 'te',
        text: [
          'Thunder\'s Edge arranca fuera del tablero con su lado de expedition dividido en 6 porciones. Al final de tu turno podés reclamar una porción libre pagando su costo: 5 resources, 5 influence, 3 trade goods, descartar 2 action cards, descartar 1 secret objective sin cumplir o agotar 1 planeta con especialidad tecnológica.',
          'Ponés un control token tuyo en esa porción; nadie más la puede reclamar. La primera vez que reclamás una porción ganás el breakthrough de tu facción. Podés reclamar varias en la partida, siempre distintas. Cuando se reclaman las 6, Thunder\'s Edge entra al tablero.',
        ],
      },
      {
        id: 'concept.breakthroughs',
        title: 'Breakthroughs y synergy (Thunder\'s Edge)',
        expansion: 'te',
        text: [
          'Cada facción tiene un breakthrough: una habilidad nueva que se gana, casi siempre, con la expedition. Además da synergy entre dos colores de technology: una technology o especialidad de uno de esos colores puede contar como del otro para investigar y para objetivos (como uno u otro, nunca los dos a la vez).',
          'Cada vez que alguien gana su breakthrough, si The Fracture no está en juego, tira 1 dado: con 1 o 10 entra en juego.',
        ],
      },
      {
        id: 'concept.fracture',
        title: 'The Fracture (Thunder\'s Edge)',
        expansion: 'te',
        text: [
          'Zona de sistemas que no está conectada con el resto de la galaxia: quien la pone en juego la coloca en un borde del tablero con las neutral units que indican sus losetas. Sólo se llega por los ingress tokens, que se ponen en sistemas con especialidad tecnológica (según los colores de synergy de quien la trajo) y en Thunder\'s Edge o Mecatol Rex.',
          'Las neutral units siempre combaten con quien comparta su espacio y cuentan como units de "otro jugador" para los efectos; si hay que decidir algo por ellas, decide el speaker. Al ganar por primera vez un planeta de The Fracture con ícono de relic, robás una relic.',
        ],
      },
      {
        id: 'concept.leaders',
        title: 'Líderes (PoK)',
        expansion: 'pok',
        text: [
          'Cada facción tiene un agent (se agota al usarlo y se prepara en la status phase), un commander (se desbloquea cumpliendo una condición y queda siempre activo) y un hero (se desbloquea con 3 objetivos cumplidos y se purga al usarlo).',
        ],
      },
      {
        id: 'concept.capture',
        title: 'Capturar units (PoK)',
        expansion: 'pok',
        text: [
          'Una unit capturada se pone sobre la hoja de facción de quien la captura. No puede usarse; si es una ship o ground force vuelve a su dueño cuando el captor la libera.',
        ],
      },
      {
        id: 'concept.victory',
        title: 'Ganar la partida',
        text: [
          'Gana el primer jugador en llegar a 10 victory points (14 en la variante larga). Si varios llegan a la vez en la status phase, gana el que tenga mejor initiative order.',
        ],
      },
    ],
  },
  {
    id: 'status',
    title: 'Status phase',
    intro: 'Mantenimiento entre rondas, en este orden.',
    steps: [
      {
        id: 'status.start',
        title: 'Inicio de la fase',
        text: ['Se resuelven los efectos "al inicio de la status phase".'],
      },
      {
        id: 'status.entropic-scar',
        title: 'Entropic Scar (Thunder\'s Edge)',
        expansion: 'te',
        text: ['También al inicio: quien tenga ships en una Entropic Scar puede gastar 1 token del strategy pool para ganar una de sus technologies de facción.'],
      },
      {
        id: 'status.score',
        title: '1 · Anotar objetivos',
        text: [
          'En initiative order, cada jugador puede anotarse 1 public objective y 1 secret objective cuyos requisitos cumpla. Para anotarse public objectives tenés que controlar todos los planetas de tu home system.',
        ],
      },
      {
        id: 'status.reveal',
        title: '2 · Revelar public objective',
        text: ['El speaker revela el siguiente public objective.'],
      },
      {
        id: 'status.draw-action-cards',
        title: '3 · Robar action cards',
        text: ['Cada jugador roba 1 action card.'],
      },
      {
        id: 'status.remove-tokens',
        title: '4 · Retirar command tokens',
        text: ['Cada jugador retira sus command tokens del tablero y los devuelve a sus reinforcements.'],
      },
      {
        id: 'status.gain-tokens',
        title: '5 · Ganar y redistribuir tokens',
        text: ['Cada jugador gana 2 command tokens y puede redistribuir todos sus tokens entre tactic pool, fleet pool y strategy pool.'],
      },
      {
        id: 'status.ready',
        title: '6-8 · Preparar, reparar y devolver cartas',
        text: [
          'Se preparan las cartas agotadas (planetas, technologies, agents), se reparan las units dañadas y se devuelven las strategy cards al área común.',
        ],
      },
      {
        id: 'status.end',
        title: 'Fin de la fase',
        text: ['Se resuelven los efectos "al final de la status phase". Si el custodians token ya no está en Mecatol Rex, sigue la agenda phase; si no, empieza una nueva ronda.'],
      },
    ],
  },
  {
    id: 'agenda',
    title: 'Agenda phase',
    intro: 'Se juega a partir de la ronda siguiente a que se retire el custodians token. Se resuelven dos agendas.',
    steps: [
      {
        id: 'agenda.reveal',
        title: '1 · Revelar agenda',
        text: ['El speaker revela la carta de arriba del mazo de agendas y la lee en voz alta, con sus posibles resultados.'],
      },
      {
        id: 'agenda.vote',
        title: '2 · Votar',
        text: [
          'Empezando por el jugador a la izquierda del speaker y terminando con el speaker, cada uno vota por un resultado agotando planetas: cada planeta da votes iguales a su influence. También se puede abstener.',
        ],
      },
      {
        id: 'agenda.resolve',
        title: '3 · Resolver el resultado',
        text: [
          'Gana el resultado con más votes; en caso de empate decide el speaker. Las laws quedan en juego; las directives se resuelven y se descartan.',
          'Después de las dos agendas, se preparan todos los planetas.',
        ],
      },
    ],
  },
];
