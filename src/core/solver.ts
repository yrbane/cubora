/**
 * Solveur « méthode débutant » (couche par couche), face blanche en bas.
 *
 * Il ne cherche pas la solution la plus courte : il résout comme on l'enseigne dans le cours,
 * avec les mêmes algorithmes, pour que l'élève reconnaisse chaque geste.
 *
 *   1. cross          croix sur la face du bas (recherche en largeur, arête par arête)
 *   2. corners        coins de la première couche
 *   3. middle         arêtes de la deuxième couche
 *   4. yellowCross    orienter les arêtes du haut
 *   5. yellowEdges    placer les arêtes du haut
 *   6. cornersPlace   placer les coins du haut
 *   7. cornersOrient  orienter les coins du haut
 *
 * Tout est exprimé par rapport aux centres : le solveur accepte un cube tenu dans n'importe quel sens.
 */
import { applyAlg, colorAt, isSolved, type CubeState } from './cube';
import { permutationOf, type FamilyName, type Move } from './moves';
import { parseAlg, simplifyAlg } from './notation';
import {
  ALL_EDGES,
  allSolved,
  centerOf,
  CORNERS,
  D_CORNERS,
  D_EDGES,
  EDGES,
  MIDDLE_EDGES,
  slotPlaced,
  slotSolved,
  U_CORNERS,
  U_EDGES,
  type Slot,
} from './pieces';

export const STAGE_IDS = [
  'cross',
  'corners',
  'middle',
  'yellowCross',
  'yellowEdges',
  'cornersPlace',
  'cornersOrient',
] as const;
export type StageId = (typeof STAGE_IDS)[number];

/** Algorithmes enseignés dans le cours — le solveur n'utilise que ceux-ci après la croix. */
export const TAUGHT = {
  cornerRight: "R U R'",
  cornerFront: "F' U' F",
  cornerUp: "R U2 R' U' R U R'",
  edgeRight: "U R U' R' U' F' U F",
  edgeLeft: "U' L' U L U F U' F'",
  yellowCross: "F R U R' U' F'",
  yellowEdges: "R U R' U R U2 R'",
  cornersPlace: "U R U' L' U R' U' L",
  cornersOrient: "R' D' R D R' D' R D",
} as const;

export interface SolveStep {
  /**
   * piece  : une pièce rejoint sa place (ses couleurs sont dans `colors`)
   * eject  : on déloge une pièce coincée au mauvais endroit
   * alg    : application d'un algorithme de la dernière couche
   * adjust : simple rotation de la face du haut
   */
  kind: 'piece' | 'eject' | 'alg' | 'adjust';
  colors?: number[];
  moves: Move[];
}

export interface SolveStage {
  id: StageId;
  steps: SolveStep[];
}

const alg = (text: string) => parseAlg(text);
const turn = (family: FamilyName, quarters: number): Move[] =>
  quarters % 4 ? [{ family, amount: (quarters % 4) as 1 | 2 | 3 }] : [];

// ── Étape 1 : la croix ──────────────────────────────────────────────────────

const FACE_TURNS: Move[] = (['U', 'D', 'L', 'R', 'F', 'B'] as const).flatMap((family) =>
  ([1, 2, 3] as const).map((amount) => ({ family, amount })),
);

/**
 * Recherche en largeur sur la seule position des autocollants suivis :
 * trouve la suite la plus courte amenant chaque `from[i]` en `goal[i]`.
 */
function shortestPath(from: number[], goal: number[]): Move[] {
  const encode = (ps: number[]) => ps.reduce((k, p) => k * 54 + p, 0);
  const goalKey = encode(goal);
  const startKey = encode(from);
  if (startKey === goalKey) return [];
  const parent = new Map<number, [number, number]>([[startKey, [-1, -1]]]);
  let frontier: number[][] = [from];
  const tables = FACE_TURNS.map(permutationOf);

  while (frontier.length) {
    const next: number[][] = [];
    for (const positions of frontier) {
      const fromKey = encode(positions);
      for (let m = 0; m < tables.length; m++) {
        const moved = positions.map((p) => tables[m][p]);
        const k = encode(moved);
        if (parent.has(k)) continue;
        parent.set(k, [fromKey, m]);
        if (k === goalKey) {
          const path: Move[] = [];
          for (let cur = k; cur !== startKey;) {
            const [prev, move] = parent.get(cur)!;
            path.unshift(FACE_TURNS[move]);
            cur = prev;
          }
          return path;
        }
        next.push(moved);
      }
    }
    frontier = next;
  }
  throw new Error('Croix : aucun chemin trouvé');
}

/** Emplacement actuel de l'autocollant `color` de l'arête portant les couleurs (color, other). */
function findEdgeSticker(state: CubeState, color: number, other: number): number {
  for (const [a, b] of ALL_EDGES) {
    if (colorAt(state, a) === color && colorAt(state, b) === other) return a;
    if (colorAt(state, b) === color && colorAt(state, a) === other) return b;
  }
  throw new Error('Arête introuvable : état de cube invalide');
}

