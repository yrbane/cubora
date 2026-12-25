/**
 * Vérification mathématique du catalogue : chaque algorithme est exécuté sur le modèle du cube.
 * Une faute de frappe dans une formule casse forcément l'une de ces propriétés.
 */
import { describe, expect, it } from 'vitest';
import { applyAlg, colorAt, isSolved, solvedState, type CubeState } from '../src/core/cube';
import { parseAlg } from '../src/core/notation';
import {
  allSolved,
  centerOf,
  CORNERS,
  countSolved,
  D_CORNERS,
  D_EDGES,
  EDGES,
  MIDDLE_EDGES,
  slotPlaced,
  slotSolved,
  U_CORNERS,
  U_EDGES,
  ALL_EDGES,
} from '../src/core/pieces';
import {
  ALGORITHMS,
  casesOf,
  describeF2L,
  findCase,
  groupsOf,
  previewState,
  SET_IDS,
  setupMoves,
} from '../src/data/algorithms';

const F2L_SLOTS = [...D_EDGES, ...D_CORNERS, ...MIDDLE_EDGES];
const caseState = (id: string) => previewState(findCase(id)!);
const turnU = (s: CubeState, q: number) => applyAlg(s, parseAlg(['', 'U', 'U2', "U'"][q]));
const turnY = (s: CubeState, q: number) => applyAlg(s, parseAlg(['', 'y', 'y2', "y'"][q]));
const topIsYellow = (s: CubeState) => [0, 1, 2, 3, 4, 5, 6, 7, 8].every((p) => colorAt(s, p) === 0);

describe('catalogue', () => {
  it('compte tous les cas attendus, avec des identifiants uniques', () => {
    expect(casesOf('f2l')).toHaveLength(41);
    expect(casesOf('oll')).toHaveLength(57);
    expect(casesOf('pll')).toHaveLength(21);
    expect(casesOf('beginner')).toHaveLength(9);
    expect(new Set(ALGORITHMS.map((c) => c.id)).size).toBe(ALGORITHMS.length);
    for (const set of SET_IDS) expect(groupsOf(set).length).toBeGreaterThan(0);
  });

  it.each(ALGORITHMS.map((c) => [c.id, c] as const))(
    '%s : la mise en place garde les centres en place et l’algorithme résout le cas',
    (_, c) => {
      const start = applyAlg(solvedState(), setupMoves(c));
      for (const center of [4, 13, 22, 31, 40, 49]) expect(start[center]).toBe(center);
      if (c.fromSolved) return;
      expect(isSolved(start)).toBe(false);
      expect(isSolved(applyAlg(start, parseAlg(c.alg)))).toBe(true);
    },
  );
});

describe('méthode débutant', () => {
  it('chaque cas ne dérange que les pièces de son étape', () => {
    for (const id of ['cornerRight', 'cornerFront', 'cornerUp']) {
      const s = caseState(`beginner-${id}`);
      expect(allSolved(s, D_EDGES)).toBe(true);
      expect(countSolved(s, D_CORNERS)).toBe(3);
      expect(slotSolved(s, CORNERS.DFR)).toBe(false);
    }
    for (const id of ['edgeRight', 'edgeLeft']) {
      const s = caseState(`beginner-${id}`);
      expect(allSolved(s, [...D_EDGES, ...D_CORNERS])).toBe(true);
      expect(countSolved(s, MIDDLE_EDGES)).toBe(3);
    }
    for (const id of ['yellowCross', 'yellowEdges', 'cornersPlace', 'cornersOrient']) {
      expect(allSolved(caseState(`beginner-${id}`), F2L_SLOTS)).toBe(true);
    }
    expect(allSolved(caseState('beginner-cornersPlace'), U_EDGES)).toBe(true);
    const twisted = caseState('beginner-cornersOrient');
    expect(U_CORNERS.every((c) => slotPlaced(twisted, c))).toBe(true);
    expect(countSolved(twisted, U_CORNERS)).toBe(2);
  });
});

describe('F2L', () => {
  const states = casesOf('f2l').map((c) => previewState(c));

  it('chaque cas laisse intacts la croix et les trois autres paires', () => {
    for (const s of states) {
      expect(allSolved(s, D_EDGES)).toBe(true);
      expect(allSolved(s, [CORNERS.DFL, CORNERS.DBL, CORNERS.DBR])).toBe(true);
      expect(allSolved(s, [EDGES.FL, EDGES.BL, EDGES.BR])).toBe(true);
    }
  });

  it('les 41 cas sont tous différents', () => {
    const key = (s: CubeState) => {
      const d = describeF2L(s);
      return `${d.cornerAt}/${d.edgeAt}`;
    };
    // Deux états identiques à une rotation du haut près représentent le même cas.
    const canonical = states.map((s) => [0, 1, 2, 3].map((q) => key(turnU(s, q))).sort()[0]);
    expect(new Set(canonical).size).toBe(41);
  });

  it('répartit les cas dans les six familles attendues', () => {
    const count = (g: string) => casesOf('f2l').filter((c) => c.group === g).length;
    expect(count('f2lBasic')).toBe(4);
    expect(count('f2lWhiteSide')).toBe(12);
    expect(count('f2lWhiteUp')).toBe(8);
    expect(count('f2lEdgeInSlot')).toBe(6);
    expect(count('f2lCornerInSlot')).toBe(6);
    expect(count('f2lBothInSlot')).toBe(5);
  });
});

