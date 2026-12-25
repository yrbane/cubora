/**
 * Français — langue de référence.
 * Les autres langues doivent reproduire exactement cette structure
 * (mêmes clés, mêmes longueurs de listes, mêmes paramètres {entre accolades}) :
 * le typage l'impose à la compilation et tests/i18n.test.ts le vérifie.
 */
export const fr = {
  meta: {
    name: 'Français',
    title: 'Cubora — apprendre à résoudre le Rubik’s Cube',
    description:
      'Apprends à résoudre le Rubik’s Cube pas à pas sur un cube 3D, puis explore tous les algorithmes : F2L, OLL, PLL et motifs.',
  },
  app: {
    tagline: 'Résous le cube, couche par couche',
    learn: 'Apprendre',
    algorithms: 'Algorithmes',
    help: 'Aide',
    language: 'Langue',
    modes: 'Mode',
    skip: 'Aller au contenu',
    version: 'Version {v}',
    noWebgl:
      'Ce navigateur ne peut pas afficher le cube en 3D (WebGL indisponible). Les leçons et les formules restent lisibles.',
  },
  /** Couleurs dans l'ordre des faces : haut, droite, avant, bas, gauche, arrière. */
  colors: ['jaune', 'orange', 'vert', 'blanc', 'rouge', 'bleu'],
  faces: {
    U: 'Haut',
    D: 'Bas',
    R: 'Droite',
    L: 'Gauche',
    F: 'Avant',
    B: 'Arrière',
  },
  player: {
    play: 'Lire',
    pause: 'Pause',
    next: 'Mouvement suivant',
    prev: 'Mouvement précédent',
    restart: 'Revenir au début',
    speed: 'Vitesse',
    position: 'Position dans la formule',
    moveOf: '{i} / {n}',
    empty: 'Choisis une démonstration pour l’animer ici.',
    free: 'Cube libre',
    viewReset: 'Recentrer la vue',
    viewBelow: 'Voir par-dessous',
    viewAbove: 'Voir par-dessus',
    cube: 'Cube en trois dimensions. Fais glisser pour le tourner.',
    turnFace: 'Tourner la face {color}',
  },
  learn: {
    title: 'Le cours',
    progress: '{n} sur {total} chapitres terminés',
    chapter: 'Chapitre {i}',
    goal: 'Objectif',
    watch: 'Voir sur le cube',
    watching: 'À l’écran',
    tips: 'À garder en tête',
    markDone: 'J’ai compris, chapitre suivant',
    finish: 'Terminer le cours',
    done: 'Terminé',
    previous: 'Chapitre précédent',
    moves: '{n} mouvements',
  },
  chapters: {
    pieces: {
      title: 'Comprendre le cube',
      short: 'Le cube',
      goal: 'Savoir de quoi le cube est fait avant de le tourner.',
      paragraphs: [
        'Le cube compte 26 pièces, de trois sortes. Les 6 centres ne changent jamais de place les uns par rapport aux autres : le jaune reste toujours en face du blanc, le vert en face du bleu, l’orange en face du rouge. C’est le centre qui donne sa couleur à une face.',
        'Les 12 arêtes portent deux couleurs, les 8 coins en portent trois. Une arête ne deviendra jamais un coin : chaque pièce n’a qu’une place possible sur le cube résolu, celle que désignent ses couleurs.',
        'On ne résout donc pas le cube face par face, mais couche par couche : d’abord l’étage du bas, puis celui du milieu, enfin celui du haut. Pendant tout le cours, tiens le cube face blanche en bas et face jaune en haut.',
      ],
      tips: [
        'Fais glisser le doigt ou la souris sur le cube pour le regarder sous tous les angles.',
      ],
      demos: {
        centers: { title: 'Les 6 centres', text: 'Fixes : ils donnent la couleur de chaque face.' },
        edges: { title: 'Les 12 arêtes', text: 'Deux couleurs chacune, entre deux centres.' },
        corners: {
          title: 'Les 8 coins',
          text: 'Trois couleurs chacun, à la rencontre de trois faces.',
        },
        full: { title: 'Tout le cube', text: 'Les 26 pièces ensemble.' },
      },
    },
    notation: {
      title: 'Lire les mouvements',
      short: 'Notation',
      goal: 'Lire une formule comme R U R’ U’ et savoir la reproduire.',
      paragraphs: [
        'Chaque face a une lettre, l’initiale de son nom anglais : U (up, haut), D (down, bas), R (right, droite), L (left, gauche), F (front, avant), B (back, arrière).',
        'Une lettre seule fait tourner la face d’un quart de tour dans le sens des aiguilles d’une montre, comme si tu regardais cette face bien en face. Suivie d’une apostrophe (R’), elle tourne dans l’autre sens. Suivie d’un 2 (R2), elle fait un demi-tour.',
        'Essaie : fais glisser un autocollant pour tourner sa rangée, ou utilise les boutons ci-dessous. Pour tourner la vue, fais glisser à côté du cube. La couleur d’une pastille est celle du centre de la face à tourner.',
      ],
      tips: [
        'Piège classique : pour B et L, le sens des aiguilles d’une montre se juge en regardant la face concernée, pas depuis l’avant.',
        'Les parenthèses dans une formule ne changent rien : elles regroupent des mouvements qui s’enchaînent bien.',
        'Au clavier : tape la lettre d’une face, avec la touche Maj pour le sens inverse.',
      ],
      demos: {},
    },
    cross: {
      title: 'La croix blanche',
      short: 'Croix blanche',
      goal: 'Placer les quatre arêtes blanches autour du centre blanc, chacune alignée avec le centre de sa couleur.',
      paragraphs: [
        'Cette étape ne s’apprend pas par cœur, elle se comprend. Repère une arête blanche, regarde sa deuxième couleur, et amène-la entre le centre blanc et le centre de cette couleur.',
        'La croix se construit en bas. Pour suivre ce qui s’y passe, utilise le bouton « Voir par-dessous » à côté du cube. Les pièces grisées ne comptent pas pour l’instant.',
        'Une arête est bien posée quand ses deux couleurs touchent les deux bons centres. Une croix blanche dont les côtés ne correspondent pas aux centres est à refaire.',
      ],
      tips: [
        'Si un mouvement dérange une arête déjà posée, défais-le juste après avoir rangé la nouvelle : c’est le rôle du R final dans le troisième exemple.',
      ],
      demos: {
        crossTop: {
          title: 'Arête en haut, blanc vers le haut',
          text: 'Tourne la face du haut jusqu’à ce que la couleur de côté rejoigne son centre, puis descends l’arête d’un demi-tour.',
        },
        crossMiddle: {
          title: 'Arête dans la couche du milieu',
          text: 'Un quart de tour de la face qui porte sa couleur de côté suffit à la descendre.',
        },
        crossFlip: {
          title: 'Arête en haut, blanc sur le côté',
          text: 'Décale-la d’un cran, range-la dans la couche du milieu, puis descends-la comme dans le cas précédent.',
        },
      },
    },
    corners: {
      title: 'Les coins blancs',
      short: 'Coins blancs',
      goal: 'Compléter la face blanche et, du même coup, toute la première couche.',
      paragraphs: [
        'Cherche dans la couche du haut un coin qui porte du blanc. Ses deux autres couleurs indiquent sa place : en bas, entre les deux centres de ces couleurs.',
        'Tourne la face du haut pour amener le coin juste au-dessus de sa place, puis tourne le cube entier pour avoir cette place en bas, devant, à droite. Regarde alors où se trouve l’autocollant blanc : il y a trois cas, une formule pour chacun.',
      ],
      tips: [
        'Un coin blanc est coincé en bas, au mauvais endroit ou mal tourné ? Place-le devant à droite et fais R U R’ : il remonte dans la couche du haut, prêt à être rangé.',
        'À la fin, chaque côté doit montrer en bas une rangée de trois autocollants de la couleur de son centre.',
      ],
      demos: {
        cornerRight: {
          title: 'Le blanc regarde à droite',
          text: 'Le cas le plus simple : trois mouvements.',
        },
        cornerFront: {
          title: 'Le blanc regarde vers toi',
          text: 'Le même geste en miroir, avec la face avant.',
        },
        cornerUp: {
          title: 'Le blanc regarde en haut',
          text: 'On fait d’abord pivoter le coin, puis on retombe sur le premier cas.',
        },
      },
    },
    middle: {
      title: 'La deuxième couche',
      short: 'Deuxième couche',
      goal: 'Ranger les quatre arêtes de l’étage du milieu.',
      paragraphs: [
        'Dans la couche du haut, cherche une arête sans jaune. Tourne la face du haut jusqu’à ce que sa couleur de côté rejoigne le centre identique, puis tourne le cube pour avoir cette face devant toi.',
        'Regarde la couleur du dessus de l’arête : c’est celle du centre de droite ou du centre de gauche. Elle te dit de quel côté descendre l’arête.',
      ],
      tips: [
        'Une arête est dans la deuxième couche mais à la mauvaise place, ou à l’envers ? Fais l’une des deux formules pour y glisser n’importe quelle autre arête : la tienne remonte en haut.',
        'S’il ne reste en haut que des arêtes avec du jaune, c’est qu’il faut déloger une arête mal rangée.',
      ],
      demos: {
        edgeRight: {
          title: 'L’arête descend à droite',
          text: 'On écarte l’arête, on sort le coin, puis on rentre les deux ensemble.',
        },
        edgeLeft: {
          title: 'L’arête descend à gauche',
          text: 'Le miroir exact de la formule précédente.',
        },
      },
    },
    yellowCross: {
      title: 'La croix jaune',
      short: 'Croix jaune',
      goal: 'Faire apparaître une croix jaune sur la face du haut, sans se soucier des côtés.',
      paragraphs: [
        'Ne regarde que les arêtes de la face du haut : le jaune y dessine un point, un L, une ligne ou déjà la croix. Une seule formule fait passer d’un dessin au suivant.',
        'Tout se joue dans la façon de tenir le cube avant de lancer la formule : le L se place dans le coin arrière gauche, la ligne se tient à l’horizontale.',
      ],
      tips: [
        'Ignore les coins : qu’ils montrent du jaune sur le dessus ou non n’a aucune importance à cette étape.',
      ],
      demos: {
        line: {
          title: 'La ligne',
          text: 'Ligne à l’horizontale : une fois la formule, et la croix est là.',
        },
        angle: {
          title: 'Le L',
          text: 'L dans le coin arrière gauche : deux fois la formule, en passant par la ligne.',
        },
        dot: {
          title: 'Le point',
          text: 'Une fois la formule, un demi-tour du haut pour replacer le L, puis deux fois encore.',
        },
      },
    },
    yellowEdges: {
      title: 'Les arêtes jaunes',
      short: 'Arêtes jaunes',
      goal: 'Aligner chaque branche de la croix jaune avec le centre de son côté.',
      paragraphs: [
        'Tourne la face du haut et compte les arêtes dont la couleur de côté correspond à son centre. On peut toujours en aligner au moins deux.',
        'Si les quatre correspondent, passe au chapitre suivant. Si deux arêtes voisines sont bonnes, tiens le cube pour les avoir à droite et à l’arrière, puis fais la formule : elle échange les deux autres.',
        'Si les deux bonnes arêtes sont face à face, fais la formule une première fois depuis n’importe quel côté : tu retrouveras ensuite deux arêtes voisines.',
      ],
      tips: [
        'Le dernier U fait partie de la formule : sans lui, la croix reste décalée d’un cran.',
      ],
      demos: {
        swap: {
          title: 'Échanger deux arêtes',
          text: 'Les arêtes de droite et de l’arrière restent en place ; celles de devant et de gauche s’échangent.',
        },
      },
    },
    cornersPlace: {
      title: 'Placer les coins jaunes',
      short: 'Placer les coins',
      goal: 'Amener chaque coin jaune à sa place, même s’il est encore mal tourné.',
      paragraphs: [
        'Un coin est à sa place quand ses trois couleurs sont celles des trois centres qui l’entourent, peu importe dans quel sens il est tourné.',
        'Trouve un coin déjà à sa place et tiens le cube pour l’avoir en haut, devant, à droite. La formule fait tourner les trois autres coins entre eux ; il faut parfois la faire deux fois.',
        'Aucun coin n’est à sa place ? Fais la formule une fois depuis n’importe quel côté : un coin s’y mettra.',
      ],
      tips: [
        'Les quatre arêtes ne bougent pas pendant cette formule : si la croix se défait, c’est qu’un mouvement a été inversé.',
      ],
      demos: {
        cycle: {
          title: 'Faire tourner trois coins',
          text: 'Le coin devant à droite reste où il est, les trois autres avancent d’une place.',
        },
      },
    },
    cornersOrient: {
      title: 'Orienter les coins jaunes',
      short: 'Orienter les coins',
      goal: 'Tourner les derniers coins sur eux-mêmes pour terminer le cube.',
      paragraphs: [
        'Tiens le cube avec un coin mal orienté en haut, devant, à droite. Répète R’ D’ R D jusqu’à ce que le jaune de ce coin soit sur le dessus : il faut deux ou quatre répétitions.',
        'Ensuite, ne tourne plus le cube dans ta main. Tourne seulement la face du haut pour amener le coin suivant devant à droite, et recommence.',
        'Pendant l’opération, les deux premières couches ont l’air complètement défaites. C’est normal : elles se reforment d’elles-mêmes quand le dernier coin est orienté. Un dernier réglage de la face du haut, et le cube est résolu.',
      ],
      tips: [
        'Le piège de cette étape : tourner le cube entier entre deux coins. Seule la face du haut doit bouger.',
        'Va toujours au bout des quatre mouvements R’ D’ R D avant de regarder le coin.',
      ],
      demos: {
        twist: {
          title: 'Deux coins à retourner',
          text: 'Deux répétitions pour le premier coin, un quart de tour du haut, quatre répétitions pour le second.',
        },
      },
    },
    practice: {
      title: 'À toi de jouer',
      short: 'Résolution guidée',
      goal: 'Suivre la résolution complète d’un cube mélangé, étape par étape.',
      paragraphs: [
        'Mélange le cube : la solution est calculée avec les seules formules du cours, puis découpée étape par étape. Lance la lecture, ou avance mouvement par mouvement pour reproduire chaque geste sur ton propre cube.',
      ],
      tips: [
        'Pour suivre avec un vrai cube, mélange-le avec la formule de mélange affichée, face jaune en haut et face verte devant.',
      ],
      demos: {},
    },
  },
  notation: {
    faces: 'Les six faces',
    wide: 'Deux couches à la fois',
    slices: 'Tranches du milieu',
    rotations: 'Tourner le cube entier',
    advancedTitle: 'Pour aller plus loin',
    advanced:
      'Les formules avancées utilisent aussi les minuscules (r, l, u, d, f, b), qui tournent deux couches à la fois ; M, E et S, les tranches du milieu ; et x, y, z, qui tournent le cube entier dans la main sans rien mélanger.',
    reset: 'Remettre le cube à neuf',
    undo: 'Annuler le dernier mouvement',
  },
  practice: {
    scramble: 'Mélanger le cube',
    again: 'Nouveau mélange',
    scrambleLabel: 'Mélange',
    summary: 'Solution en {n} mouvements',
    nothing: 'Déjà en place, rien à tourner.',
    current: 'Étape en cours',
    edge: 'Arête {colors}',
    corner: 'Coin {colors}',
    eject: 'Déloger une pièce mal rangée',
    alg: 'Appliquer la formule',
    adjust: 'Régler la face du haut',
    lesson: 'Revoir le chapitre',
    solved: 'Cube résolu',
  },
  library: {
    title: 'Bibliothèque d’algorithmes',
    lead: '{n} formules vérifiées une à une sur le modèle du cube. Choisis un cas pour le voir se résoudre.',
    sets: {
      beginner: {
        title: 'Méthode débutant',
        desc: 'Les neuf formules du cours, de la première couche au dernier coin.',
      },
      f2l: {
        title: 'F2L',
        desc: 'Les deux premières couches : ranger d’un seul geste un coin et son arête.',
      },
      oll: {
        title: 'OLL',
        desc: 'Orienter la dernière couche : rendre la face du haut entièrement jaune en une formule.',
      },
      pll: {
        title: 'PLL',
        desc: 'Permuter la dernière couche : remettre les pièces jaunes à leur place en une formule.',
      },
      patterns: {
        title: 'Motifs',
        desc: 'Des formules à faire sur un cube résolu, pour le plaisir des yeux.',
      },
    },
    search: 'Chercher un cas ou une formule',
    all: 'Tout',
    twoLook: '2-look',
    twoLookHint:
      'Le sous-ensemble à apprendre en premier : la même étape en deux formules courtes.',
    count: '{n} cas',
    none: 'Aucun cas ne correspond. Efface la recherche ou choisis « Tout ».',
    moves: '{n} mouvements',
    selected: 'Cas affiché sur le cube',
    filters: 'Filtrer par famille',
    setsLabel: 'Jeux d’algorithmes',
    grayNote: 'Les autocollants gris sont ceux dont la couleur n’a pas d’importance pour ce cas.',
  },
  groups: {
    firstLayer: 'Première couche',
    secondLayer: 'Deuxième couche',
    lastLayer: 'Dernière couche',
    f2lBasic: 'Insertions de base',
    f2lWhiteSide: 'Coin en haut, blanc sur le côté',
    f2lWhiteUp: 'Coin en haut, blanc vers le haut',
    f2lEdgeInSlot: 'Arête déjà dans son logement',
    f2lCornerInSlot: 'Coin déjà dans son logement',
    f2lBothInSlot: 'Paire dans le logement, mal rangée',
    ollCross: 'Croix',
    ollDot: 'Point',
    ollT: 'Formes en T',
    ollSquare: 'Carrés',
    ollC: 'Formes en C',
    ollW: 'Formes en W',
    ollCornersDone: 'Coins orientés',
    ollP: 'Formes en P',
    ollI: 'Formes en I',
    ollFish: 'Poissons',
    ollKnight: 'Cavaliers',
    ollAwkward: 'Formes biscornues',
    ollSmallL: 'Petits L',
    ollLightning: 'Éclairs',
    pllEdges: 'Arêtes seules',
    pllCorners: 'Coins seuls',
    pllAdjacent: 'Échange de coins voisins',
    pllDiagonal: 'Échange de coins en diagonale',
    patternClassic: 'Classiques',
    patternAdvanced: 'Spectaculaires',
  },
  cases: {
    'beginner-cornerRight': 'Coin blanc, blanc à droite',
    'beginner-cornerFront': 'Coin blanc, blanc devant',
    'beginner-cornerUp': 'Coin blanc, blanc en haut',
    'beginner-edgeRight': 'Arête du milieu, vers la droite',
    'beginner-edgeLeft': 'Arête du milieu, vers la gauche',
    'beginner-yellowCross': 'Croix jaune',
    'beginner-yellowEdges': 'Échange d’arêtes jaunes',
    'beginner-cornersPlace': 'Rotation de trois coins',
    'beginner-cornersOrient': 'Pivot des coins jaunes',
    'pattern-checkerboard': 'Damier',
    'pattern-sixSpots': 'Six points',
    'pattern-fourSpots': 'Quatre points',
    'pattern-zigzag': 'Zigzag',
    'pattern-plus': 'Six croix',
    'pattern-wire': 'Fil de fer',
    'pattern-cubeInCube': 'Cube dans le cube',
    'pattern-cubeInCubeInCube': 'Cube dans le cube dans le cube',
    'pattern-snake': 'Serpent',
    'pattern-superflip': 'Superflip',
  },
  help: {
    title: 'Mode d’emploi',
    close: 'Fermer',
    sections: [
      {
        title: 'Deux modes',
        body: 'Apprendre suit un cours en dix chapitres, de la découverte des pièces à la résolution guidée d’un cube mélangé. Algorithmes rassemble toutes les formules, classées par méthode et par famille, chacune jouable sur le cube.',
      },
      {
        title: 'Le cube',
        body: 'Fais glisser le doigt ou la souris sur le cube pour le tourner dans l’espace. Les boutons à côté du cube recentrent la vue ou la font passer par-dessous. Les autocollants gris sont ceux qui ne comptent pas pour l’étape en cours. Dans le chapitre Notation, faire glisser un autocollant tourne sa rangée ; glisse à côté du cube pour tourner la vue.',
      },
      {
        title: 'Le lecteur',
        body: 'Sous le cube, le lecteur joue la formule choisie. Lis-la en continu, avance ou recule d’un mouvement, change la vitesse, ou touche une pastille pour sauter à ce mouvement. La couleur d’une pastille est celle du centre de la face à tourner.',
      },
      {
        title: 'La notation',
        body: 'U, D, R, L, F, B : un quart de tour horaire de la face du haut, du bas, de droite, de gauche, avant, arrière. Apostrophe : sens inverse. 2 : demi-tour. Minuscule : deux couches. M, E, S : tranches du milieu. x, y, z : cube entier.',
      },
      {
        title: 'Tes données',
        body: 'Ta progression et ta langue sont enregistrées dans ce navigateur uniquement. Rien n’est envoyé sur Internet.',
      },
    ],
    shortcutsTitle: 'Raccourcis clavier',
    shortcuts: [
      { keys: 'Espace', action: 'Lire ou mettre en pause' },
      { keys: '← →', action: 'Mouvement précédent ou suivant' },
      { keys: 'Début', action: 'Revenir au début de la formule' },
      { keys: 'U D R L F B', action: 'Tourner une face (chapitre Notation)' },
      { keys: 'Maj + lettre', action: 'Tourner dans le sens inverse' },
    ],
  },
};

export type Dictionary = typeof fr;
