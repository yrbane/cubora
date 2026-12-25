# Journal des modifications

## 1.2.0 — 2026-12-26 · « Face de cube »

- Refonte complète du style : l'interface devient une face de cube. La page est une coque de plastique noir, la scène et le contenu sont deux grands autocollants aux coins arrondis, séparés par des joints noirs.
- Chaque étage du cube a sa couleur : elle teinte le sol de la scène, l'étiquette du chapitre et la progression (vert pour la découverte, blanc, bleu, jaune, rouge pour la résolution guidée, orange pour la bibliothèque).
- Lecteur redessiné dans la coque : pastilles et boutons en relief qui s'enfoncent sous le doigt, mouvement courant surélevé, curseur de position sur mesure.
- Cours : titres plus affirmés, numéros de chapitre en autocollants qui se colorent une fois le chapitre terminé, jauge de progression à dix segments, chapitre courant recentré dans la liste sur mobile.
- Bibliothèque : cartes plus lisibles, compteurs en autocollants, survol et sélection plus nets.
- Cube 3D : autocollants et plastique vernis, éclairage rééquilibré pour des couleurs plus franches.
- Aide : fenêtre sertie de plastique, raccourcis affichés comme des touches de clavier.
- Une seule animation d'entrée, au chargement ; elle est coupée si le système demande moins d'animations.

## 1.1.0 — 2026-12-25 · « À pleines mains »

- Rotation des faces au glisser : dans le chapitre Notation, faire glisser un autocollant tourne sa rangée ou sa colonne (faces et tranches centrales), à la souris comme au doigt. Glisser à côté du cube continue de tourner la vue.
- Le geste est interprété d'après la position réelle de l'autocollant à l'écran, quel que soit l'angle de vue ; un geste produit un seul mouvement, ajouté à l'historique du lecteur.
- Textes du chapitre Notation et de l'aide mis à jour dans les quatre langues.
- Site de promotion (dossier `site/`) publié à la racine de GitHub Pages, l'application sous `app/`.

## 1.0.0 — 2026-12-25 · « Première résolution »

- Cube 3D en WebGL (Three.js) : rotation libre de la vue, vue par-dessous, animation de chaque mouvement, autocollants grisés pour les pièces sans importance à l'étape affichée.
- Mode **Apprendre** : cours en dix chapitres (pièces, notation, croix blanche, coins blancs, deuxième couche, croix jaune, arêtes jaunes, placement puis orientation des coins), avec démonstrations jouables, pavé de notation interactif et suivi de progression.
- **Résolution guidée** : mélange aléatoire résolu par un solveur « méthode débutant » qui n'utilise que les formules du cours, détaillé étape par étape et pièce par pièce.
- Mode **Algorithmes** : 138 formules classées par jeu et par famille — méthode débutant (9), F2L (41), OLL (57), PLL (21), motifs (10) — avec schémas, recherche et filtre « 2-look ».
- Lecteur commun : lecture, pause, pas à pas avant et arrière, saut direct, trois vitesses, pastilles colorées selon la face à tourner, raccourcis clavier.
- Interface en quatre langues (français, anglais, espagnol, allemand), détectée depuis le navigateur et mémorisée ; aide intégrée.
- Mise en page fluide : pleine largeur sur ordinateur, cube épinglé en haut sur mobile.
- 213 tests : modèle du cube, notation, solveur (300 mélanges), validité mathématique de chaque formule du catalogue, cohérence des traductions.
