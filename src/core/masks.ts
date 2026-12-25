/**
 * Masques d'affichage : quels autocollants montrer en couleur, les autres étant grisés.
 * Ils servent à concentrer le regard sur les pièces utiles à une étape.
 * Un masque porte sur l'identité des autocollants (leur place sur le cube résolu,
 * face jaune en haut et blanche en bas), il suit donc les pièces quand elles bougent.
 */
import { FACELETS } from './geometry';

export const MASK_IDS = [
  'full',
  'centers',
  'edges',
  'corners',
  'cross',
  'firstLayer',
  'f2l',
  'yellowCross',
  'yellowEdges',
  'oll',
] as const;
export type MaskId = (typeof MASK_IDS)[number];

type Rule = (f: { y: number; kind: 'center' | 'edge' | 'corner'; onTop: boolean }) => boolean;

const RULES: Record<MaskId, Rule> = {
  full: () => true,
  centers: (f) => f.kind === 'center',
  edges: (f) => f.kind === 'edge',
  corners: (f) => f.kind === 'corner',
  cross: (f) => f.kind === 'center' || (f.kind === 'edge' && f.y === -1),
  firstLayer: (f) => f.kind === 'center' || f.y === -1,
  f2l: (f) => f.kind === 'center' || f.y < 1,
  yellowCross: (f) => f.kind === 'center' || f.y < 1 || (f.kind === 'edge' && f.onTop),
  yellowEdges: (f) => f.kind === 'center' || f.y < 1 || f.kind === 'edge',
  oll: (f) => f.kind === 'center' || f.y < 1 || f.onTop,
};

const KINDS = ['center', 'edge', 'corner'] as const;

/** Pour chaque identifiant d'autocollant (0..53) : faut-il l'afficher en couleur ? */
export function maskFor(id: MaskId): boolean[] {
  return FACELETS.map((f) =>
    RULES[id]({
      y: f.pos[1],
      kind: KINDS[f.pos.filter((c) => c !== 0).length - 1],
      onTop: f.face === 0,
    }),
  );
}
