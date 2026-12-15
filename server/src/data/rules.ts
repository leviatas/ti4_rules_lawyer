import type { RuleChapter } from '../types.js';

// Resumen de las reglas base de Twilight Imperium 4ª edición (con Prophecy of
// Kings), redactado con palabras propias y organizado en el orden en que las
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
          'Mecatol Rex va en el centro y se le pone encima el token de custodios. Cada jugador coloca su sistema natal en la posición que le corresponde según la cantidad de jugadores.',
          'Después, por turnos, los jugadores colocan los sistemas restantes en anillos alrededor de Mecatol Rex. Dos sistemas con agujero de gusano del mismo tipo no deberían quedar adyacentes, y lo mismo vale para dos anomalías.',
        ],
      },
      {
        id: 'setup.components',
        title: 'Componentes de facción',
        text: [
          'Cada jugador toma su hoja de facción, sus tecnologías iniciales, unidades iniciales, tokens de mando (3 en la reserva táctica, 3 en la de flota y 2 en la de estrategia), marcadores de control, pagarés de facción y sus líderes (agente, comandante y héroe).',
          'Además, cada jugador recibe una copia de los pagarés genéricos en su color y roba objetivos secretos: se queda con uno.',
        ],
      },
    ],
  },
  {
    id: 'strategy',
    title: 'Fase de estrategia',
    intro: 'Cada ronda empieza con la elección de cartas de estrategia, que fijan el orden de iniciativa y dan una acción estratégica.',
    steps: [
      {
        id: 'strategy.start',
        title: 'Inicio de la fase',
        text: ['Cualquier efecto "al inicio de la fase de estrategia" se resuelve antes de que el orador elija.'],
      },
      {
        id: 'strategy.pick',
        title: 'Elegir cartas de estrategia',
        text: [
          'Empezando por el orador y siguiendo en sentido horario, cada jugador elige una carta de estrategia. Con 3 o 4 jugadores, se hace una segunda vuelta y cada uno termina con dos cartas.',
          'Al terminar, se pone 1 bien comercial sobre cada carta que nadie eligió; quien la tome en una ronda futura se lleva esos bienes.',
        ],
      },
      {
        id: 'strategy.initiative',
        title: 'Orden de iniciativa',
        text: [
          'El número de la carta de estrategia define el orden de iniciativa: juega primero quien tenga el número más bajo. Con dos cartas, cuenta la de número menor.',
          'Ese orden se usa durante la fase de acción y en la fase de estado.',
        ],
      },
    ],
  },
  {
    id: 'action',
    title: 'Fase de acción',
    intro: 'En orden de iniciativa, cada jugador hace una acción por turno hasta que todos pasan.',
    steps: [
      {
        id: 'action.turn',
        title: 'Turnos y tipos de acción',
        text: [
          'En su turno, el jugador activo hace una sola acción: táctica, estratégica o de componente. Si no quiere o no puede, pasa.',
          'No se puede pasar mientras se tenga una carta de estrategia sin usar: primero hay que hacer su acción estratégica.',
        ],
      },
      {
        id: 'action.strategic',
        title: 'Acción estratégica',
        text: [
          'El jugador activo resuelve la habilidad principal de una de sus cartas de estrategia y la da vuelta. Después, en orden horario, los demás pueden resolver la habilidad secundaria gastando 1 token de su reserva de estrategia (salvo que la carta diga otra cosa).',
        ],
      },
      {
        id: 'action.component',
        title: 'Acción de componente',
        text: [
          'Es una habilidad que dice "ACCIÓN:" y está en una carta de acción, una tecnología, un pagaré, un líder, una reliquia, una hoja de facción u otro componente. Usarla consume el turno.',
        ],
      },
      {
        id: 'action.pass',
        title: 'Pasar',
        text: [
          'Quien pasa no hace más acciones esta ronda, aunque todavía puede resolver habilidades secundarias de cartas de estrategia y jugar efectos que no sean acciones.',
          'Cuando todos pasaron, la fase de acción termina.',
        ],
      },
    ],
  },
  {
    id: 'cards',
    title: 'Cartas de estrategia',
    intro: 'Resumen de la habilidad principal y la secundaria de cada carta. La secundaria cuesta 1 token de estrategia salvo que se indique.',
    steps: [
      {
        id: 'card.leadership',
        title: '1 · Liderazgo',
        text: [
          'Principal: ganás 3 tokens de mando y además podés gastar influencia para ganar más (1 token cada 3 de influencia).',
          'Secundaria: gastar influencia para ganar tokens (1 cada 3). Esta secundaria no cuesta token de estrategia.',
        ],
      },
      {
        id: 'card.diplomacy',
        title: '2 · Diplomacia',
        text: [
          'Principal: elegís un sistema (que no sea Mecatol Rex) que contenga un planeta tuyo; cada otro jugador pone un token de su reserva en ese sistema. Después preparás hasta 2 planetas agotados.',
          'Secundaria: preparar hasta 2 planetas agotados.',
        ],
      },
      {
        id: 'card.politics',
        title: '3 · Política',
        text: [
          'Principal: elegís un nuevo orador, robás 2 cartas de acción y mirás las 2 cartas de arriba del mazo de agendas, devolviendo cada una arriba o abajo.',
          'Secundaria: robar 2 cartas de acción.',
        ],
      },
      {
        id: 'card.construction',
        title: '4 · Construcción',
        text: [
          'Principal: colocás 1 SDP o 1 muelle espacial en un planeta tuyo, y podés colocar 1 SDP adicional en un planeta tuyo.',
          'Secundaria: colocar 1 SDP o 1 muelle espacial en un planeta tuyo; además ponés un token de tu reserva en ese sistema.',
        ],
      },
      {
        id: 'card.trade',
        title: '5 · Comercio',
        text: [
          'Principal: ganás 3 bienes comerciales, reponés tus mercancías y podés elegir jugadores que también repongan las suyas sin pagar la secundaria.',
          'Secundaria: reponer mercancías.',
        ],
      },
      {
        id: 'card.warfare',
        title: '6 · Guerra',
        text: [
          'Principal: retirás 1 de tus tokens de mando del tablero y lo ponés en cualquier reserva; después podés redistribuir tus tokens.',
          'Secundaria: resolver la habilidad de producción de 1 muelle espacial en tu sistema natal (no hace falta activarlo).',
        ],
      },
      {
        id: 'card.technology',
        title: '7 · Tecnología',
        text: [
          'Principal: investigás 1 tecnología, y podés gastar 6 recursos para investigar otra.',
          'Secundaria: gastar 4 recursos para investigar 1 tecnología.',
        ],
      },
      {
        id: 'card.imperial',
        title: '8 · Imperial',
        text: [
          'Principal: podés anotarte inmediatamente un objetivo público si cumplís sus requisitos. Después ganás 1 punto si controlás Mecatol Rex; si no, robás 1 objetivo secreto.',
          'Secundaria: robar 1 objetivo secreto.',
        ],
      },
    ],
  },
  {
    id: 'tactical',
    title: 'Acción táctica',
    intro: 'La acción principal del juego: activar un sistema y resolver, en orden, movimiento, combate espacial, invasión y producción.',
    steps: [
      {
        id: 'tactical.activation',
        title: '1 · Activación',
        text: [
          'Ponés un token de tu reserva táctica en un sistema que no tenga ya un token tuyo. Ese es el sistema activo.',
          'No podés activar un sistema que ya tenga tu token, ni siquiera para producir.',
        ],
      },
      {
        id: 'tactical.movement',
        title: '2 · Movimiento',
        text: [
          'Podés mover al sistema activo cualquier cantidad de naves que estén en sistemas sin tu token de mando, siempre que su valor de movimiento alcance para llegar.',
          'Una nave no puede atravesar sistemas con naves enemigas (sí terminar el movimiento ahí). Las naves con capacidad pueden llevar cazas y fuerzas terrestres; las fuerzas terrestres pueden subir en el sistema activo, en el de partida o en sistemas sin tu token por los que pase la nave.',
        ],
      },
      {
        id: 'tactical.space-cannon-offense',
        title: '2b · Cañón espacial ofensivo',
        text: [
          'Después del movimiento, los jugadores con unidades con Cañón espacial (como los SDP) en el sistema activo, o en sistemas adyacentes si tienen alcance, pueden disparar contra las naves del otro jugador en el sistema activo.',
        ],
      },
      {
        id: 'space-combat.start',
        title: '3 · Combate espacial: inicio',
        text: [
          'Si en el sistema activo hay naves de dos jugadores, hay combate espacial. Los efectos "al inicio del combate espacial" se resuelven antes de la primera ronda.',
        ],
      },
      {
        id: 'space-combat.afb',
        title: '3a · Barrera antiaérea',
        text: [
          'Sólo en la primera ronda: las unidades con Barrera antiaérea tiran contra los cazas enemigos. Cada impacto destruye un caza; los impactos que sobran se pierden.',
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
          'Cada jugador tira un dado por cada nave (algunas tiran más de uno). Cada resultado igual o mayor al valor de combate de la nave es un impacto.',
        ],
      },
      {
        id: 'space-combat.hits',
        title: '3d · Asignar impactos',
        text: [
          'Cada jugador asigna los impactos que recibió a sus propias naves. Una nave con Soportar daño puede anular un impacto dándose vuelta como dañada; si no, queda destruida.',
        ],
      },
      {
        id: 'space-combat.round-end',
        title: '3e · Fin de la ronda y retirada',
        text: [
          'Si alguien anunció retirada, mueve todas sus naves a un sistema adyacente que tenga sus unidades o un planeta suyo (y que no tenga naves enemigas), y pone ahí un token de su reserva.',
          'Si los dos jugadores siguen teniendo naves, se juega otra ronda.',
        ],
      },
      {
        id: 'combat.end',
        title: 'Fin de un combate (espacial o terrestre)',
        text: [
          'El combate termina cuando uno o ambos jugadores no tienen unidades participando. Gana quien conserva unidades; si nadie, no hay ganador.',
          'Las unidades destruidas vuelven a los refuerzos de su dueño.',
        ],
      },
      {
        id: 'invasion.bombardment',
        title: '4a · Bombardeo',
        text: [
          'Las unidades con Bombardeo en el sistema activo pueden tirar contra un planeta y destruir fuerzas terrestres. No se puede bombardear planetas con escudo planetario (salvo con War Sun).',
        ],
      },
      {
        id: 'invasion.commit',
        title: '4b · Desembarcar fuerzas terrestres',
        text: [
          'Podés bajar fuerzas terrestres desde tus naves en el sistema activo a uno o más planetas de ese sistema.',
        ],
      },
      {
        id: 'invasion.space-cannon-defense',
        title: '4c · Cañón espacial defensivo',
        text: [
          'Las unidades con Cañón espacial en un planeta invadido pueden disparar contra las fuerzas terrestres que acaban de desembarcar ahí.',
        ],
      },
      {
        id: 'ground-combat.start',
        title: '4d · Combate terrestre: inicio',
        text: [
          'Si en un planeta hay fuerzas terrestres de dos jugadores, se resuelve un combate terrestre. Los efectos "al inicio del combate terrestre" van antes de la primera ronda.',
        ],
      },
      {
        id: 'ground-combat.round-start',
        title: '4e · Inicio de cada ronda terrestre',
        text: ['Se resuelven los efectos "al inicio de una ronda de combate terrestre", antes de tirar dados.'],
      },
      {
        id: 'ground-combat.rolls',
        title: '4f · Tiradas e impactos terrestres',
        text: [
          'Como en el espacio: cada jugador tira un dado por cada fuerza terrestre, cuenta impactos y los asigna a sus propias unidades. No hay retirada.',
        ],
      },
      {
        id: 'ground-combat.round-end',
        title: '4g · Fin de cada ronda terrestre',
        text: ['Se resuelven los efectos "al final de una ronda de combate terrestre". Si ambos conservan fuerzas, otra ronda.'],
      },
      {
        id: 'invasion.control',
        title: '4h · Tomar control del planeta',
        text: [
          'Si al final de la invasión tenés fuerzas terrestres en un planeta que no controlabas, ganás su control: ponés tu marcador y lo tomás agotado. Las unidades estructurales (SDP, muelles) de otro jugador que quedaran en el planeta se destruyen.',
          'Con Prophecy of Kings, la primera vez que ganás un planeta que nadie controlaba, lo explorás.',
        ],
      },
      {
        id: 'tactical.production',
        title: '5 · Producción',
        text: [
          'Podés usar la habilidad Producción de cada unidad tuya en el sistema activo. El valor de Producción es cuántas unidades se pueden construir; hay que pagar su costo en recursos.',
          'Las naves aparecen en el espacio del sistema activo y las fuerzas terrestres en el planeta del muelle espacial. No podés producir naves en un sistema con naves enemigas.',
        ],
      },
      {
        id: 'tactical.end',
        title: 'Fin de la acción táctica',
        text: ['Se resuelven los efectos "después de resolver una acción táctica".'],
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
        title: 'Adyacencia y agujeros de gusano',
        text: [
          'Dos sistemas son adyacentes si sus hexágonos comparten un lado. Además, todos los sistemas con agujero de gusano del mismo tipo (alfa con alfa, beta con beta) son adyacentes entre sí.',
        ],
      },
      {
        id: 'concept.anomalies',
        title: 'Anomalías',
        text: [
          'Cinturón de asteroides: las naves no pueden entrar ni atravesarlo. Supernova: igual, no se puede entrar ni atravesar.',
          'Nebulosa: una nave sólo puede entrar si es el sistema activo, y las que empiezan ahí tienen movimiento 1. El defensor en una nebulosa suma +1 a sus tiradas de combate.',
          'Grieta gravitatoria: las naves que salen de ella o la atraviesan ganan +1 de movimiento, pero tiran un dado y con 1-3 se destruyen.',
        ],
      },
      {
        id: 'concept.fleet-pool',
        title: 'Reserva de flota y límite de naves',
        text: [
          'La cantidad de naves que no son cazas que podés tener en un mismo sistema es igual a la cantidad de tokens en tu reserva de flota. Si te pasás, elegís y retirás el exceso.',
        ],
      },
      {
        id: 'concept.capacity',
        title: 'Capacidad',
        text: [
          'Cada nave con capacidad puede transportar esa cantidad de cazas y fuerzas terrestres. Los cazas y las fuerzas terrestres en el espacio que superen la capacidad de un sistema se retiran.',
        ],
      },
      {
        id: 'concept.transactions',
        title: 'Transacciones y vecinos',
        text: [
          'Durante tu turno podés hacer una transacción con cada vecino: intercambiar bienes comerciales, mercancías, pagarés y fragmentos de reliquia. Los acuerdos verbales no obligan.',
          'Son vecinos los jugadores con unidades o planetas en sistemas adyacentes entre sí o en el mismo sistema. Las mercancías recibidas se convierten en bienes comerciales.',
        ],
      },
      {
        id: 'concept.action-cards',
        title: 'Cartas de acción y límite de mano',
        text: [
          'El límite de mano es 7 cartas de acción; si tenés más, descartás hasta 7. Se roban principalmente en la fase de estado y con la carta Política.',
        ],
      },
      {
        id: 'concept.technology',
        title: 'Investigar tecnología',
        text: [
          'Para investigar una tecnología necesitás tener una tecnología del mismo color por cada símbolo de prerrequisito que tenga. Los planetas con especialidad tecnológica pueden usarse para ignorar un prerrequisito de ese color.',
          'Las mejoras de unidad reemplazan a la unidad base en tu hoja de facción.',
        ],
      },
      {
        id: 'concept.custodians',
        title: 'Token de custodios y Mecatol Rex',
        text: [
          'Para desembarcar fuerzas terrestres en Mecatol Rex mientras el token de custodios está ahí, tenés que gastar 6 de influencia. El que retira el token gana 1 punto de victoria y desde la ronda siguiente se juega la fase de agenda.',
        ],
      },
      {
        id: 'concept.exploration',
        title: 'Exploración (PoK)',
        text: [
          'Cuando ganás el control de un planeta que nadie había controlado, robás una carta del mazo de exploración de su tipo (cultural, peligroso o industrial) y la resolvés. Los sistemas frontera se exploran con un token cuando una nave tuya entra en ellos.',
          'Los fragmentos de reliquia se juntan para cambiarlos por reliquias.',
        ],
      },
      {
        id: 'concept.leaders',
        title: 'Líderes (PoK)',
        text: [
          'Cada facción tiene un agente (se agota al usarlo y se prepara en la fase de estado), un comandante (se desbloquea cumpliendo una condición y queda siempre activo) y un héroe (se desbloquea con 3 objetivos cumplidos y se purga al usarlo).',
        ],
      },
      {
        id: 'concept.capture',
        title: 'Capturar unidades',
        text: [
          'Una unidad capturada se pone sobre la hoja de facción de quien la captura. No puede usarse; si es una nave o fuerza terrestre vuelve a su dueño cuando el captor la libera.',
        ],
      },
      {
        id: 'concept.victory',
        title: 'Ganar la partida',
        text: [
          'Gana el primer jugador en llegar a 10 puntos de victoria (14 en la variante larga). Si varios llegan a la vez en la fase de estado, gana el que tenga mejor orden de iniciativa.',
        ],
      },
    ],
  },
  {
    id: 'status',
    title: 'Fase de estado',
    intro: 'Mantenimiento entre rondas, en este orden.',
    steps: [
      {
        id: 'status.start',
        title: 'Inicio de la fase',
        text: ['Se resuelven los efectos "al inicio de la fase de estado".'],
      },
      {
        id: 'status.score',
        title: '1 · Anotar objetivos',
        text: [
          'En orden de iniciativa, cada jugador puede anotarse 1 objetivo público y 1 objetivo secreto cuyos requisitos cumpla. Para anotarse objetivos públicos tenés que controlar todos los planetas de tu sistema natal.',
        ],
      },
      {
        id: 'status.reveal',
        title: '2 · Revelar objetivo público',
        text: ['El orador revela el siguiente objetivo público.'],
      },
      {
        id: 'status.draw-action-cards',
        title: '3 · Robar cartas de acción',
        text: ['Cada jugador roba 1 carta de acción.'],
      },
      {
        id: 'status.remove-tokens',
        title: '4 · Retirar tokens de mando',
        text: ['Cada jugador retira sus tokens de mando del tablero y los devuelve a sus refuerzos.'],
      },
      {
        id: 'status.gain-tokens',
        title: '5 · Ganar y redistribuir tokens',
        text: ['Cada jugador gana 2 tokens de mando y puede redistribuir todos sus tokens entre las reservas táctica, de flota y de estrategia.'],
      },
      {
        id: 'status.ready',
        title: '6-8 · Preparar, reparar y devolver cartas',
        text: [
          'Se preparan las cartas agotadas (planetas, tecnologías, agentes), se reparan las unidades dañadas y se devuelven las cartas de estrategia al área común.',
        ],
      },
      {
        id: 'status.end',
        title: 'Fin de la fase',
        text: ['Se resuelven los efectos "al final de la fase de estado". Si el token de custodios ya no está en Mecatol Rex, sigue la fase de agenda; si no, empieza una nueva ronda.'],
      },
    ],
  },
  {
    id: 'agenda',
    title: 'Fase de agenda',
    intro: 'Se juega a partir de la ronda siguiente a que se retire el token de custodios. Se resuelven dos agendas.',
    steps: [
      {
        id: 'agenda.reveal',
        title: '1 · Revelar agenda',
        text: ['El orador revela la carta de arriba del mazo de agendas y la lee en voz alta, con sus posibles resultados.'],
      },
      {
        id: 'agenda.vote',
        title: '2 · Votar',
        text: [
          'Empezando por el jugador a la izquierda del orador y terminando con el orador, cada uno vota por un resultado agotando planetas: cada planeta da votos iguales a su influencia. También se puede abstener.',
        ],
      },
      {
        id: 'agenda.resolve',
        title: '3 · Resolver el resultado',
        text: [
          'Gana el resultado con más votos; en caso de empate decide el orador. Las leyes quedan en juego; las directivas se resuelven y se descartan.',
          'Después de las dos agendas, se preparan todos los planetas.',
        ],
      },
    ],
  },
];
