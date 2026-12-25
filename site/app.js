/*
 * Cubora — interactions légères du site de promotion :
 * 1. Bascule de langue FR / EN (textes, attributs, titre, description).
 * 2. Inspection interactive des 6 faces sur le cube 3D CSS du héros.
 */

(() => {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: "Cubora — Apprendre à résoudre le Rubik's Cube en 3D",
      metaDesc:
        "Cubora est une application web gratuite et open source pour apprendre à résoudre le Rubik's Cube sur un cube 3D en WebGL : cours en dix chapitres, résolution guidée et 138 algorithmes vérifiés.",
      skip: 'Aller au contenu',
      'nav.aria': 'Navigation principale',
      'nav.learn': 'Apprendre',
      'nav.algorithms': 'Algorithmes',
      'nav.controls': 'Contrôles',
      'nav.open': 'Open source',
      'lang.aria': 'Langue du site',
      'cta.launchShort': 'Lancer',
      'cta.launch': "Lancer l'application",
      'cta.startCourse': 'Commencer au chapitre 1',
      'cta.source': 'Code source sur GitHub',
      'hero.title': 'Résous le cube, couche par couche.',
      'hero.lead':
        "Cubora est une application web gratuite et open source pour apprendre à résoudre le Rubik's Cube sur un cube 3D en WebGL : dix chapitres guidés, 138 formules vérifiées, directement dans le navigateur.",
      'hero.factsAria': 'Caractéristiques',
      'hero.factFree': 'Gratuit · Licence MIT',
      'hero.factLangs': '4 langues (FR, EN, ES, DE)',
      'hero.factPrivacy': 'Sans compte, sans pub, tout reste dans ton navigateur',
      'transport.aria': 'Aperçu des faces du cube',
      'transport.facesAria': 'Faces du cube',
      'transport.orbit': 'Rotation libre — touche une face',
      'transport.paused': 'Rotation en pause — touche une face',
      'transport.pauseAria': 'Mettre la rotation en pause',
      'transport.playAria': 'Relancer la rotation libre',
      'face.U': 'Face U (haut) — Jaune',
      'face.R': 'Face R (droite) — Rouge',
      'face.F': 'Face F (avant) — Vert',
      'face.L': 'Face L (gauche) — Orange',
      'face.B': 'Face B (arrière) — Bleu',
      'face.D': 'Face D (bas) — Blanc',
      'learn.title': 'Un cours en dix chapitres, du premier geste au cube résolu.',
      'learn.lead':
        "Chaque étape isole les pièces utiles en couleur et grise le reste. Les démonstrations se rejouent mouvement par mouvement, en avant comme en arrière, jusqu'à une résolution guidée d'un cube mélangé calculée avec les seules formules du cours.",
      'learn.imgAlt':
        "Capture du mode Apprendre de Cubora montrant le cube 3D à gauche, son lecteur de mouvements et le chapitre 5 sur la deuxième couche.",
      'learn.chaptersAria': 'Les dix chapitres du cours',
      'learn.ch1': 'Les pièces',
      'learn.ch2': 'Notation',
      'learn.ch3': 'Croix blanche',
      'learn.ch4': 'Coins blancs',
      'learn.ch5': 'Deuxième couche',
      'learn.ch6': 'Croix jaune',
      'learn.ch7': 'Arêtes jaunes',
      'learn.ch8': 'Placer les coins',
      'learn.ch9': 'Orienter les coins',
      'learn.ch10': 'Résolution guidée',
      'learn.cta': 'Ouvrir le chapitre 1 : Les pièces',
      'alg.title': '138 formules vérifiées une à une par des tests.',
      'alg.lead':
        'Chaque cas de la bibliothèque est exécuté sur le modèle mathématique du cube : son état de départ et son schéma sont calculés, jamais recopiés à la main. Filtre par méthode ou cherche directement une formule.',
      'alg.cta': 'Explorer les 57 OLL',
      'alg.ledgerAria': 'Répartition des 138 algorithmes',
      'alg.beginner': 'Méthode débutant',
      'alg.patterns': 'Motifs',
      'alg.imgAlt':
        "Capture de la bibliothèque d'algorithmes de Cubora affichant les 138 formules, la recherche, les schémas PLL et le lecteur de mouvements.",
      'alg.colorRule':
        'Dans le lecteur, la couleur de chaque pastille correspond toujours au centre de la face à tourner.',
      'controls.title': 'Au doigt, au pavé ou au clavier. Sur grand écran comme dans la poche.',
      'controls.lead':
        "Tourne directement les faces en les faisant glisser sur le cube 3D, utilise le pavé de notation ou garde les mains sur le clavier. Sur ordinateur, l'atelier s'étend pleine largeur ; sur mobile, le cube reste épinglé en haut pendant que la solution défile.",
      'controls.turnFaces': 'Tourner les faces',
      'controls.shiftNote': "+ Maj pour l'inverse",
      'controls.playPause': 'Lire / mettre en pause',
      'controls.spaceKey': 'Espace',
      'controls.step': 'Avancer ou reculer',
      'controls.drag': 'Manipuler le cube',
      'controls.dragVal': 'Glisser sur les faces ou sur la vue',
      'controls.imgAlt':
        'Capture mobile de Cubora montrant le cube 3D épinglé en haut avec le lecteur et la résolution guidée en dessous.',
      'open.title': 'Rien à installer, aucune donnée envoyée.',
      'open.p1Title': 'Respect de la vie privée',
      'open.p1Text':
        'Pas de compte, pas de publicité, pas de télémétrie. Ta langue et ta progression restent uniquement dans ton navigateur.',
      'open.p2Title': 'Quatre langues',
      'open.p2Text':
        "L'interface, le cours et la bibliothèque existent en français, anglais, espagnol et allemand.",
      'open.p3Title': 'Code testé et lisible',
      'open.p3Text':
        'Construit en TypeScript avec Three.js et Vite, couvert par plus de 200 tests qui vérifient la géométrie, le solveur et chaque algorithme.',
      'open.p4Title': 'Libre sous licence MIT',
      'open.p4Text':
        'Le code source est ouvert sur GitHub : lis-le, améliore-le ou déploie ta propre instance statique.',
      'closing.title': 'Le cube est prêt sur le plateau.',
      'footer.aria': 'Liens utiles',
      'footer.pieces': 'Chapitre 1 : Les pièces',
      'footer.oll': 'Algorithmes OLL',
      'footer.trademark':
        "Rubik's Cube est une marque de Spin Master ; projet indépendant, non affilié.",
      'footer.license': 'Licence MIT',
    },
    en: {
      metaTitle: "Cubora — Learn to solve the Rubik's Cube in 3D",
      metaDesc:
        "Cubora is a free, open-source web app to learn how to solve the Rubik's Cube on an interactive WebGL 3D cube: ten-chapter course, guided solver, and 138 verified algorithms.",
      skip: 'Skip to content',
      'nav.aria': 'Main navigation',
      'nav.learn': 'Learn',
      'nav.algorithms': 'Algorithms',
      'nav.controls': 'Controls',
      'nav.open': 'Open source',
      'lang.aria': 'Site language',
      'cta.launchShort': 'Launch',
      'cta.launch': 'Launch the app',
      'cta.startCourse': 'Start chapter 1',
      'cta.source': 'Source code on GitHub',
      'hero.title': 'Solve the cube, layer by layer.',
      'hero.lead':
        "Cubora is a free, open-source web app for learning to solve the Rubik's Cube on a WebGL 3D cube: ten guided chapters and 138 verified formulas, right in your browser.",
      'hero.factsAria': 'Highlights',
      'hero.factFree': 'Free · MIT License',
      'hero.factLangs': '4 languages (FR, EN, ES, DE)',
      'hero.factPrivacy': 'No account, no ads, runs locally',
      'transport.aria': '3D cube face preview',
      'transport.facesAria': 'Cube faces',
      'transport.orbit': 'Free rotation — pick a face',
      'transport.paused': 'Rotation paused — pick a face',
      'transport.pauseAria': 'Pause rotation',
      'transport.playAria': 'Resume free rotation',
      'face.U': 'U face (Up) — Yellow',
      'face.R': 'R face (Right) — Red',
      'face.F': 'F face (Front) — Green',
      'face.L': 'L face (Left) — Orange',
      'face.B': 'B face (Back) — Blue',
      'face.D': 'D face (Down) — White',
      'learn.title': 'A ten-chapter course, from the first turn to a solved cube.',
      'learn.lead':
        'Each step highlights only the relevant pieces in color and greys out the rest. Play every demonstration move by move, forward or backward, all the way to a guided solve computed using only the course formulas.',
      'learn.imgAlt':
        'Screenshot of Cubora Learn mode showing the 3D cube on the left, its move player, and chapter 5 on the second layer.',
      'learn.chaptersAria': 'The ten chapters of the course',
      'learn.ch1': 'The pieces',
      'learn.ch2': 'Notation',
      'learn.ch3': 'White cross',
      'learn.ch4': 'White corners',
      'learn.ch5': 'Second layer',
      'learn.ch6': 'Yellow cross',
      'learn.ch7': 'Yellow edges',
      'learn.ch8': 'Position corners',
      'learn.ch9': 'Orient corners',
      'learn.ch10': 'Guided solve',
      'learn.cta': 'Open chapter 1: The pieces',
      'alg.title': '138 formulas verified one by one by tests.',
      'alg.lead':
        'Every case in the library is executed against the cube model: its starting state and top-down diagram are computed, never copied by hand. Filter by method or search for a formula directly.',
      'alg.cta': 'Explore all 57 OLLs',
      'alg.ledgerAria': 'Breakdown of the 138 algorithms',
      'alg.beginner': 'Beginner method',
      'alg.patterns': 'Patterns',
      'alg.imgAlt':
        'Screenshot of the Cubora algorithm library showing the 138 formulas, search bar, PLL diagrams, and move player.',
      'alg.colorRule':
        'In the player, each move chip always matches the center color of the face to turn.',
      'controls.title': 'By touch, pad, or keyboard. Wide on desktop, focused on mobile.',
      'controls.lead':
        'Drag faces directly on the 3D cube, tap the notation pad, or keep your hands on the keyboard. On desktop the studio spans the full width; on mobile the cube stays pinned at the top while you follow the solution.',
      'controls.turnFaces': 'Turn faces',
      'controls.shiftNote': '+ Shift for inverse',
      'controls.playPause': 'Play / pause',
      'controls.spaceKey': 'Space',
      'controls.step': 'Step backward or forward',
      'controls.drag': 'Rotate the cube',
      'controls.dragVal': 'Drag on any face or the viewport',
      'controls.imgAlt':
        'Mobile screenshot of Cubora showing the 3D cube pinned at the top with the move player and guided solve underneath.',
      'open.title': 'Nothing to install, nothing sent anywhere.',
      'open.p1Title': 'Private by design',
      'open.p1Text':
        'No account, no ads, no analytics. Your language and progress stay strictly in your browser.',
      'open.p2Title': 'Four languages',
      'open.p2Text':
        'The interface, course, and algorithm library ship in French, English, Spanish, and German.',
      'open.p3Title': 'Tested, clean codebase',
      'open.p3Text':
        'Built with TypeScript, Three.js, and Vite, backed by 200+ tests verifying the geometry, solver, and every algorithm.',
      'open.p4Title': 'Open source under MIT',
      'open.p4Text':
        'The source code is on GitHub: inspect it, contribute, or host your own static copy.',
      'closing.title': 'The cube is ready on the table.',
      'footer.aria': 'Useful links',
      'footer.pieces': 'Chapter 1: The pieces',
      'footer.oll': 'OLL Algorithms',
      'footer.trademark':
        "Rubik's Cube is a trademark of Spin Master; independent project, not affiliated.",
      'footer.license': 'MIT License',
    },
  };

  const FACE_ANGLES = {
    U: 'rotateX(-68deg) rotateY(-24deg)',
    R: 'rotateX(-18deg) rotateY(-82deg)',
    F: 'rotateX(-16deg) rotateY(-8deg)',
    L: 'rotateX(-18deg) rotateY(82deg)',
    B: 'rotateX(-18deg) rotateY(172deg)',
    D: 'rotateX(68deg) rotateY(-24deg)',
  };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentLang = 'fr';
  let activeFace = null;
  let isSpinning = !reducedMotion;

  const cubeEl = document.getElementById('hero-cube');
  const readoutEl = document.getElementById('cube-readout');
  const toggleBtn = document.getElementById('cube-toggle');
  const faceBtns = Array.from(document.querySelectorAll('[data-view]'));
  const langBtns = Array.from(document.querySelectorAll('[data-lang]'));

  function t(key) {
    return (STRINGS[currentLang] && STRINGS[currentLang][key]) || STRINGS.fr[key] || '';
  }

  function updateCubeUI() {
    if (!cubeEl || !readoutEl || !toggleBtn) return;

    cubeEl.classList.toggle('is-spinning', isSpinning);
    if (isSpinning) {
      cubeEl.style.transform = '';
      readoutEl.textContent = t('transport.orbit');
    } else if (activeFace && FACE_ANGLES[activeFace]) {
      cubeEl.style.transform = FACE_ANGLES[activeFace];
      readoutEl.textContent = t(`face.${activeFace}`);
    } else {
      cubeEl.style.transform = 'rotateX(-24deg) rotateY(-38deg)';
      readoutEl.textContent = t('transport.paused');
    }

    toggleBtn.setAttribute('aria-pressed', String(isSpinning));
    toggleBtn.setAttribute(
      'aria-label',
      isSpinning ? t('transport.pauseAria') : t('transport.playAria'),
    );

    faceBtns.forEach((btn) => {
      const selected = !isSpinning && btn.dataset.view === activeFace;
      btn.setAttribute('aria-pressed', String(selected));
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'fr';
    document.documentElement.lang = currentLang;
    document.title = t('metaTitle');

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t('metaDesc'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key) el.setAttribute('alt', t(key));
    });

    langBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
    });

    updateCubeUI();

    try {
      window.localStorage.setItem('cubora-site-lang', currentLang);
    } catch {
      // Stockage indisponible (navigation privée stricte) : ignoré.
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isSpinning = !isSpinning;
      if (isSpinning) activeFace = null;
      updateCubeUI();
    });
  }

  faceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const face = btn.dataset.view;
      if (!face) return;
      if (!isSpinning && activeFace === face) {
        isSpinning = !reducedMotion;
        activeFace = null;
      } else {
        isSpinning = false;
        activeFace = face;
      }
      updateCubeUI();
    });
  });

  // Initialisation : langue sauvegardée si présente, sinon français par défaut.
  let initialLang = 'fr';
  try {
    const saved = window.localStorage.getItem('cubora-site-lang');
    if (saved === 'en' || saved === 'fr') initialLang = saved;
  } catch {
    // Ignoré
  }

  applyLanguage(initialLang);
})();
