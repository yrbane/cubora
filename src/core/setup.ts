/**
 * Mise en place d'un cas : l'état de départ depuis lequel un algorithme mène au cube résolu.
 */
import { applyAlg, solvedState, type CubeState } from './cube';
import type { Move } from './moves';
import { invertAlg, parseAlg } from './notation';

const CENTERS = [4, 13, 22, 31, 40, 49];
const centersOf = (state: CubeState) => CENTERS.map((p) => state[p]).join(',');

/** Les 24 façons de tenir le cube, sous forme de suites de rotations. */
const ORIENTATIONS: Move[][] = ['', 'x', 'x2', "x'", 'z', "z'"].flatMap((top) =>
  ['', 'y', 'y2', "y'"].map((spin) => parseAlg(`${top} ${spin}`)),
);

/**
 * Rotation d'ensemble équivalente à ce que `moves` fait subir aux centres
 * (les rotations x y z, mais aussi les tranches et mouvements larges, déplacent les centres).
 */
export function netRotation(moves: readonly Move[]): Move[] {
  const target = centersOf(applyAlg(solvedState(), moves));
  return ORIENTATIONS.find((o) => centersOf(applyAlg(solvedState(), o)) === target)!;
}

/**
 * Mouvements qui, appliqués à un cube résolu, donnent le cas que `moves` résout,
 * tenu dans le sens habituel (centres à leur place) même si l'algorithme finit cube tourné.
 */
export function setupFor(moves: readonly Move[]): Move[] {
  return [...netRotation(moves), ...invertAlg(moves)];
}
