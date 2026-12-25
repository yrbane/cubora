/**
 * Catalogue des algorithmes exposés dans la bibliothèque.
 *
 * Les textes (noms de groupes, descriptions) vivent dans les fichiers de langue :
 * ici on ne manipule que des identifiants.
 */
import { applyAlg, solvedState, type CubeState } from '../../core/cube';
import type { MaskId } from '../../core/masks';
import { parseAlg } from '../../core/notation';
import { CORNERS, EDGES } from '../../core/pieces';
import { setupFor } from '../../core/setup';
import { TAUGHT } from '../../core/solver';
import { F2L_ALGS } from './f2l';
import { OLL_ALGS } from './oll';
import { PLL_ALGS } from './pll';

export const SET_IDS = ['beginner', 'f2l', 'oll', 'pll', 'patterns'] as const;
export type SetId = (typeof SET_IDS)[number];

export interface AlgCase {
  /** Identifiant stable, utilisé dans l'URL (ex. « oll-27 »). */
  id: string;
  set: SetId;
  /** Groupe du cas ; sert de clé de traduction (`groups.<group>`). */
  group: string;
  /** Nom court non traduit (« OLL 27 », « Aa »…). Absent si le nom est traduit (`cases.<id>`). */
  label?: string;
  alg: string;
  /** Pièces affichées en couleur pour ce cas. */
  mask: MaskId;
  /** Schéma : vue de dessus (dernière couche) ou vue en perspective. */
  diagram: 'top' | 'iso';
  /** Vrai pour un motif : on part du cube résolu au lieu de partir du cas à résoudre. */
  fromSolved?: boolean;
  /** Fait partie de la version « 2-look » (apprentissage en deux temps). */
  twoLook?: boolean;
}

// ── Méthode débutant ────────────────────────────────────────────────────────

const beginner = (
  key: string,
  group: string,
  alg: string,
  mask: MaskId,
  diagram: 'top' | 'iso',
): AlgCase => ({ id: `beginner-${key}`, set: 'beginner', group, alg, mask, diagram });

const TWIST = "(R' D' R D) (R' D' R D)";

const BEGINNER: AlgCase[] = [
  beginner('cornerRight', 'firstLayer', TAUGHT.cornerRight, 'firstLayer', 'iso'),
  beginner('cornerFront', 'firstLayer', TAUGHT.cornerFront, 'firstLayer', 'iso'),
  beginner('cornerUp', 'firstLayer', TAUGHT.cornerUp, 'firstLayer', 'iso'),
  beginner('edgeRight', 'secondLayer', TAUGHT.edgeRight, 'f2l', 'iso'),
  beginner('edgeLeft', 'secondLayer', TAUGHT.edgeLeft, 'f2l', 'iso'),
  beginner('yellowCross', 'lastLayer', TAUGHT.yellowCross, 'yellowCross', 'top'),
  beginner('yellowEdges', 'lastLayer', `${TAUGHT.yellowEdges} U`, 'yellowEdges', 'top'),
  beginner('cornersPlace', 'lastLayer', TAUGHT.cornersPlace, 'full', 'top'),
  // Démonstration complète : deux coins pivotés, puis le bas du cube se reforme.
  beginner('cornersOrient', 'lastLayer', `${TWIST} U ${TWIST} ${TWIST} U'`, 'full', 'top'),
];

// ── F2L ─────────────────────────────────────────────────────────────────────

/**
 * Où se trouvent le coin et l'arête de la paire avant-droite dans l'état `state`.
 * Sert à classer un cas de F2L et à vérifier que les 41 cas sont tous distincts.
 */
export function describeF2L(state: CubeState) {
  const cornerAt = state.indexOf(CORNERS.DFR[0]);
  const edgeAt = state.indexOf(EDGES.FR[0]);
  const edgeOther = state.indexOf(EDGES.FR[1]);
  const isTop = (p: number) => p < 9;
  const onTopLayer = (p: number) =>
    isTop(p) || [9, 18, 36, 45].some((row) => p >= row && p < row + 3);
  return {
    cornerAt,
    edgeAt,
    cornerOnTop: onTopLayer(cornerAt),
    whiteUp: isTop(cornerAt),
    edgeOnTop: onTopLayer(edgeAt) && onTopLayer(edgeOther),
  };
}

function f2lGroup(alg: string): string {
  const moves = parseAlg(alg);
  if (moves.length <= 4) return 'f2lBasic';
  const d = describeF2L(applyAlg(solvedState(), setupFor(moves)));
  if (d.cornerOnTop && d.edgeOnTop) return d.whiteUp ? 'f2lWhiteUp' : 'f2lWhiteSide';
  if (d.cornerOnTop) return 'f2lEdgeInSlot';
  return d.edgeOnTop ? 'f2lCornerInSlot' : 'f2lBothInSlot';
}

const F2L: AlgCase[] = F2L_ALGS.map((alg, i) => ({
  id: `f2l-${i + 1}`,
  set: 'f2l',
  group: f2lGroup(alg),
  label: `F2L ${i + 1}`,
  alg,
  mask: 'f2l',
  diagram: 'iso',
}));

// ── OLL ─────────────────────────────────────────────────────────────────────

