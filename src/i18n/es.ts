import type { Dictionary } from './fr';

/** Español. */
export const es: Dictionary = {
  meta: {
    name: 'Español',
    title: 'Cubora — aprende a resolver el cubo de Rubik',
    description:
      'Aprende a resolver el cubo de Rubik paso a paso en un cubo 3D y explora todos los algoritmos: F2L, OLL, PLL y patrones.',
  },
  app: {
    tagline: 'Resuelve el cubo, capa por capa',
    learn: 'Aprender',
    algorithms: 'Algoritmos',
    help: 'Ayuda',
    language: 'Idioma',
    modes: 'Modo',
    skip: 'Ir al contenido',
    version: 'Versión {v}',
    noWebgl:
      'Este navegador no puede mostrar el cubo en 3D (WebGL no está disponible). Las lecciones y las fórmulas siguen siendo legibles.',
  },
  colors: ['amarillo', 'naranja', 'verde', 'blanco', 'rojo', 'azul'],
  faces: {
    U: 'Arriba',
    D: 'Abajo',
    R: 'Derecha',
    L: 'Izquierda',
    F: 'Frente',
    B: 'Atrás',
  },
  player: {
    play: 'Reproducir',
    pause: 'Pausa',
    next: 'Movimiento siguiente',
    prev: 'Movimiento anterior',
    restart: 'Volver al principio',
    speed: 'Velocidad',
    position: 'Posición en la fórmula',
    moveOf: '{i} / {n}',
    empty: 'Elige una demostración para animarla aquí.',
    free: 'Cubo libre',
    viewReset: 'Centrar la vista',
    viewBelow: 'Ver desde abajo',
    viewAbove: 'Ver desde arriba',
    cube: 'Cubo en tres dimensiones. Arrastra para girarlo.',
    turnFace: 'Girar la cara de color {color}',
  },
  learn: {
    title: 'El curso',
    progress: '{n} de {total} capítulos completados',
    chapter: 'Capítulo {i}',
    goal: 'Objetivo',
    watch: 'Ver en el cubo',
    watching: 'En pantalla',
    tips: 'Para tener en cuenta',
    markDone: 'Entendido, siguiente capítulo',
    finish: 'Terminar el curso',
    done: 'Completado',
    previous: 'Capítulo anterior',
    moves: '{n} movimientos',
  },
  chapters: {
    pieces: {
      title: 'Entender el cubo',
      short: 'El cubo',
      goal: 'Saber de qué está hecho el cubo antes de girarlo.',
      paragraphs: [
        'El cubo tiene 26 piezas de tres tipos. Los 6 centros nunca cambian de sitio entre sí: el amarillo siempre está frente al blanco, el verde frente al azul y el naranja frente al rojo. El centro es el que da su color a una cara.',
        'Las 12 aristas llevan dos colores y las 8 esquinas llevan tres. Una arista nunca será una esquina: cada pieza tiene un único lugar en el cubo resuelto, el que indican sus colores.',
        'Por eso el cubo no se resuelve cara por cara, sino capa por capa: primero la de abajo, luego la del medio y al final la de arriba. Durante todo el curso, sostén el cubo con la cara blanca abajo y la amarilla arriba.',
      ],
      tips: ['Arrastra el dedo o el ratón sobre el cubo para mirarlo desde cualquier ángulo.'],
      demos: {
        centers: { title: 'Los 6 centros', text: 'Fijos: dan el color de cada cara.' },
        edges: { title: 'Las 12 aristas', text: 'Dos colores cada una, entre dos centros.' },
        corners: {
          title: 'Las 8 esquinas',
          text: 'Tres colores cada una, donde se encuentran tres caras.',
        },
        full: { title: 'Todo el cubo', text: 'Las 26 piezas juntas.' },
      },
    },
    notation: {
      title: 'Leer los movimientos',
      short: 'Notación',
      goal: 'Leer una fórmula como R U R’ U’ y saber reproducirla.',
      paragraphs: [
        'Cada cara tiene una letra, la inicial de su nombre en inglés: U (up, arriba), D (down, abajo), R (right, derecha), L (left, izquierda), F (front, frente), B (back, atrás).',
        'Una letra sola gira la cara un cuarto de vuelta en el sentido de las agujas del reloj, como si miraras esa cara de frente. Seguida de un apóstrofo (R’), gira en el otro sentido. Seguida de un 2 (R2), da media vuelta.',
        'Pruébalo: arrastra una pegatina para girar su fila, o usa los botones de abajo. Para girar la vista, arrastra junto al cubo. El color de una ficha es el del centro de la cara que hay que girar.',
      ],
      tips: [
        'Trampa clásica: para B y L, el sentido de las agujas del reloj se juzga mirando esa cara, no desde el frente.',
        'Los paréntesis de una fórmula no cambian nada: agrupan movimientos que se encadenan bien.',
        'Con el teclado: pulsa la letra de una cara, con Mayús para el sentido contrario.',
      ],
      demos: {},
    },
    cross: {
      title: 'La cruz blanca',
      short: 'Cruz blanca',
      goal: 'Colocar las cuatro aristas blancas alrededor del centro blanco, cada una alineada con el centro de su color.',
      paragraphs: [
        'Este paso no se memoriza, se entiende. Localiza una arista blanca, mira su segundo color y llévala entre el centro blanco y el centro de ese color.',
        'La cruz se construye abajo. Para seguir lo que ocurre ahí, usa el botón «Ver desde abajo» junto al cubo. Las piezas en gris todavía no cuentan.',
        'Una arista está bien colocada cuando sus dos colores tocan los dos centros correctos. Una cruz blanca cuyos lados no coinciden con los centros hay que rehacerla.',
      ],
      tips: [
        'Si un movimiento descoloca una arista ya puesta, deshazlo justo después de guardar la nueva: es lo que hace la R final del tercer ejemplo.',
      ],
      demos: {
        crossTop: {
          title: 'Arista arriba, blanco hacia arriba',
          text: 'Gira la cara superior hasta que el color lateral llegue a su centro y baja la arista con media vuelta.',
        },
        crossMiddle: {
          title: 'Arista en la capa del medio',
          text: 'Basta un cuarto de vuelta de la cara que lleva su color lateral para bajarla.',
        },
        crossFlip: {
          title: 'Arista arriba, blanco hacia un lado',
          text: 'Desplázala un paso, guárdala en la capa del medio y bájala como en el caso anterior.',
        },
      },
    },
    corners: {
      title: 'Las esquinas blancas',
      short: 'Esquinas blancas',
      goal: 'Completar la cara blanca y, con ella, toda la primera capa.',
      paragraphs: [
        'Busca en la capa de arriba una esquina con blanco. Sus otros dos colores indican su lugar: abajo, entre los dos centros de esos colores.',
        'Gira la cara superior para llevar la esquina justo encima de su lugar y luego gira el cubo entero para tener ese lugar abajo, al frente, a la derecha. Mira dónde está la pegatina blanca: hay tres casos, una fórmula para cada uno.',
      ],
      tips: [
        '¿Una esquina blanca está atascada abajo, en mal sitio o girada? Ponla al frente a la derecha y haz R U R’: sube a la capa de arriba, lista para colocarla.',
        'Al terminar, cada lado debe mostrar abajo una fila de tres pegatinas del color de su centro.',
      ],
      demos: {
        cornerRight: {
          title: 'El blanco mira a la derecha',
          text: 'El caso más sencillo: tres movimientos.',
        },
        cornerFront: {
          title: 'El blanco mira hacia ti',
          text: 'El mismo gesto en espejo, con la cara frontal.',
        },
        cornerUp: {
          title: 'El blanco mira hacia arriba',
          text: 'Primero se gira la esquina y después se vuelve al primer caso.',
        },
      },
    },
    middle: {
      title: 'La segunda capa',
      short: 'Segunda capa',
      goal: 'Colocar las cuatro aristas de la capa del medio.',
      paragraphs: [
        'En la capa de arriba, busca una arista sin amarillo. Gira la cara superior hasta que su color lateral llegue al centro igual y luego gira el cubo para tener esa cara delante de ti.',
        'Mira el color de la parte superior de la arista: es el del centro de la derecha o el del centro de la izquierda. Te dice hacia qué lado baja la arista.',
      ],
      tips: [
        '¿Una arista está en la segunda capa pero en mal sitio, o al revés? Haz una de las dos fórmulas para meter cualquier otra arista ahí: la tuya sube a la capa de arriba.',
        'Si arriba solo quedan aristas con amarillo, hay que sacar primero una arista mal colocada.',
      ],
      demos: {
        edgeRight: {
          title: 'La arista baja a la derecha',
          text: 'Se aparta la arista, se saca la esquina y se meten las dos juntas.',
        },
        edgeLeft: {
          title: 'La arista baja a la izquierda',
          text: 'El espejo exacto de la fórmula anterior.',
        },
      },
    },
    yellowCross: {
      title: 'La cruz amarilla',
      short: 'Cruz amarilla',
      goal: 'Hacer aparecer una cruz amarilla en la cara superior, sin preocuparse por los lados.',
      paragraphs: [
        'Mira solo las aristas de la cara superior: el amarillo dibuja un punto, una L, una línea o ya la cruz. Una sola fórmula pasa de un dibujo al siguiente.',
        'Todo depende de cómo sostienes el cubo antes de empezar: la L va en la esquina trasera izquierda y la línea se sostiene en horizontal.',
      ],
      tips: [
        'Ignora las esquinas: que muestren amarillo arriba o no carece de importancia en este paso.',
      ],
      demos: {
        line: {
          title: 'La línea',
          text: 'Línea en horizontal: una vez la fórmula y la cruz aparece.',
        },
        angle: {
          title: 'La L',
          text: 'L en la esquina trasera izquierda: dos veces la fórmula, pasando por la línea.',
        },
        dot: {
          title: 'El punto',
          text: 'Una vez la fórmula, media vuelta de la cara superior para recolocar la L y dos veces más.',
        },
      },
    },
    yellowEdges: {
      title: 'Las aristas amarillas',
      short: 'Aristas amarillas',
      goal: 'Alinear cada brazo de la cruz amarilla con el centro de su lado.',
      paragraphs: [
        'Gira la cara superior y cuenta las aristas cuyo color lateral coincide con su centro. Siempre se pueden alinear al menos dos.',
        'Si coinciden las cuatro, pasa al capítulo siguiente. Si dos aristas vecinas están bien, sostén el cubo para tenerlas a la derecha y atrás y haz la fórmula: intercambia las otras dos.',
        'Si las dos aristas correctas están una frente a otra, haz la fórmula una vez desde cualquier lado: después encontrarás dos aristas vecinas.',
      ],
      tips: ['La U final forma parte de la fórmula: sin ella, la cruz queda desplazada un paso.'],
      demos: {
        swap: {
          title: 'Intercambiar dos aristas',
          text: 'Las aristas de la derecha y de atrás no se mueven; las del frente y de la izquierda cambian de sitio.',
        },
      },
    },
    cornersPlace: {
      title: 'Colocar las esquinas amarillas',
      short: 'Colocar las esquinas',
      goal: 'Llevar cada esquina amarilla a su lugar, aunque todavía esté girada.',
      paragraphs: [
        'Una esquina está en su lugar cuando sus tres colores son los de los tres centros que la rodean, sin importar hacia dónde esté girada.',
        'Encuentra una esquina que ya esté en su lugar y sostén el cubo para tenerla arriba, al frente, a la derecha. La fórmula hace rotar las otras tres esquinas entre sí; a veces hay que hacerla dos veces.',
        '¿Ninguna esquina está en su lugar? Haz la fórmula una vez desde cualquier lado: una esquina quedará colocada.',
      ],
      tips: [
        'Las cuatro aristas no se mueven durante esta fórmula: si la cruz se deshace, es que se invirtió un movimiento.',
      ],
      demos: {
        cycle: {
          title: 'Rotar tres esquinas',
          text: 'La esquina del frente a la derecha se queda donde está y las otras tres avanzan un puesto.',
        },
      },
    },
    cornersOrient: {
      title: 'Orientar las esquinas amarillas',
      short: 'Orientar las esquinas',
      goal: 'Girar las últimas esquinas sobre sí mismas para terminar el cubo.',
      paragraphs: [
        'Sostén el cubo con una esquina mal orientada arriba, al frente, a la derecha. Repite R’ D’ R D hasta que el amarillo de esa esquina quede arriba: hacen falta dos o cuatro repeticiones.',
        'Después, no gires más el cubo en la mano. Gira solo la cara superior para traer la siguiente esquina al frente a la derecha y vuelve a empezar.',
        'Durante la operación, las dos primeras capas parecen totalmente deshechas. Es normal: se recomponen solas cuando se orienta la última esquina. Un último ajuste de la cara superior y el cubo está resuelto.',
      ],
      tips: [
        'La trampa de este paso: girar el cubo entero entre dos esquinas. Solo debe moverse la cara superior.',
        'Termina siempre los cuatro movimientos R’ D’ R D antes de mirar la esquina.',
      ],
      demos: {
        twist: {
          title: 'Dos esquinas por girar',
          text: 'Dos repeticiones para la primera esquina, un cuarto de vuelta de arriba y cuatro repeticiones para la segunda.',
        },
      },
    },
    practice: {
      title: 'Te toca a ti',
      short: 'Resolución guiada',
      goal: 'Seguir la resolución completa de un cubo mezclado, paso a paso.',
      paragraphs: [
        'Mezcla el cubo: la solución se calcula solo con las fórmulas del curso y se divide paso a paso. Pulsa reproducir o avanza movimiento a movimiento para repetir cada gesto en tu propio cubo.',
      ],
      tips: [
        'Para seguirlo con un cubo real, mézclalo con la mezcla indicada, con el amarillo arriba y el verde al frente.',
      ],
      demos: {},
    },
  },
  notation: {
    faces: 'Las seis caras',
    wide: 'Dos capas a la vez',
    slices: 'Capas centrales',
    rotations: 'Girar el cubo entero',
    advancedTitle: 'Para ir más lejos',
    advanced:
      'Las fórmulas avanzadas también usan minúsculas (r, l, u, d, f, b), que giran dos capas a la vez; M, E y S, las capas centrales; y x, y, z, que giran el cubo entero en la mano sin mezclar nada.',
    reset: 'Dejar el cubo como nuevo',
    undo: 'Deshacer el último movimiento',
  },
  practice: {
    scramble: 'Mezclar el cubo',
    again: 'Nueva mezcla',
    scrambleLabel: 'Mezcla',
    summary: 'Solución en {n} movimientos',
    nothing: 'Ya está en su sitio, no hay nada que girar.',
    current: 'Paso actual',
    edge: 'Arista {colors}',
    corner: 'Esquina {colors}',
    eject: 'Sacar una pieza mal colocada',
    alg: 'Aplicar la fórmula',
    adjust: 'Ajustar la cara superior',
    lesson: 'Repasar el capítulo',
    solved: 'Cubo resuelto',
  },
  library: {
    title: 'Biblioteca de algoritmos',
    lead: '{n} fórmulas comprobadas una a una en el modelo del cubo. Elige un caso para ver cómo se resuelve.',
    sets: {
      beginner: {
        title: 'Método principiante',
        desc: 'Las nueve fórmulas del curso, de la primera capa a la última esquina.',
      },
      f2l: {
        title: 'F2L',
        desc: 'Las dos primeras capas: insertar una esquina y su arista en un solo gesto.',
      },
      oll: {
        title: 'OLL',
        desc: 'Orientar la última capa: dejar la cara superior toda amarilla con una fórmula.',
      },
      pll: {
        title: 'PLL',
        desc: 'Permutar la última capa: devolver las piezas amarillas a su lugar con una fórmula.',
      },
      patterns: {
        title: 'Patrones',
        desc: 'Fórmulas para hacer sobre un cubo resuelto, por puro placer visual.',
      },
    },
    search: 'Buscar un caso o una fórmula',
    all: 'Todo',
    twoLook: '2-look',
    twoLookHint:
      'El subconjunto que conviene aprender primero: el mismo paso en dos fórmulas cortas.',
    count: '{n} casos',
    none: 'Ningún caso coincide. Borra la búsqueda o elige «Todo».',
    moves: '{n} movimientos',
    selected: 'Caso mostrado en el cubo',
    filters: 'Filtrar por familia',
    setsLabel: 'Conjuntos de algoritmos',
    grayNote: 'Las pegatinas grises son aquellas cuyo color no importa en este caso.',
  },
  groups: {
    firstLayer: 'Primera capa',
    secondLayer: 'Segunda capa',
    lastLayer: 'Última capa',
    f2lBasic: 'Inserciones básicas',
    f2lWhiteSide: 'Esquina arriba, blanco a un lado',
    f2lWhiteUp: 'Esquina arriba, blanco hacia arriba',
    f2lEdgeInSlot: 'Arista ya en su hueco',
    f2lCornerInSlot: 'Esquina ya en su hueco',
    f2lBothInSlot: 'Pareja en el hueco, mal colocada',
    ollCross: 'Cruz',
    ollDot: 'Punto',
    ollT: 'Formas en T',
    ollSquare: 'Cuadrados',
    ollC: 'Formas en C',
    ollW: 'Formas en W',
    ollCornersDone: 'Esquinas orientadas',
    ollP: 'Formas en P',
    ollI: 'Formas en I',
    ollFish: 'Peces',
    ollKnight: 'Caballos',
    ollAwkward: 'Formas raras',
    ollSmallL: 'L pequeñas',
    ollLightning: 'Rayos',
    pllEdges: 'Solo aristas',
    pllCorners: 'Solo esquinas',
    pllAdjacent: 'Intercambio de esquinas vecinas',
    pllDiagonal: 'Intercambio de esquinas en diagonal',
    patternClassic: 'Clásicos',
    patternAdvanced: 'Espectaculares',
  },
  cases: {
    'beginner-cornerRight': 'Esquina blanca, blanco a la derecha',
    'beginner-cornerFront': 'Esquina blanca, blanco al frente',
    'beginner-cornerUp': 'Esquina blanca, blanco arriba',
    'beginner-edgeRight': 'Arista del medio, hacia la derecha',
    'beginner-edgeLeft': 'Arista del medio, hacia la izquierda',
    'beginner-yellowCross': 'Cruz amarilla',
    'beginner-yellowEdges': 'Intercambio de aristas amarillas',
    'beginner-cornersPlace': 'Rotación de tres esquinas',
    'beginner-cornersOrient': 'Giro de las esquinas amarillas',
    'pattern-checkerboard': 'Tablero de ajedrez',
    'pattern-sixSpots': 'Seis puntos',
    'pattern-fourSpots': 'Cuatro puntos',
    'pattern-zigzag': 'Zigzag',
    'pattern-plus': 'Seis cruces',
    'pattern-wire': 'Alambre',
    'pattern-cubeInCube': 'Cubo dentro del cubo',
    'pattern-cubeInCubeInCube': 'Cubo dentro del cubo dentro del cubo',
    'pattern-snake': 'Serpiente',
    'pattern-superflip': 'Superflip',
  },
  help: {
    title: 'Cómo funciona',
    close: 'Cerrar',
    sections: [
      {
        title: 'Dos modos',
        body: 'Aprender sigue un curso de diez capítulos, desde el descubrimiento de las piezas hasta la resolución guiada de un cubo mezclado. Algoritmos reúne todas las fórmulas, ordenadas por método y por familia, cada una reproducible en el cubo.',
      },
      {
        title: 'El cubo',
        body: 'Arrastra el dedo o el ratón sobre el cubo para girarlo en el espacio. Los botones junto al cubo centran la vista o la llevan por debajo. Las pegatinas grises son las que no cuentan en el paso actual. En el capítulo Notación, arrastrar una pegatina gira su fila; arrastra junto al cubo para girar la vista.',
      },
      {
        title: 'El reproductor',
        body: 'Bajo el cubo, el reproductor ejecuta la fórmula elegida. Reprodúcela de corrido, avanza o retrocede un movimiento, cambia la velocidad o toca una ficha para saltar a ese movimiento. El color de una ficha es el del centro de la cara que hay que girar.',
      },
      {
        title: 'La notación',
        body: 'U, D, R, L, F, B: un cuarto de vuelta horario de la cara de arriba, abajo, derecha, izquierda, frente, atrás. Apóstrofo: sentido contrario. 2: media vuelta. Minúscula: dos capas. M, E, S: capas centrales. x, y, z: el cubo entero.',
      },
      {
        title: 'Tus datos',
        body: 'Tu progreso y tu idioma se guardan solo en este navegador. No se envía nada por Internet.',
      },
    ],
    shortcutsTitle: 'Atajos de teclado',
    shortcuts: [
      { keys: 'Espacio', action: 'Reproducir o pausar' },
      { keys: '← →', action: 'Movimiento anterior o siguiente' },
      { keys: 'Inicio', action: 'Volver al principio de la fórmula' },
      { keys: 'U D R L F B', action: 'Girar una cara (capítulo Notación)' },
      { keys: 'Mayús + letra', action: 'Girar en sentido contrario' },
    ],
  },
};
