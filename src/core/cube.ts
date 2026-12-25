/**
 * État logique du cube.
 *
 * Un état est un tableau de 54 cases : `state[p]` est l'identifiant de l'autocollant
 * qui se trouve à l'emplacement `p`. L'identifiant d'un autocollant est son emplacement
 * sur le cube résolu ; sa couleur est donc `Math.floor(id / 9)` (l'indice de sa face d'origine).
 * Garder l'identité (et pas seulement la couleur) permet de masquer certaines pièces à l'affichage.
 */
import { FACES } from './geometry';
import { permutationOf, type Move } from './moves';
import { parseAlg } from './notation';

export type CubeState = Uint8Array;

export function solvedState(): CubeState {
  return Uint8Array.from({ length: 54 }, (_, i) => i);
}

/** Applique un mouvement et renvoie un nouvel état (l'état reçu n'est pas modifié). */
export function applyMove(state: CubeState, move: Move): CubeState {
  const to = permutationOf(move);
  const next = new Uint8Array(54);
  for (let i = 0; i < 54; i++) next[to[i]] = state[i];
  return next;
}

export function applyAlg(state: CubeState, moves: readonly Move[]): CubeState {
  return moves.reduce(applyMove, state);
}

/** État obtenu en appliquant `alg` à un cube résolu. */
export function stateFromAlg(alg: string): CubeState {
  return applyAlg(solvedState(), parseAlg(alg));
}

/** Couleur (0..5, indice dans FACES) visible à l'emplacement `pos`. */
export function colorAt(state: CubeState, pos: number): number {
  return Math.floor(state[pos] / 9);
}

/** Résolu = chaque face est unie, quelle que soit l'orientation du cube dans l'espace. */
export function isSolved(state: CubeState): boolean {
  for (let p = 0; p < 54; p++) {
    if (colorAt(state, p) !== colorAt(state, p - (p % 9) + 4)) return false;
  }
  return true;
}

/** Représentation textuelle (54 lettres, ordre URFDLB), pratique pour les tests et le débogage. */
export function toFaceletString(state: CubeState): string {
  return Array.from(state, (_, p) => FACES[colorAt(state, p)]).join('');
}
