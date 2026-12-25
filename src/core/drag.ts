/**
 * Traduit un geste sur un autocollant en mouvement du cube.
 *
 * Pousser un autocollant le long d'un axe fait tourner la couche qui le contient
 * autour du troisième axe (ni sa normale, ni la direction du geste).
 */
import type { Axis, Vec3 } from './geometry';
import { MOVE_FAMILIES, type FamilyName, type Move, type MoveFamily } from './moves';

const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

const unit = (axis: Axis): Vec3 => [axis === 0 ? 1 : 0, axis === 1 ? 1 : 0, axis === 2 ? 1 : 0];

/**
 * @param pos     petit cube portant l'autocollant
 * @param normal  normale de l'autocollant
 * @param along   axe le long duquel on le pousse
 * @param sign    sens du geste sur cet axe (+1 ou -1)
 */
export function turnFromDrag(pos: Vec3, normal: Vec3, along: Axis, sign: 1 | -1): Move {
  const normalAxis = normal.findIndex((c) => c !== 0);
  if (along === normalAxis)
    throw new Error('Un autocollant ne se pousse pas le long de sa normale');
  const axis = (3 - along - normalAxis) as Axis;

  // Vitesse d'un point de la face pour une rotation positive autour de l'axe : axe × normale.
  const forward = cross(unit(axis), normal)[along];
  const direction = sign * forward > 0 ? 1 : -1;

  // La couche est une face (±1) ou une tranche centrale (0) : exactement une famille lui correspond.
  const layer = pos[axis];
  const [family, def] = (Object.entries(MOVE_FAMILIES) as [FamilyName, MoveFamily][]).find(
    ([, f]) => f.axis === axis && f.layers.length === 1 && f.layers[0] === layer,
  )!;
  return { family, amount: def.dir === direction ? 1 : 3 };
}