describe('OLL', () => {
  const cases = Array.from({ length: 57 }, (_, i) => findCase(`oll-${i + 1}`)!);
  const states = cases.map((c) => previewState(c));
  const edgesUp = (s: CubeState) => U_EDGES.filter((e) => colorAt(s, e[0]) === 0).length;
  const cornersUp = (s: CubeState) => U_CORNERS.filter((c) => colorAt(s, c[0]) === 0).length;
  const byNumber = (n: number) => states[n - 1];

  it('chaque cas garde les deux premières couches résolues', () => {
    for (const s of states) {
      expect(allSolved(s, F2L_SLOTS)).toBe(true);
      expect(topIsYellow(s)).toBe(false);
    }
  });

  it('les 57 dessins d’orientation sont tous différents', () => {
    const pattern = (s: CubeState) =>
      [...U_EDGES, ...U_CORNERS].map((slot) => slot.findIndex((p) => colorAt(s, p) === 0)).join('');
    const canonical = states.map((s) => [0, 1, 2, 3].map((q) => pattern(turnY(s, q))).sort()[0]);
    expect(new Set(canonical).size).toBe(57);
  });

  it('la numérotation correspond aux familles connues', () => {
    for (const n of [1, 2, 3, 4, 17, 18, 19, 20]) expect(edgesUp(byNumber(n))).toBe(0);
    for (const n of [21, 22, 23, 24, 25, 26, 27]) expect(edgesUp(byNumber(n))).toBe(4);
    for (const n of [28, 57]) expect(cornersUp(byNumber(n))).toBe(4);
    const others = cases.filter((c) => !['ollDot', 'ollCross'].includes(c.group));
    for (const c of others) expect(edgesUp(previewState(c))).toBe(2);
    // Repères sûrs : 21 = aucun coin orienté (H), 27 = Sune (un coin), 45 = geste de la croix jaune.
    expect(cornersUp(byNumber(21))).toBe(0);
    expect(cornersUp(byNumber(27))).toBe(1);
    expect(cases[44].alg).toBe("F R U R' U' F'");
  });
});

describe('PLL', () => {
  const cases = casesOf('pll');
  const states = cases.map((c) => previewState(c));
  const RING = [18, 19, 20, 9, 10, 11, 45, 46, 47, 36, 37, 38];
  const CYCLE = [2, 1, 5, 4]; // faces F, R, B, L dans l'ordre du tour

  /** Signature de la permutation, identique pour tous les états équivalents à une rotation près. */
  const signature = (s: CubeState) => {
    const code = RING.map(
      (p) => (CYCLE.indexOf(colorAt(s, p)) - CYCLE.indexOf(colorAt(s, centerOf(p))) + 4) % 4,
    );
    const variants: string[] = [];
    for (let shift = 0; shift < 12; shift += 3) {
      for (let add = 0; add < 4; add++) {
        variants.push(code.map((_, i) => (code[(i + shift) % 12] + add) % 4).join(''));
      }
    }
    return variants.sort()[0];
  };

  it('chaque cas garde les deux couches et la face jaune, sans être résolu', () => {
    for (const s of states) {
      expect(allSolved(s, F2L_SLOTS)).toBe(true);
      expect(topIsYellow(s)).toBe(true);
      expect([0, 1, 2, 3].some((q) => isSolved(turnU(s, q)))).toBe(false);
    }
  });

  it('les 21 permutations sont toutes différentes', () => {
    expect(new Set(states.map(signature)).size).toBe(21);
  });

  it('les familles décrivent bien ce qui bouge', () => {
    cases.forEach((c, i) => {
      const s = states[i];
      const aligned = (slots: typeof U_EDGES) =>
        [0, 1, 2, 3].some((q) => allSolved(turnU(s, q), slots));
      if (c.group === 'pllEdges') expect(aligned(U_CORNERS)).toBe(true);
      if (c.group === 'pllCorners') expect(aligned(U_EDGES)).toBe(true);
      if (c.group === 'pllAdjacent' || c.group === 'pllDiagonal') {
        expect(aligned(U_CORNERS) || aligned(U_EDGES)).toBe(false);
      }
    });
  });
});

describe('motifs', () => {
  const faces = (id: string) => {
    const s = caseState(`pattern-${id}`);
    return [0, 1, 2, 3, 4, 5].map((f) => {
      const counts = new Map<number, number>();
      for (let i = 0; i < 9; i++) {
        const c = colorAt(s, f * 9 + i);
        counts.set(c, (counts.get(c) ?? 0) + 1);
      }
      return [...counts.values()].sort((a, b) => a - b).join('+');
    });
  };

  it('dessinent bien ce que leur nom annonce', () => {
    expect(faces('checkerboard')).toEqual(Array(6).fill('4+5'));
    expect(faces('sixSpots')).toEqual(Array(6).fill('1+8'));
    expect(faces('fourSpots').sort()).toEqual(['1+8', '1+8', '1+8', '1+8', '9', '9']);
    expect(faces('cubeInCube')).toEqual(Array(6).fill('4+5'));
    expect(faces('cubeInCubeInCube')).toEqual(Array(6).fill('1+3+5'));
    expect(faces('plus')).toEqual(Array(6).fill('4+5'));
    expect(faces('snake')).toEqual(Array(6).fill('3+6'));
    expect(faces('wire').sort()).toEqual(['4+5', '4+5', '4+5', '4+5', '9', '9']);
  });

  it('le superflip retourne les douze arêtes sans rien déplacer', () => {
    const s = caseState('pattern-superflip');
    expect(allSolved(s, [...U_CORNERS, ...D_CORNERS])).toBe(true);
    for (const edge of ALL_EDGES) {
      expect(slotPlaced(s, edge)).toBe(true);
      expect(slotSolved(s, edge)).toBe(false);
    }
  });
});
