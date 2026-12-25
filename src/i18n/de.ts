import type { Dictionary } from './fr';

/** Deutsch. */
export const de: Dictionary = {
  meta: {
    name: 'Deutsch',
    title: 'Cubora — den Zauberwürfel lösen lernen',
    description:
      'Lerne Schritt für Schritt an einem 3D-Würfel, den Zauberwürfel zu lösen, und entdecke alle Algorithmen: F2L, OLL, PLL und Muster.',
  },
  app: {
    tagline: 'Löse den Würfel, Ebene für Ebene',
    learn: 'Lernen',
    algorithms: 'Algorithmen',
    help: 'Hilfe',
    language: 'Sprache',
    modes: 'Modus',
    skip: 'Zum Inhalt springen',
    version: 'Version {v}',
    noWebgl:
      'Dieser Browser kann den 3D-Würfel nicht anzeigen (WebGL ist nicht verfügbar). Lektionen und Formeln bleiben lesbar.',
  },
  colors: ['Gelb', 'Orange', 'Grün', 'Weiß', 'Rot', 'Blau'],
  faces: {
    U: 'Oben',
    D: 'Unten',
    R: 'Rechts',
    L: 'Links',
    F: 'Vorne',
    B: 'Hinten',
  },
  player: {
    play: 'Abspielen',
    pause: 'Pause',
    next: 'Nächster Zug',
    prev: 'Vorheriger Zug',
    restart: 'Zurück zum Anfang',
    speed: 'Geschwindigkeit',
    position: 'Position in der Formel',
    moveOf: '{i} / {n}',
    empty: 'Wähle eine Demonstration, um sie hier abzuspielen.',
    free: 'Freier Würfel',
    viewReset: 'Ansicht zentrieren',
    viewBelow: 'Von unten ansehen',
    viewAbove: 'Von oben ansehen',
    cube: 'Dreidimensionaler Würfel. Ziehen, um ihn zu drehen.',
    turnFace: 'Seite mit der Farbe {color} drehen',
  },
  learn: {
    title: 'Der Kurs',
    progress: '{n} von {total} Kapiteln abgeschlossen',
    chapter: 'Kapitel {i}',
    goal: 'Ziel',
    watch: 'Am Würfel zeigen',
    watching: 'Wird gezeigt',
    tips: 'Gut zu wissen',
    markDone: 'Verstanden, nächstes Kapitel',
    finish: 'Kurs abschließen',
    done: 'Abgeschlossen',
    previous: 'Vorheriges Kapitel',
    moves: '{n} Züge',
  },
  chapters: {
    pieces: {
      title: 'Den Würfel verstehen',
      short: 'Der Würfel',
      goal: 'Wissen, woraus der Würfel besteht, bevor du ihn drehst.',
      paragraphs: [
        'Der Würfel besteht aus 26 Steinen in drei Arten. Die 6 Mittelsteine verändern ihre Lage zueinander nie: Gelb liegt immer gegenüber von Weiß, Grün gegenüber von Blau, Orange gegenüber von Rot. Der Mittelstein gibt einer Seite ihre Farbe.',
        'Die 12 Kanten tragen zwei Farben, die 8 Ecken drei. Aus einer Kante wird nie eine Ecke: Jeder Stein hat auf dem gelösten Würfel genau einen Platz, den seine Farben angeben.',
        'Deshalb löst man den Würfel nicht Seite für Seite, sondern Ebene für Ebene: zuerst die untere, dann die mittlere, zuletzt die obere. Halte den Würfel im ganzen Kurs mit Weiß nach unten und Gelb nach oben.',
      ],
      tips: [
        'Ziehe mit dem Finger oder der Maus über den Würfel, um ihn aus jedem Winkel anzusehen.',
      ],
      demos: {
        centers: {
          title: 'Die 6 Mittelsteine',
          text: 'Fest: Sie bestimmen die Farbe jeder Seite.',
        },
        edges: { title: 'Die 12 Kanten', text: 'Je zwei Farben, zwischen zwei Mittelsteinen.' },
        corners: { title: 'Die 8 Ecken', text: 'Je drei Farben, wo drei Seiten zusammentreffen.' },
        full: { title: 'Der ganze Würfel', text: 'Alle 26 Steine zusammen.' },
      },
    },
    notation: {
      title: 'Züge lesen',
      short: 'Notation',
      goal: 'Eine Formel wie R U R’ U’ lesen und ausführen können.',
      paragraphs: [
        'Jede Seite hat einen Buchstaben, den Anfangsbuchstaben ihres englischen Namens: U (up, oben), D (down, unten), R (right, rechts), L (left, links), F (front, vorne), B (back, hinten).',
        'Ein einzelner Buchstabe dreht die Seite eine Vierteldrehung im Uhrzeigersinn, so als würdest du direkt auf diese Seite schauen. Mit Apostroph (R’) dreht sie in die andere Richtung. Mit einer 2 (R2) macht sie eine halbe Drehung.',
        'Probier es aus: Ziehe an einem Aufkleber, um seine Reihe zu drehen, oder nutze die Schaltflächen unten. Um die Ansicht zu drehen, ziehe neben dem Würfel. Die Farbe eines Plättchens ist die des Mittelsteins der Seite, die gedreht wird.',
      ],
      tips: [
        'Klassische Falle: Bei B und L gilt der Uhrzeigersinn mit Blick auf diese Seite, nicht von vorne.',
        'Klammern in einer Formel ändern nichts: Sie fassen Züge zusammen, die gut ineinander übergehen.',
        'Mit der Tastatur: Tippe den Buchstaben einer Seite, mit der Umschalttaste für die Gegenrichtung.',
      ],
      demos: {},
    },
    cross: {
      title: 'Das weiße Kreuz',
      short: 'Weißes Kreuz',
      goal: 'Die vier weißen Kanten um den weißen Mittelstein legen, jede passend zum Mittelstein ihrer Farbe.',
      paragraphs: [
        'Diesen Schritt lernt man nicht auswendig, man versteht ihn. Suche eine weiße Kante, sieh dir ihre zweite Farbe an und bringe sie zwischen den weißen Mittelstein und den Mittelstein dieser Farbe.',
        'Das Kreuz entsteht unten. Um zu sehen, was dort passiert, nutze die Schaltfläche „Von unten ansehen“ neben dem Würfel. Graue Steine zählen noch nicht.',
        'Eine Kante sitzt richtig, wenn ihre beiden Farben die beiden passenden Mittelsteine berühren. Ein weißes Kreuz, dessen Seiten nicht zu den Mittelsteinen passen, muss neu gebaut werden.',
      ],
      tips: [
        'Wenn ein Zug eine schon platzierte Kante verschiebt, mache ihn gleich nach dem Einsetzen der neuen rückgängig: Das ist die Aufgabe des letzten R im dritten Beispiel.',
      ],
      demos: {
        crossTop: {
          title: 'Kante oben, Weiß zeigt nach oben',
          text: 'Drehe die obere Seite, bis die Seitenfarbe auf ihren Mittelstein trifft, und bringe die Kante mit einer halben Drehung nach unten.',
        },
        crossMiddle: {
          title: 'Kante in der mittleren Ebene',
          text: 'Eine Vierteldrehung der Seite mit ihrer Seitenfarbe genügt, um sie nach unten zu bringen.',
        },
        crossFlip: {
          title: 'Kante oben, Weiß zeigt zur Seite',
          text: 'Schiebe sie einen Platz weiter, lege sie in die mittlere Ebene und bringe sie wie im vorigen Fall nach unten.',
        },
      },
    },
    corners: {
      title: 'Die weißen Ecken',
      short: 'Weiße Ecken',
      goal: 'Die weiße Seite und damit die ganze erste Ebene fertigstellen.',
      paragraphs: [
        'Suche in der oberen Ebene eine Ecke mit Weiß. Ihre beiden anderen Farben zeigen ihren Platz: unten, zwischen den beiden Mittelsteinen dieser Farben.',
        'Drehe die obere Seite, bis die Ecke genau über ihrem Platz liegt, und drehe dann den ganzen Würfel, sodass dieser Platz unten vorne rechts ist. Sieh nun nach, wo der weiße Aufkleber sitzt: Es gibt drei Fälle und für jeden eine Formel.',
      ],
      tips: [
        'Eine weiße Ecke steckt unten fest, am falschen Platz oder verdreht? Bringe sie nach vorne rechts und mache R U R’: Sie kommt in die obere Ebene und kann eingesetzt werden.',
        'Am Ende zeigt jede Seite unten eine Reihe aus drei Aufklebern in der Farbe ihres Mittelsteins.',
      ],
      demos: {
        cornerRight: {
          title: 'Weiß zeigt nach rechts',
          text: 'Der einfachste Fall: drei Züge.',
        },
        cornerFront: {
          title: 'Weiß zeigt zu dir',
          text: 'Dieselbe Bewegung gespiegelt, mit der vorderen Seite.',
        },
        cornerUp: {
          title: 'Weiß zeigt nach oben',
          text: 'Zuerst wird die Ecke gedreht, dann liegt wieder der erste Fall vor.',
        },
      },
    },
    middle: {
      title: 'Die zweite Ebene',
      short: 'Zweite Ebene',
      goal: 'Die vier Kanten der mittleren Ebene einsetzen.',
      paragraphs: [
        'Suche in der oberen Ebene eine Kante ohne Gelb. Drehe die obere Seite, bis ihre Seitenfarbe auf den gleichfarbigen Mittelstein trifft, und drehe dann den Würfel, sodass diese Seite vor dir liegt.',
        'Sieh dir die Farbe oben auf der Kante an: Sie gehört zum rechten oder zum linken Mittelstein. Sie zeigt dir, auf welche Seite die Kante nach unten geht.',
      ],
      tips: [
        'Eine Kante sitzt in der zweiten Ebene, aber am falschen Platz oder verkehrt herum? Setze mit einer der beiden Formeln irgendeine andere Kante dort ein: Deine kommt nach oben.',
        'Wenn oben nur noch Kanten mit Gelb liegen, muss zuerst eine falsch eingesetzte Kante heraus.',
      ],
      demos: {
        edgeRight: {
          title: 'Die Kante geht nach rechts unten',
          text: 'Kante wegdrehen, Ecke herausholen, dann beide zusammen einsetzen.',
        },
        edgeLeft: {
          title: 'Die Kante geht nach links unten',
          text: 'Das genaue Spiegelbild der vorigen Formel.',
        },
      },
    },
    yellowCross: {
      title: 'Das gelbe Kreuz',
      short: 'Gelbes Kreuz',
      goal: 'Ein gelbes Kreuz auf der oberen Seite erzeugen, ohne auf die Seiten zu achten.',
      paragraphs: [
        'Achte nur auf die Kanten der oberen Seite: Das Gelb zeigt einen Punkt, ein L, eine Linie oder schon das Kreuz. Eine einzige Formel führt von einer Figur zur nächsten.',
        'Entscheidend ist, wie du den Würfel vor der Formel hältst: Das L gehört in die hintere linke Ecke, die Linie liegt waagerecht.',
      ],
      tips: [
        'Ignoriere die Ecken: Ob sie oben Gelb zeigen oder nicht, spielt in diesem Schritt keine Rolle.',
      ],
      demos: {
        line: {
          title: 'Die Linie',
          text: 'Linie waagerecht: einmal die Formel, und das Kreuz ist da.',
        },
        angle: {
          title: 'Das L',
          text: 'L in der hinteren linken Ecke: zweimal die Formel, über die Linie.',
        },
        dot: {
          title: 'Der Punkt',
          text: 'Einmal die Formel, eine halbe Drehung oben, um das L auszurichten, dann noch zweimal.',
        },
      },
    },
    yellowEdges: {
      title: 'Die gelben Kanten',
      short: 'Gelbe Kanten',
      goal: 'Jeden Arm des gelben Kreuzes mit dem Mittelstein seiner Seite ausrichten.',
      paragraphs: [
        'Drehe die obere Seite und zähle die Kanten, deren Seitenfarbe zu ihrem Mittelstein passt. Mindestens zwei lassen sich immer ausrichten.',
        'Passen alle vier, geht es mit dem nächsten Kapitel weiter. Passen zwei benachbarte Kanten, halte den Würfel so, dass sie rechts und hinten liegen, und mache die Formel: Sie tauscht die beiden anderen.',
        'Liegen die beiden richtigen Kanten einander gegenüber, mache die Formel einmal von einer beliebigen Seite: Danach findest du zwei benachbarte Kanten.',
      ],
      tips: ['Das letzte U gehört zur Formel: Ohne es bleibt das Kreuz um einen Platz verschoben.'],
      demos: {
        swap: {
          title: 'Zwei Kanten tauschen',
          text: 'Die rechte und die hintere Kante bleiben liegen; die vordere und die linke tauschen die Plätze.',
        },
      },
    },
    cornersPlace: {
      title: 'Die gelben Ecken platzieren',
      short: 'Ecken platzieren',
      goal: 'Jede gelbe Ecke an ihren Platz bringen, auch wenn sie noch verdreht ist.',
      paragraphs: [
        'Eine Ecke ist an ihrem Platz, wenn ihre drei Farben die der drei umliegenden Mittelsteine sind, egal wie sie gedreht ist.',
        'Suche eine Ecke, die schon an ihrem Platz ist, und halte den Würfel so, dass sie oben vorne rechts liegt. Die Formel lässt die drei anderen Ecken untereinander wandern; manchmal braucht es sie zweimal.',
        'Keine Ecke ist an ihrem Platz? Mache die Formel einmal von einer beliebigen Seite: Eine Ecke rutscht an ihren Platz.',
      ],
      tips: [
        'Die vier Kanten bewegen sich bei dieser Formel nicht: Löst sich das Kreuz auf, wurde ein Zug verkehrt ausgeführt.',
      ],
      demos: {
        cycle: {
          title: 'Drei Ecken wandern lassen',
          text: 'Die Ecke vorne rechts bleibt, wo sie ist, die drei anderen rücken einen Platz weiter.',
        },
      },
    },
    cornersOrient: {
      title: 'Die gelben Ecken ausrichten',
      short: 'Ecken ausrichten',
      goal: 'Die letzten Ecken auf der Stelle drehen und den Würfel vollenden.',
      paragraphs: [
        'Halte den Würfel mit einer verdrehten Ecke oben vorne rechts. Wiederhole R’ D’ R D, bis das Gelb dieser Ecke nach oben zeigt: Dafür braucht es zwei oder vier Wiederholungen.',
        'Drehe den Würfel danach nicht mehr in der Hand. Drehe nur die obere Seite, um die nächste Ecke nach vorne rechts zu holen, und beginne von vorn.',
        'Währenddessen sehen die ersten beiden Ebenen völlig zerstört aus. Das ist normal: Sie setzen sich von selbst wieder zusammen, sobald die letzte Ecke ausgerichtet ist. Noch eine letzte Drehung der oberen Seite, und der Würfel ist gelöst.',
      ],
      tips: [
        'Die Falle dieses Schritts: den ganzen Würfel zwischen zwei Ecken zu drehen. Nur die obere Seite darf sich bewegen.',
        'Führe immer alle vier Züge R’ D’ R D zu Ende, bevor du die Ecke prüfst.',
      ],
      demos: {
        twist: {
          title: 'Zwei Ecken zu drehen',
          text: 'Zwei Wiederholungen für die erste Ecke, eine Vierteldrehung oben, vier Wiederholungen für die zweite.',
        },
      },
    },
    practice: {
      title: 'Jetzt du',
      short: 'Geführtes Lösen',
      goal: 'Das vollständige Lösen eines verdrehten Würfels Schritt für Schritt verfolgen.',
      paragraphs: [
        'Verdrehe den Würfel: Die Lösung wird nur mit den Formeln des Kurses berechnet und Schritt für Schritt aufgeteilt. Starte die Wiedergabe oder gehe Zug für Zug vor, um jede Bewegung an deinem eigenen Würfel nachzumachen.',
      ],
      tips: [
        'Um mit einem echten Würfel mitzumachen, verdrehe ihn mit der angezeigten Zugfolge, Gelb oben und Grün vorne.',
      ],
      demos: {},
    },
  },
  notation: {
    faces: 'Die sechs Seiten',
    wide: 'Zwei Ebenen zugleich',
    slices: 'Mittelscheiben',
    rotations: 'Den ganzen Würfel drehen',
    advancedTitle: 'Für Fortgeschrittene',
    advanced:
      'Fortgeschrittene Formeln nutzen auch Kleinbuchstaben (r, l, u, d, f, b), die zwei Ebenen zugleich drehen; M, E und S, die Mittelscheiben; und x, y, z, die den ganzen Würfel in der Hand drehen, ohne etwas zu verdrehen.',
    reset: 'Würfel zurücksetzen',
    undo: 'Letzten Zug rückgängig machen',
  },
  practice: {
    scramble: 'Würfel verdrehen',
    again: 'Neu verdrehen',
    scrambleLabel: 'Zugfolge',
    summary: 'Lösung in {n} Zügen',
    nothing: 'Schon an Ort und Stelle, nichts zu drehen.',
    current: 'Aktueller Schritt',
    edge: 'Kante {colors}',
    corner: 'Ecke {colors}',
    eject: 'Einen falsch sitzenden Stein herausholen',
    alg: 'Formel anwenden',
    adjust: 'Obere Seite ausrichten',
    lesson: 'Kapitel wiederholen',
    solved: 'Würfel gelöst',
  },
  library: {
    title: 'Algorithmen-Bibliothek',
    lead: '{n} Formeln, jede einzeln am Würfelmodell geprüft. Wähle einen Fall, um zu sehen, wie er gelöst wird.',
    sets: {
      beginner: {
        title: 'Anfängermethode',
        desc: 'Die neun Formeln des Kurses, von der ersten Ebene bis zur letzten Ecke.',
      },
      f2l: {
        title: 'F2L',
        desc: 'Die ersten beiden Ebenen: eine Ecke und ihre Kante in einer Bewegung einsetzen.',
      },
      oll: {
        title: 'OLL',
        desc: 'Die letzte Ebene ausrichten: die obere Seite mit einer Formel ganz gelb machen.',
      },
      pll: {
        title: 'PLL',
        desc: 'Die letzte Ebene vertauschen: die gelben Steine mit einer Formel an ihren Platz bringen.',
      },
      patterns: {
        title: 'Muster',
        desc: 'Formeln für einen gelösten Würfel, einfach weil es schön aussieht.',
      },
    },
    search: 'Fall oder Formel suchen',
    all: 'Alle',
    twoLook: '2-Look',
    twoLookHint: 'Die Auswahl, die man zuerst lernt: derselbe Schritt in zwei kurzen Formeln.',
    count: '{n} Fälle',
    none: 'Kein Fall passt. Lösche die Suche oder wähle „Alle“.',
    moves: '{n} Züge',
    selected: 'Am Würfel gezeigter Fall',
    filters: 'Nach Familie filtern',
    setsLabel: 'Algorithmen-Sätze',
    grayNote: 'Graue Aufkleber sind die, deren Farbe für diesen Fall keine Rolle spielt.',
  },
  groups: {
    firstLayer: 'Erste Ebene',
    secondLayer: 'Zweite Ebene',
    lastLayer: 'Letzte Ebene',
    f2lBasic: 'Grundlegende Einsätze',
    f2lWhiteSide: 'Ecke oben, Weiß zur Seite',
    f2lWhiteUp: 'Ecke oben, Weiß nach oben',
    f2lEdgeInSlot: 'Kante schon im Slot',
    f2lCornerInSlot: 'Ecke schon im Slot',
    f2lBothInSlot: 'Paar im Slot, falsch eingesetzt',
    ollCross: 'Kreuz',
    ollDot: 'Punkt',
    ollT: 'T-Formen',
    ollSquare: 'Quadrate',
    ollC: 'C-Formen',
    ollW: 'W-Formen',
    ollCornersDone: 'Ecken ausgerichtet',
    ollP: 'P-Formen',
    ollI: 'I-Formen',
    ollFish: 'Fische',
    ollKnight: 'Rösselsprünge',
    ollAwkward: 'Sperrige Formen',
    ollSmallL: 'Kleine Ls',
    ollLightning: 'Blitze',
    pllEdges: 'Nur Kanten',
    pllCorners: 'Nur Ecken',
    pllAdjacent: 'Tausch benachbarter Ecken',
    pllDiagonal: 'Tausch diagonaler Ecken',
    patternClassic: 'Klassiker',
    patternAdvanced: 'Hingucker',
  },
  cases: {
    'beginner-cornerRight': 'Weiße Ecke, Weiß rechts',
    'beginner-cornerFront': 'Weiße Ecke, Weiß vorne',
    'beginner-cornerUp': 'Weiße Ecke, Weiß oben',
    'beginner-edgeRight': 'Mittelkante nach rechts',
    'beginner-edgeLeft': 'Mittelkante nach links',
    'beginner-yellowCross': 'Gelbes Kreuz',
    'beginner-yellowEdges': 'Gelbe Kanten tauschen',
    'beginner-cornersPlace': 'Drei Ecken wandern lassen',
    'beginner-cornersOrient': 'Gelbe Ecken drehen',
    'pattern-checkerboard': 'Schachbrett',
    'pattern-sixSpots': 'Sechs Punkte',
    'pattern-fourSpots': 'Vier Punkte',
    'pattern-zigzag': 'Zickzack',
    'pattern-plus': 'Sechs Kreuze',
    'pattern-wire': 'Draht',
    'pattern-cubeInCube': 'Würfel im Würfel',
    'pattern-cubeInCubeInCube': 'Würfel im Würfel im Würfel',
    'pattern-snake': 'Schlange',
    'pattern-superflip': 'Superflip',
  },
  help: {
    title: 'So funktioniert es',
    close: 'Schließen',
    sections: [
      {
        title: 'Zwei Modi',
        body: 'Lernen führt durch einen Kurs in zehn Kapiteln, vom Kennenlernen der Steine bis zum geführten Lösen eines verdrehten Würfels. Algorithmen versammelt alle Formeln, nach Methode und Familie geordnet, jede am Würfel abspielbar.',
      },
      {
        title: 'Der Würfel',
        body: 'Ziehe mit dem Finger oder der Maus über den Würfel, um ihn im Raum zu drehen. Die Schaltflächen neben dem Würfel zentrieren die Ansicht oder zeigen ihn von unten. Graue Aufkleber zählen im aktuellen Schritt nicht. Im Kapitel Notation dreht das Ziehen an einem Aufkleber seine Reihe; ziehe neben dem Würfel, um die Ansicht zu drehen.',
      },
      {
        title: 'Der Player',
        body: 'Unter dem Würfel spielt der Player die gewählte Formel. Spiele sie durch, gehe einen Zug vor oder zurück, ändere die Geschwindigkeit oder tippe auf ein Plättchen, um zu diesem Zug zu springen. Die Farbe eines Plättchens ist die des Mittelsteins der Seite, die gedreht wird.',
      },
      {
        title: 'Die Notation',
        body: 'U, D, R, L, F, B: eine Vierteldrehung im Uhrzeigersinn der oberen, unteren, rechten, linken, vorderen, hinteren Seite. Apostroph: Gegenrichtung. 2: halbe Drehung. Kleinbuchstabe: zwei Ebenen. M, E, S: Mittelscheiben. x, y, z: der ganze Würfel.',
      },
      {
        title: 'Deine Daten',
        body: 'Dein Fortschritt und deine Sprache werden nur in diesem Browser gespeichert. Nichts wird ins Internet gesendet.',
      },
    ],
    shortcutsTitle: 'Tastenkürzel',
    shortcuts: [
      { keys: 'Leertaste', action: 'Abspielen oder pausieren' },
      { keys: '← →', action: 'Vorheriger oder nächster Zug' },
      { keys: 'Pos1', action: 'Zurück zum Anfang der Formel' },
      { keys: 'U D R L F B', action: 'Eine Seite drehen (Kapitel Notation)' },
      { keys: 'Umschalt + Buchstabe', action: 'In die Gegenrichtung drehen' },
    ],
  },
};
