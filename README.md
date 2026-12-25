# Cubora

Apprendre à résoudre le Rubik's Cube dans le navigateur, sur un cube 3D en WebGL.

![Le cours, chapitre « La deuxième couche »](docs/apprendre.png)

Deux modes :

- **Apprendre** — un cours en dix chapitres, de la découverte des pièces à la résolution guidée d'un cube mélangé. Chaque geste se rejoue sur le cube, à la vitesse voulue, en avant comme en arrière.
- **Algorithmes** — 138 formules classées par méthode et par famille : méthode débutant, F2L (41), OLL (57), PLL (21) et motifs. Chaque cas a son schéma et se joue sur le cube.

![La bibliothèque d'algorithmes](docs/algorithmes.png)

L'interface existe en français, anglais, espagnol et allemand. Elle occupe toute la largeur sur ordinateur et garde le cube épinglé en haut de l'écran sur mobile. Rien n'est envoyé sur Internet : la langue et la progression restent dans le navigateur.

**Site : <https://yrbane.github.io/cubora/>** · **Application : <https://yrbane.github.io/cubora/app/>**

## Démarrer

Node.js 22 ou plus récent.

```bash
npm install
npm run dev        # serveur de développement
npm test           # suite de tests (Vitest)
npm run lint       # ESLint + Prettier + vérification des types
npm run build      # build de production dans dist/
npm run preview    # sert le build
```

Le build utilise des chemins relatifs : `dist/` se dépose tel quel à la racine d'un domaine ou dans un sous-dossier (GitHub Pages, par exemple — le workflow `pages.yml` s'en charge une fois Pages réglé sur « GitHub Actions »).

## Utiliser l'application

| Action                               | Souris ou doigt                                                | Clavier                                       |
| ------------------------------------ | -------------------------------------------------------------- | --------------------------------------------- |
| Tourner la vue                       | glisser sur le cube (à côté du cube dans le chapitre Notation) | —                                             |
| Lire ou mettre en pause              | bouton central du lecteur                                      | `Espace`                                      |
| Avancer ou reculer d'un mouvement    | boutons du lecteur                                             | `→` `←`                                       |
| Revenir au début                     | bouton de retour                                               | `Début`                                       |
| Sauter à un mouvement                | toucher sa pastille                                            | —                                             |
| Tourner une face (chapitre Notation) | glisser un autocollant, ou pavé de notation                    | `U` `D` `R` `L` `F` `B`, `Maj` pour l'inverse |

La couleur d'une pastille est celle du centre de la face à tourner. Les autocollants gris sont ceux qui ne comptent pas pour l'étape affichée. Le bouton **Aide** de l'application reprend tout cela, notation comprise.

Les adresses sont partageables : `#/learn/<chapitre>` et `#/algorithms/<jeu>/<cas>` (par exemple `#/algorithms/pll/pll-T`).

## Comment c'est fait

TypeScript, Vite, Three.js, sans framework d'interface.

```
src/
  core/        modèle du cube, sans aucune dépendance au navigateur
    geometry.ts   les 54 facettes : position et normale (source de vérité unique)
    moves.ts      chaque mouvement décrit par un axe, des couches et un sens
    notation.ts   lire, écrire, inverser et simplifier une formule
    cube.ts       état du cube et application des mouvements
    pieces.ts     emplacements des arêtes et des coins
    solver.ts     solveur « méthode débutant », étape par étape
    setup.ts      retrouver l'état de départ d'un cas depuis sa formule
    masks.ts      quelles pièces montrer en couleur
    timeline.ts   état du cube à chaque instant d'une formule
    scramble.ts   mélanges aléatoires
    drag.ts       traduire un glissé sur un autocollant en mouvement
  data/        contenu : chapitres du cours, catalogue d'algorithmes
  i18n/        une langue par fichier, le français sert de référence typée
  render/      cube WebGL (CubeView), schémas SVG, palette
  ui/          coque, lecteur, écrans Apprendre et Algorithmes
tests/         217 tests
```

Trois choix structurent le code :

1. **Une seule description géométrique.** Un mouvement est un axe, des couches et un sens. Le modèle logique en déduit une permutation des 54 facettes, le rendu 3D anime exactement la même description : les deux ne peuvent pas diverger.
2. **Le rendu ne garde aucun état.** Les petits cubes ne changent jamais de place : on fait pivoter une couche, on la remet à zéro, on recolore d'après l'état logique. Avancer, reculer ou sauter dans une formule ne peut donc pas désynchroniser l'affichage.
3. **Les formules sont prouvées, pas recopiées.** Les tests exécutent chaque algorithme sur le modèle et vérifient ce qu'il prétend faire : les 41 F2L n'ouvrent qu'une paire et sont tous distincts, les 57 OLL donnent 57 dessins d'orientation différents, les 21 PLL donnent 21 permutations différentes, chaque motif dessine ce que son nom annonce.

### Le solveur

`solveBeginner` résout un cube comme le cours l'enseigne, pour que l'élève reconnaisse chaque geste. La croix est cherchée en largeur, arête par arête. Ensuite, le solveur n'utilise que les neuf formules du cours : pour chaque pièce, il essaie les prises en main possibles (rotation du cube, réglage de la face du haut) et retient la plus courte qui fait progresser sans rien défaire. Il renvoie la solution découpée en étapes et en pièces, ce qu'affiche la résolution guidée. Comptez 120 à 170 mouvements : ce n'est pas un solveur optimal, c'est un professeur.

## Contribuer

### Ajouter une langue

1. Copier `src/i18n/en.ts` vers `src/i18n/<code>.ts` et traduire les textes.
2. Déclarer la langue dans `LOCALES` (`src/i18n/index.ts`).

Le type `Dictionary` impose la même structure que le français à la compilation, et `tests/app-data.test.ts` vérifie les longueurs de listes et les paramètres `{entre accolades}`.

### Ajouter un algorithme

Les formules sont dans `src/data/algorithms/`. Un cas se décrit par sa formule, son groupe, son masque et son type de schéma ; l'état de départ et le schéma sont calculés. Ajouter le nom du groupe ou du cas dans chaque fichier de langue, puis lancer `npm test` : une formule fausse fait échouer la suite.

## Sources des algorithmes

- OLL et PLL : [jperm.net](https://jperm.net/algs/oll)
- F2L : [SpeedCubeDB](https://speedcubedb.com/a/3x3/F2L)

Rubik's Cube est une marque de Spin Master ; ce projet indépendant n'y est pas affilié.

## Licence

MIT — voir [LICENSE](LICENSE).

## Site de promotion

Le dossier `site/` contient la page de présentation (HTML, CSS et JavaScript purs, sans étape de build, en français et en anglais). Le workflow `pages.yml` la publie à la racine de GitHub Pages et place l'application dans `app/`.
