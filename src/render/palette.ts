/**
 * Couleurs des autocollants, dans l'ordre des faces (U, R, F, D, L, B) :
 * jaune en haut, blanc en bas, vert devant — la prise en main de tout le cours.
 * Source unique pour le rendu 3D, les schémas SVG et les pastilles de l'interface.
 */
export const FACE_COLORS = [
  '#ffd21f',
  '#ff7d1a',
  '#17a65b',
  '#f6f6f3',
  '#dc2f2f',
  '#2463dc',
] as const;

/** Autocollant grisé (pièce sans importance pour l'étape affichée). */
export const MUTED_COLOR = '#444853';

/** Plastique du cube. */
export const BODY_COLOR = '#15161b';

/** Faces dont la couleur est assez sombre pour porter un texte blanc. */
export const DARK_FACES: readonly number[] = [2, 4, 5];
