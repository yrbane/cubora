/**
 * Schémas SVG d'un état du cube : vue de dessus (dernière couche et ses côtés)
 * ou vue en perspective (faces haut, avant et droite).
 * Dessinés à partir du même modèle que le cube 3D, ils montrent donc exactement le même cas.
 */
import { colorAt, type CubeState } from '../core/cube';
import { FACE_DEFS, FACELETS } from '../core/geometry';
import { BODY_COLOR, FACE_COLORS, MUTED_COLOR } from './palette';

const fill = (state: CubeState, mask: readonly boolean[], p: number) =>
  mask[state[p]] ? FACE_COLORS[colorAt(state, p)] : MUTED_COLOR;

const rect = (x: number, y: number, w: number, h: number, color: string, r = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;

/** Vue de dessus : la face du haut, entourée de la rangée supérieure des quatre côtés. */
function topView(state: CubeState, mask: readonly boolean[]): string {
  const parts: string[] = [rect(12, 12, 76, 76, BODY_COLOR, 7)];
  const cell = (i: number) => 15 + i * 24;
  for (let i = 0; i < 9; i++) {
    parts.push(rect(cell(i % 3), cell(Math.floor(i / 3)), 22, 22, fill(state, mask, i), 4));
  }
  for (let c = 0; c < 3; c++) {
    parts.push(rect(cell(c), 91, 22, 6, fill(state, mask, 18 + c), 2)); // avant
    parts.push(rect(cell(2 - c), 3, 22, 6, fill(state, mask, 45 + c), 2)); // arrière
    parts.push(rect(91, cell(2 - c), 6, 22, fill(state, mask, 9 + c), 2)); // droite
    parts.push(rect(3, cell(c), 6, 22, fill(state, mask, 36 + c), 2)); // gauche
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${parts.join('')}</svg>`;
}

/** Projection isométrique : x part en bas à droite, z en bas à gauche, y vers le haut. */
const project = ([x, y, z]: number[]) =>
  `${(0.866 * (x - z)).toFixed(3)},${(0.5 * (x + z) - y).toFixed(3)}`;

function isoView(state: CubeState, mask: readonly boolean[]): string {
  const quad = (
    center: number[],
    right: readonly number[],
    down: readonly number[],
    half: number,
  ) =>
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]
      .map(([a, b]) => project(center.map((c, k) => c + half * (a * right[k] + b * down[k]))))
      .join(' ');

  const parts: string[] = [];
  for (const face of [0, 2, 1]) {
    const def = FACE_DEFS[face];
    const body = def.normal.map((n) => n * 1.5);
    parts.push(
      `<polygon points="${quad(body, def.right, def.down, 1.5)}" fill="${BODY_COLOR}" stroke="${BODY_COLOR}" stroke-width="0.16" stroke-linejoin="round"/>`,
    );
  }
  FACELETS.forEach((facelet, p) => {
    if (![0, 1, 2].includes(facelet.face)) return;
    const def = FACE_DEFS[facelet.face];
    const center = facelet.pos.map((c, k) => c + 0.5 * facelet.normal[k]);
    parts.push(
      `<polygon points="${quad(center, def.right, def.down, 0.4)}" fill="${fill(state, mask, p)}" stroke="${fill(state, mask, p)}" stroke-width="0.12" stroke-linejoin="round"/>`,
    );
  });
  return `<svg viewBox="-2.85 -3.15 5.7 6.3" aria-hidden="true">${parts.join('')}</svg>`;
}

export function diagramSvg(
  state: CubeState,
  mask: readonly boolean[],
  kind: 'top' | 'iso',
): string {
  return kind === 'top' ? topView(state, mask) : isoView(state, mask);
}