function solveCross(start: CubeState): { state: CubeState; steps: SolveStep[] } {
  let state = start;
  const steps: SolveStep[] = [];
  const remaining = [...D_EDGES];
  const done: Slot[] = [];
  const colorsOf = (s: Slot) => s.map((p) => colorAt(state, centerOf(p)));
  const sticker = (s: Slot) => {
    const [down, side] = colorsOf(s);
    return findEdgeSticker(state, down, side);
  };

  while (remaining.length) {
    // À chaque tour, on place l'arête la moins coûteuse sans défaire celles déjà posées.
    let best: { slot: Slot; moves: Move[] } | undefined;
    for (const slot of remaining) {
      const tracked = [...done, slot];
      const moves = shortestPath(
        tracked.map(sticker),
        tracked.map((s) => s[0]),
      );
      if (!best || moves.length < best.moves.length) best = { slot, moves };
    }
    const { slot, moves } = best!;
    if (moves.length) steps.push({ kind: 'piece', colors: colorsOf(slot), moves });
    state = applyAlg(state, moves);
    remaining.splice(remaining.indexOf(slot), 1);
    done.push(slot);
  }
  return { state, steps };
}

// ── Étapes 2 et 3 : insérer les pièces des deux premières couches ───────────

interface InsertStage {
  /** Emplacements à remplir pendant l'étape. */
  slots: readonly Slot[];
  /** Emplacements déjà résolus qu'il ne faut pas défaire. */
  keep: readonly Slot[];
  /** Algorithmes d'insertion enseignés. */
  inserts: readonly string[];
  /** Algorithme servant à déloger une pièce coincée dans l'emplacement `working`. */
  eject: string;
  working: Slot;
}

function solveByInsertion(start: CubeState, stage: InsertStage) {
  let state = start;
  const steps: SolveStep[] = [];
  const solvedSlots = (s: CubeState) => stage.slots.filter((slot) => slotSolved(s, slot));

  for (let guard = 0; solvedSlots(state).length < stage.slots.length; guard++) {
    if (guard > 12) throw new Error('Insertion : la résolution ne converge pas');
    const before = solvedSlots(state);
    let best: { moves: Move[]; after: CubeState } | undefined;

    // On essaie chaque prise en main (rotation y), chaque réglage du haut (U) et chaque algorithme.
    for (let y = 0; y < 4; y++) {
      for (let u = 0; u < 4; u++) {
        for (const insert of stage.inserts) {
          const moves = simplifyAlg([...turn('y', y), ...turn('U', u), ...alg(insert)]);
          if (best && moves.length >= best.moves.length) continue;
          const after = applyAlg(state, moves);
          const now = solvedSlots(after);
          if (now.length > before.length && allSolved(after, stage.keep)) best = { moves, after };
        }
      }
    }

    if (best) {
      const placed = stage.slots.find((s) => slotSolved(best.after, s) && !before.includes(s));
      // Après une rotation y, « before » désigne d'autres pièces : on nomme la pièce par ses couleurs.
      const colors = (placed ?? stage.working).map((p) => colorAt(best.after, p));
      steps.push({ kind: 'piece', colors, moves: best.moves });
      state = best.after;
      continue;
    }

    // Aucune pièce disponible dans la couche du haut : on en déloge une mal placée.
    for (let y = 0; y < 4; y++) {
      const rotated = applyAlg(state, turn('y', y));
      if (slotSolved(rotated, stage.working)) continue;
      const moves = [...turn('y', y), ...alg(stage.eject)];
      steps.push({ kind: 'eject', moves });
      state = applyAlg(state, moves);
      break;
    }
  }
  return { state, steps };
}

// ── Étapes 4 à 6 : dernière couche par répétition d'un algorithme ───────────

/**
 * Recherche en largeur sur des « macros » (réglage + algorithme enseigné) :
 * renvoie la plus courte suite de macros menant à un état accepté par `goal`.
 */
function macroSearch(
  start: CubeState,
  macros: Move[][],
  goal: (s: CubeState) => boolean,
  maxDepth = 5,
): Move[][] {
  const keyOf = (s: CubeState) => String.fromCharCode(...s);
  let frontier: { state: CubeState; path: Move[][] }[] = [{ state: start, path: [] }];
  const seen = new Set([keyOf(start)]);
  for (let depth = 0; depth <= maxDepth; depth++) {
    const next: typeof frontier = [];
    for (const node of frontier) {
      if (goal(node.state)) return node.path;
      for (const macro of macros) {
        const state = applyAlg(node.state, macro);
        const k = keyOf(state);
        if (seen.has(k)) continue;
        seen.add(k);
        next.push({ state, path: [...node.path, macro] });
      }
    }
    frontier = next;
  }
  throw new Error('Dernière couche : aucune solution trouvée (cube invalide ?)');
}

