/**
 * Géométrie du cube 3×3×3.
 *
 * Repère : x vers la droite (face R), y vers le haut (face U), z vers l'observateur (face F).
 * Chaque petit cube occupe une position à coordonnées entières dans {-1, 0, 1}³.
 * Une « facette » (autocollant) est décrite par la position de son petit cube et sa normale.
 *
 * Cette description est l'unique source de vérité : le modèle logique (permutations)
 * comme le rendu WebGL en sont dérivés, ils ne peuvent donc pas diverger.
 */

export type Vec3 = readonly [number, number, number];
export type Axis = 0 | 1 | 2;

/** Ordre des faces (convention de Kociemba) ; l'indice sert aussi d'identifiant de couleur. */
export const FACES = ['U', 'R', 'F', 'D', 'L', 'B'] as const;
export type FaceName = (typeof FACES)[number];

interface FaceDef {
  /** Normale sortante de la face. */
  normal: Vec3;
  /** Direction « vers la droite » quand on regarde la face de l'extérieur. */
  right: Vec3;
  /** Direction « vers le bas » quand on regarde la face de l'extérieur. */
  down: Vec3;
}

export const FACE_DEFS: readonly FaceDef[] = [
  { normal: [0, 1, 0], right: [1, 0, 0], down: [0, 0, 1] }, // U, vue de dessus (F en bas)
  { normal: [1, 0, 0], right: [0, 0, -1], down: [0, -1, 0] }, // R
  { normal: [0, 0, 1], right: [1, 0, 0], down: [0, -1, 0] }, // F
  { normal: [0, -1, 0], right: [1, 0, 0], down: [0, 0, -1] }, // D, vue de dessous (F en haut)
  { normal: [-1, 0, 0], right: [0, 0, 1], down: [0, -1, 0] }, // L
  { normal: [0, 0, -1], right: [-1, 0, 0], down: [0, -1, 0] }, // B, vue de derrière
];

export interface Facelet {
  /** Indice de la face (0..5) dans FACES. */
  face: number;
  /** Position du petit cube portant la facette. */
  pos: Vec3;
  /** Normale sortante de la facette. */
  normal: Vec3;
}

const key = (pos: Vec3, normal: Vec3) => `${pos.join(',')}|${normal.join(',')}`;

/** Les 54 facettes : 9 par face, ligne par ligne, de gauche à droite. */
export const FACELETS: readonly Facelet[] = FACE_DEFS.flatMap((def, face) =>
  Array.from({ length: 9 }, (_, i): Facelet => {
    const row = Math.floor(i / 3) - 1;
    const col = (i % 3) - 1;
    const pos = [0, 1, 2].map(
      (k) => def.normal[k] + col * def.right[k] + row * def.down[k],
    ) as unknown as Vec3;
    return { face, pos, normal: def.normal };
  }),
);

const INDEX = new Map(FACELETS.map((f, i) => [key(f.pos, f.normal), i]));

/** Indice de la facette située sur le petit cube `pos` et orientée selon `normal`. */
export function faceletIndex(pos: Vec3, normal: Vec3): number {
  const i = INDEX.get(key(pos, normal));
  if (i === undefined) throw new Error(`Facette inexistante : ${key(pos, normal)}`);
  return i;
}

/** Indice de la face dont la normale est `normal`. */
export function faceOfNormal(normal: Vec3): number {
  return FACE_DEFS.findIndex((d) => d.normal.every((v, k) => v === normal[k]));
}

/**
 * Fait tourner un vecteur entier d'un quart de tour autour d'un axe.
 * `dir = +1` : sens trigonométrique vu depuis l'extrémité positive de l'axe.
 */
export function rotateQuarter(v: Vec3, axis: Axis, dir: 1 | -1): Vec3 {
  const [x, y, z] = v;
  // `|| 0` évite les zéros négatifs, qui fausseraient les clés de recherche.
  const fix = (r: number[]) => r.map((c) => c || 0) as unknown as Vec3;
  if (axis === 0) return fix(dir === 1 ? [x, -z, y] : [x, z, -y]);
  if (axis === 1) return fix(dir === 1 ? [z, y, -x] : [-z, y, x]);
  return fix(dir === 1 ? [-y, x, z] : [y, -x, z]);
}

/** Facettes portées par le petit cube situé en `pos` (1 pour un centre, 2 une arête, 3 un coin). */
export function cubieFacelets(pos: Vec3): number[] {
  const out: number[] = [];
  for (const axis of [1, 0, 2] as const) {
    if (pos[axis] === 0) continue;
    const normal = [0, 0, 0];
    normal[axis] = pos[axis];
    out.push(faceletIndex(pos, normal as unknown as Vec3));
  }
  return out;
}