const OLL_GROUPS: Record<string, readonly number[]> = {
  ollCross: [21, 22, 23, 24, 25, 26, 27],
  ollDot: [1, 2, 3, 4, 17, 18, 19, 20],
  ollT: [33, 45],
  ollSquare: [5, 6],
  ollC: [34, 46],
  ollW: [36, 38],
  ollCornersDone: [28, 57],
  ollP: [31, 32, 43, 44],
  ollI: [51, 52, 55, 56],
  ollFish: [9, 10, 35, 37],
  ollKnight: [13, 14, 15, 16],
  ollAwkward: [29, 30, 41, 42],
  ollSmallL: [47, 48, 49, 50, 53, 54],
  ollLightning: [7, 8, 11, 12, 39, 40],
};

/** Cas appris en premier dans l'approche « 2-look » : 3 pour les arêtes, 7 pour les coins. */
const OLL_TWO_LOOK = [2, 44, 45, 21, 22, 23, 24, 25, 26, 27];

/** L'algorithme « 2-look » du point : deux fois le geste de la croix jaune. */
const OLL_OVERRIDES: Record<number, string> = { 2: "F R U R' U' F' f R U R' U' f'" };

// Présentés famille par famille (les plus utiles d'abord), dans l'ordre de OLL_GROUPS.
const OLL: AlgCase[] = Object.entries(OLL_GROUPS).flatMap(([group, numbers]) =>
  numbers.map((n): AlgCase => ({
    id: `oll-${n}`,
    set: 'oll',
    group,
    label: `OLL ${n}`,
    alg: OLL_OVERRIDES[n] ?? OLL_ALGS[n - 1],
    mask: 'oll',
    diagram: 'top',
    twoLook: OLL_TWO_LOOK.includes(n),
  })),
);

// ── PLL ─────────────────────────────────────────────────────────────────────

const PLL_GROUPS: Record<string, readonly string[]> = {
  pllEdges: ['Ua', 'Ub', 'H', 'Z'],
  pllCorners: ['Aa', 'Ab', 'E'],
  pllAdjacent: ['T', 'Ja', 'Jb', 'F', 'Ra', 'Rb', 'Ga', 'Gb', 'Gc', 'Gd'],
  pllDiagonal: ['Y', 'V', 'Na', 'Nb'],
};
const PLL_TWO_LOOK = ['T', 'Y', 'Ua', 'Ub', 'H', 'Z'];

const PLL: AlgCase[] = Object.entries(PLL_GROUPS).flatMap(([group, names]) =>
  names.map((name): AlgCase => ({
    id: `pll-${name}`,
    set: 'pll',
    group,
    label: name,
    alg: PLL_ALGS[name as keyof typeof PLL_ALGS],
    mask: 'full',
    diagram: 'top',
    twoLook: PLL_TWO_LOOK.includes(name),
  })),
);

// ── Motifs ──────────────────────────────────────────────────────────────────

const pattern = (key: string, group: string, alg: string): AlgCase => ({
  id: `pattern-${key}`,
  set: 'patterns',
  group,
  alg,
  mask: 'full',
  diagram: 'iso',
  fromSolved: true,
});

const PATTERNS: AlgCase[] = [
  pattern('checkerboard', 'patternClassic', 'M2 E2 S2'),
  pattern('sixSpots', 'patternClassic', "U D' R L' F B' U D'"),
  pattern('fourSpots', 'patternClassic', "F2 B2 U D' R2 L2 U D'"),
  pattern('zigzag', 'patternClassic', "L R F B U' D' L' R'"),
  pattern('plus', 'patternClassic', "U F B' L2 U2 L2 F' B U2 L2 U"),
  pattern('wire', 'patternClassic', 'R L F B R L F B R L F B R2 B2 L2 R2 B2 L2'),
  pattern('cubeInCube', 'patternAdvanced', "F L F U' R U F2 L2 U' L' B D' B' L2 U"),
  pattern('cubeInCubeInCube', 'patternAdvanced', "U' L' U' F' R2 B' R F U B2 U B' L U' F U R F'"),
  pattern('snake', 'patternAdvanced', "L U B' U' R L' B R' F B' D R D' F'"),
  pattern('superflip', 'patternAdvanced', "U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2"),
];

// ── Accès ───────────────────────────────────────────────────────────────────

export const ALGORITHMS: readonly AlgCase[] = [...BEGINNER, ...F2L, ...OLL, ...PLL, ...PATTERNS];

export const casesOf = (set: SetId) => ALGORITHMS.filter((c) => c.set === set);
export const findCase = (id: string) => ALGORITHMS.find((c) => c.id === id);

/** Groupes d'un jeu, dans l'ordre d'apparition des cas. */
export const groupsOf = (set: SetId) => [...new Set(casesOf(set).map((c) => c.group))];

/** Mouvements à appliquer à un cube résolu pour obtenir l'état de départ du cas. */
export function setupMoves(c: AlgCase) {
  return c.fromSolved ? [] : setupFor(parseAlg(c.alg));
}

/** État montré par le schéma : le cas à résoudre, ou le motif obtenu. */
export function previewState(c: AlgCase): CubeState {
  return applyAlg(solvedState(), c.fromSolved ? parseAlg(c.alg) : setupMoves(c));
}