const withSetups = (family: FamilyName, text: string) =>
  [0, 1, 2, 3].map((q) => [...turn(family, q), ...alg(text)]);

/** Nombre de quarts de tour de U qui aligne les arêtes du haut avec leurs centres (-1 si aucun). */
function edgesAlignment(state: CubeState): number {
  return [0, 1, 2, 3].find((q) => allSolved(applyAlg(state, turn('U', q)), U_EDGES)) ?? -1;
}

function solveLastLayerStage(start: CubeState, macros: Move[][], goal: (s: CubeState) => boolean) {
  const path = macroSearch(start, macros, goal);
  const steps: SolveStep[] = path.map((moves) => ({ kind: 'alg', moves }));
  return { state: path.reduce(applyAlg, start), steps };
}

// ── Étape 7 : orienter les coins du haut ────────────────────────────────────

function solveCornersOrient(start: CubeState) {
  let state = start;
  const steps: SolveStep[] = [];
  const upColor = (s: CubeState) => colorAt(s, 4);
  const oriented = (s: CubeState, slot: Slot) => colorAt(s, slot[0]) === upColor(s);
  const twist = alg(TAUGHT.cornersOrient);

  for (let guard = 0; !U_CORNERS.every((c) => oriented(state, c)); guard++) {
    if (guard > 12) throw new Error('Orientation des coins : cube invalide');
    // On amène le prochain coin mal orienté en haut-devant-droite, en ne tournant que la face du haut.
    const q = [0, 1, 2, 3].find((n) => !oriented(applyAlg(state, turn('U', n)), CORNERS.UFR))!;
    if (q) {
      steps.push({ kind: 'adjust', moves: turn('U', q) });
      state = applyAlg(state, turn('U', q));
    }
    while (!oriented(state, CORNERS.UFR)) {
      steps.push({ kind: 'alg', moves: twist });
      state = applyAlg(state, twist);
    }
  }
  const last = [0, 1, 2, 3].find((n) => isSolved(applyAlg(state, turn('U', n))));
  if (last === undefined) throw new Error('Orientation des coins : cube invalide');
  if (last) {
    steps.push({ kind: 'adjust', moves: turn('U', last) });
    state = applyAlg(state, turn('U', last));
  }
  return { state, steps };
}

// ── Orchestration ───────────────────────────────────────────────────────────

/** Résout `start` par la méthode débutant et détaille la solution étape par étape. */
export function solveBeginner(start: CubeState): SolveStage[] {
  const stages: SolveStage[] = [];
  let state = start;
  const run = (id: StageId, result: { state: CubeState; steps: SolveStep[] }) => {
    stages.push({ id, steps: result.steps });
    state = result.state;
  };
  const firstLayer = [...D_EDGES, ...D_CORNERS];

  run('cross', solveCross(state));
  run(
    'corners',
    solveByInsertion(state, {
      slots: D_CORNERS,
      keep: D_EDGES,
      inserts: [TAUGHT.cornerRight, TAUGHT.cornerFront, TAUGHT.cornerUp],
      eject: TAUGHT.cornerRight,
      working: CORNERS.DFR,
    }),
  );
  run(
    'middle',
    solveByInsertion(state, {
      slots: MIDDLE_EDGES,
      keep: firstLayer,
      inserts: [TAUGHT.edgeRight, TAUGHT.edgeLeft],
      eject: TAUGHT.edgeRight,
      working: EDGES.FR,
    }),
  );
  run(
    'yellowCross',
    solveLastLayerStage(state, withSetups('U', TAUGHT.yellowCross), (s) =>
      U_EDGES.every((e) => colorAt(s, e[0]) === colorAt(s, 4)),
    ),
  );
  run(
    'yellowEdges',
    solveLastLayerStage(state, withSetups('U', TAUGHT.yellowEdges), (s) => edgesAlignment(s) >= 0),
  );
  const align = edgesAlignment(state);
  if (align > 0) {
    stages[stages.length - 1].steps.push({ kind: 'adjust', moves: turn('U', align) });
    state = applyAlg(state, turn('U', align));
  }
  run(
    'cornersPlace',
    solveLastLayerStage(state, withSetups('y', TAUGHT.cornersPlace), (s) =>
      U_CORNERS.every((c) => slotPlaced(s, c)),
    ),
  );
  run('cornersOrient', solveCornersOrient(state));

  if (!isSolved(state)) throw new Error('Le solveur n’a pas abouti : état de cube invalide');
  return stages;
}

/** Tous les mouvements de la solution, dans l'ordre. */
export const flattenSolution = (stages: readonly SolveStage[]): Move[] =>
  stages.flatMap((stage) => stage.steps.flatMap((step) => step.moves));
