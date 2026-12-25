/**
 * Définition des mouvements et calcul de leurs permutations de facettes.
 *
 * Chaque famille de mouvements (U, R, M, x, r…) est décrite géométriquement :
 * un axe, les couches concernées et le sens du quart de tour « de base ».
 * Le rendu 3D anime exactement cette description ; le modèle logique en déduit
 * une permutation des 54 facettes.
 */
import { FACELETS, faceletIndex, rotateQuarter, type Axis } from './geometry';

export interface MoveFamily {
  axis: Axis;
  /** Coordonnées (sur l'axe) des couches qui tournent. */
  layers: readonly number[];
  /** Sens du quart de tour de base : -1 = horaire vu depuis le côté positif de l'axe. */
  dir: 1 | -1;
}

const ALL = [-1, 0, 1] as const;

export const MOVE_FAMILIES = {
  // Faces : sens horaire quand on regarde la face.
  U: { axis: 1, layers: [1], dir: -1 },
  D: { axis: 1, layers: [-1], dir: 1 },
  R: { axis: 0, layers: [1], dir: -1 },
  L: { axis: 0, layers: [-1], dir: 1 },
  F: { axis: 2, layers: [1], dir: -1 },
  B: { axis: 2, layers: [-1], dir: 1 },
  // Tranches centrales : M suit L, E suit D, S suit F.
  M: { axis: 0, layers: [0], dir: 1 },
  E: { axis: 1, layers: [0], dir: 1 },
  S: { axis: 2, layers: [0], dir: -1 },
  // Mouvements larges : la face et la tranche voisine.
  u: { axis: 1, layers: [0, 1], dir: -1 },
  d: { axis: 1, layers: [-1, 0], dir: 1 },
  r: { axis: 0, layers: [0, 1], dir: -1 },
  l: { axis: 0, layers: [-1, 0], dir: 1 },
  f: { axis: 2, layers: [0, 1], dir: -1 },
  b: { axis: 2, layers: [-1, 0], dir: 1 },
  // Rotations du cube entier : x suit R, y suit U, z suit F.
  x: { axis: 0, layers: ALL, dir: -1 },
  y: { axis: 1, layers: ALL, dir: -1 },
  z: { axis: 2, layers: ALL, dir: -1 },
} as const satisfies Record<string, MoveFamily>;

export type FamilyName = keyof typeof MOVE_FAMILIES;

export interface Move {
  family: FamilyName;
  /** Nombre de quarts de tour dans le sens de base : 1 = X, 2 = X2, 3 = X'. */
  amount: 1 | 2 | 3;
  /** Numéro du groupe entre parenthèses auquel le mouvement appartient (affichage). */
  group?: number;
}

export const isRotation = (m: Move) => m.family === 'x' || m.family === 'y' || m.family === 'z';

/** Angle signé (en quarts de tour) à appliquer aux couches pour animer le mouvement. */
export function quarterTurns(move: Move): number {
  const { dir } = MOVE_FAMILIES[move.family];
  return dir * (move.amount === 3 ? -1 : move.amount);
}

const cache = new Map<string, Uint8Array>();

/**
 * Permutation du mouvement : `to[i]` est la nouvelle place de la facette qui était en `i`.
 */
export function permutationOf(move: Move): Uint8Array {
  const id = `${move.family}${move.amount}`;
  let to = cache.get(id);
  if (!to) {
    const { axis, layers, dir } = MOVE_FAMILIES[move.family] as MoveFamily;
    to = new Uint8Array(54);
    for (let i = 0; i < 54; i++) {
      let { pos, normal } = FACELETS[i];
      if (layers.includes(pos[axis])) {
        for (let q = 0; q < move.amount; q++) {
          pos = rotateQuarter(pos, axis, dir);
          normal = rotateQuarter(normal, axis, dir);
        }
      }
      to[i] = faceletIndex(pos, normal);
    }
    cache.set(id, to);
  }
  return to;
}
