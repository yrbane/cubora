/**
 * Emplacements des pièces (arêtes, coins, centres) exprimés en indices de facettes.
 * Un « emplacement » est fixe dans l'espace ; ce sont les pièces qui s'y succèdent.
 */
import { colorAt, type CubeState } from './cube';
import { cubieFacelets, type Vec3 } from './geometry';

/** Facettes d'un emplacement, celle de la face U/D en premier quand elle existe. */
export type Slot = readonly number[];

const slot = (x: number, y: number, z: number): Slot => cubieFacelets([x, y, z] as Vec3);

export const EDGES = {
  UF: slot(0, 1, 1),
  UR: slot(1, 1, 0),
  UB: slot(0, 1, -1),
  UL: slot(-1, 1, 0),
  DF: slot(0, -1, 1),
  DR: slot(1, -1, 0),
  DB: slot(0, -1, -1),
  DL: slot(-1, -1, 0),
  FR: slot(1, 0, 1),
  FL: slot(-1, 0, 1),
  BR: slot(1, 0, -1),
  BL: slot(-1, 0, -1),
} as const;

export const CORNERS = {
  UFR: slot(1, 1, 1),
  UFL: slot(-1, 1, 1),
  UBL: slot(-1, 1, -1),
  UBR: slot(1, 1, -1),
  DFR: slot(1, -1, 1),
  DFL: slot(-1, -1, 1),
  DBL: slot(-1, -1, -1),
  DBR: slot(1, -1, -1),
} as const;

export const U_EDGES: readonly Slot[] = [EDGES.UF, EDGES.UR, EDGES.UB, EDGES.UL];
export const D_EDGES: readonly Slot[] = [EDGES.DF, EDGES.DR, EDGES.DB, EDGES.DL];
export const MIDDLE_EDGES: readonly Slot[] = [EDGES.FR, EDGES.FL, EDGES.BR, EDGES.BL];
export const U_CORNERS: readonly Slot[] = [CORNERS.UFR, CORNERS.UFL, CORNERS.UBL, CORNERS.UBR];
export const D_CORNERS: readonly Slot[] = [CORNERS.DFR, CORNERS.DFL, CORNERS.DBL, CORNERS.DBR];
export const ALL_EDGES: readonly Slot[] = Object.values(EDGES);

/** Emplacement du centre de la face portant la facette `p`. */
export const centerOf = (p: number) => p - (p % 9) + 4;

/** Couleur du centre de la face `face` (0..5). */
export const centerColor = (state: CubeState, face: number) => colorAt(state, face * 9 + 4);

/** La pièce est à sa place et bien orientée : chaque facette a la couleur de son centre. */
export function slotSolved(state: CubeState, s: Slot): boolean {
  return s.every((p) => colorAt(state, p) === colorAt(state, centerOf(p)));
}

/** La bonne pièce est là, quelle que soit son orientation. */
export function slotPlaced(state: CubeState, s: Slot): boolean {
  const here = s.map((p) => colorAt(state, p)).sort();
  const wanted = s.map((p) => colorAt(state, centerOf(p))).sort();
  return here.every((c, i) => c === wanted[i]);
}

export const countSolved = (state: CubeState, slots: readonly Slot[]) =>
  slots.filter((s) => slotSolved(state, s)).length;

export const allSolved = (state: CubeState, slots: readonly Slot[]) =>
  slots.every((s) => slotSolved(state, s));
