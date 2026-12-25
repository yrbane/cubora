import { describe, expect, it } from 'vitest';
import { applyAlg, colorAt, isSolved, solvedState, stateFromAlg } from '../src/core/cube';
import { parseAlg } from '../src/core/notation';
import {
  allSolved,
  D_CORNERS,
  D_EDGES,
  MIDDLE_EDGES,
  slotPlaced,
  U_CORNERS,
  U_EDGES,
} from '../src/core/pieces';
import { randomScramble } from '../src/core/scramble';
import { flattenSolution, solveBeginner, STAGE_IDS, TAUGHT } from '../src/core/solver';
import type { CubeState } from '../src/core/cube';

/** Ce que chaque étape doit garantir une fois terminée (les acquis précédents inclus). */
const POSTCONDITIONS: ((s: CubeState) => boolean)[] = [
  (s) => allSolved(s, D_EDGES),
  (s) => allSolved(s, D_CORNERS),
  (s) => allSolved(s, MIDDLE_EDGES),
  (s) => U_EDGES.every((e) => colorAt(s, e[0]) === colorAt(s, 4)),
  (s) => allSolved(s, U_EDGES),
  (s) => U_CORNERS.every((c) => slotPlaced(s, c)),
  (s) => isSolved(s),
];

function rng(seed: number) {
  return () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
}

describe('solveur méthode débutant', () => {
  it('ne propose rien pour un cube déjà résolu', () => {
    const stages = solveBeginner(solvedState());
    expect(stages.map((s) => s.id)).toEqual([...STAGE_IDS]);
    expect(flattenSolution(stages)).toEqual([]);
  });

  it('résout 300 mélanges en validant chaque étape', () => {
    const random = rng(2026);
    let longest = 0;
    for (let n = 0; n < 300; n++) {
      let state = applyAlg(solvedState(), randomScramble(25, random));
      const stages = solveBeginner(state);
      stages.forEach((stage, i) => {
        for (const step of stage.steps) {
          expect(step.moves.length).toBeGreaterThan(0);
          state = applyAlg(state, step.moves);
        }
        for (let k = 0; k <= i; k++) expect(POSTCONDITIONS[k](state)).toBe(true);
      });
      longest = Math.max(longest, flattenSolution(stages).length);
    }
    expect(longest).toBeLessThan(260);
  });

  it('nomme chaque pièce posée par ses couleurs', () => {
    const stages = solveBeginner(stateFromAlg("R U F' L2 D B' R2 U' F D2 L B"));
    const cross = stages[0].steps;
    expect(cross.length).toBeGreaterThan(0);
    for (const step of cross) {
      expect(step.kind).toBe('piece');
      expect(step.colors).toHaveLength(2);
      expect(step.colors![0]).toBe(3); // la couleur du bas en premier
    }
    for (const step of stages[1].steps.filter((s) => s.kind === 'piece')) {
      expect(step.colors).toHaveLength(3);
    }
  });

  it('accepte un cube tenu dans un autre sens', () => {
    const state = stateFromAlg("x y' R U F' L2 D B' R2 U' F D2");
    expect(isSolved(applyAlg(state, flattenSolution(solveBeginner(state))))).toBe(true);
  });

  it('n’utilise que les algorithmes du cours après la croix', () => {
    const taught = Object.values(TAUGHT).map((a) => parseAlg(a).length);
    const stages = solveBeginner(stateFromAlg("D2 F' L U2 R' B D' F2 U L' B2 R"));
    for (const stage of stages.slice(3)) {
      for (const step of stage.steps.filter((s) => s.kind === 'alg')) {
        // algorithme seul, ou précédé d'un unique mouvement de réglage
        expect(taught.some((n) => step.moves.length === n || step.moves.length === n + 1)).toBe(
          true,
        );
      }
    }
  });
});
