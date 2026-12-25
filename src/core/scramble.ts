/** Génération de mélanges aléatoires. */
import type { FamilyName, Move } from './moves';

const FACE_MOVES: readonly FamilyName[] = ['U', 'D', 'L', 'R', 'F', 'B'];
/** Deux faces opposées partagent le même axe (U/D, L/R, F/B). */
const axisOf = (family: FamilyName) => FACE_MOVES.indexOf(family) >> 1;

/**
 * Mélange de `length` mouvements : jamais deux fois la même face de suite,
 * jamais trois mouvements consécutifs sur le même axe (ils se simplifieraient).
 * @param rng générateur dans [0, 1[ — injectable pour des tests reproductibles.
 */
export function randomScramble(length = 25, rng: () => number = Math.random): Move[] {
  const moves: Move[] = [];
  while (moves.length < length) {
    const family = FACE_MOVES[Math.floor(rng() * 6)];
    const last = moves[moves.length - 1];
    const beforeLast = moves[moves.length - 2];
    if (last && last.family === family) continue;
    if (
      last &&
      beforeLast &&
      axisOf(last.family) === axisOf(family) &&
      axisOf(beforeLast.family) === axisOf(family)
    )
      continue;
    moves.push({ family, amount: (1 + Math.floor(rng() * 3)) as 1 | 2 | 3 });
  }
  return moves;
}
