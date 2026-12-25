/**
 * Structure du cours : l'ordre des chapitres et les démonstrations jouables sur le cube.
 * Les textes (titres, explications) sont dans les fichiers de langue, sous `chapters.<id>`.
 */
import type { MaskId } from '../core/masks';
import { TAUGHT, type StageId } from '../core/solver';

export const CHAPTER_IDS = [
  'pieces',
  'notation',
  'cross',
  'corners',
  'middle',
  'yellowCross',
  'yellowEdges',
  'cornersPlace',
  'cornersOrient',
  'practice',
] as const;
export type ChapterId = (typeof CHAPTER_IDS)[number];

export interface Demo {
  /** Clé de traduction : `chapters.<chapitre>.demos.<id>`. */
  id: string;
  /** Formule animée ; vide pour une simple mise en évidence de pièces. */
  alg: string;
  /** Pièces affichées en couleur pendant la démonstration. */
  mask: MaskId;
}

export interface Chapter {
  id: ChapterId;
  /** Étage du cube concerné : donne sa couleur au repère du chapitre. */
  layer: 'intro' | 'white' | 'middle' | 'yellow' | 'practice';
  demos: Demo[];
  /** Outil interactif propre au chapitre. */
  widget?: 'notation' | 'practice';
}

const demo = (id: string, alg: string, mask: MaskId): Demo => ({ id, alg, mask });
const A = `(${TAUGHT.yellowCross})`;
const TWIST = "(R' D' R D) (R' D' R D)";

export const CHAPTERS: readonly Chapter[] = [
  {
    id: 'pieces',
    layer: 'intro',
    demos: [
      demo('centers', '', 'centers'),
      demo('edges', '', 'edges'),
      demo('corners', '', 'corners'),
      demo('full', '', 'full'),
    ],
  },
  { id: 'notation', layer: 'intro', demos: [], widget: 'notation' },
  {
    id: 'cross',
    layer: 'white',
    demos: [
      demo('crossTop', "U' F2", 'cross'),
      demo('crossMiddle', 'F', 'cross'),
      demo('crossFlip', "U' R' F R", 'cross'),
    ],
  },
  {
    id: 'corners',
    layer: 'white',
    demos: [
      demo('cornerRight', TAUGHT.cornerRight, 'firstLayer'),
      demo('cornerFront', TAUGHT.cornerFront, 'firstLayer'),
      demo('cornerUp', TAUGHT.cornerUp, 'firstLayer'),
    ],
  },
  {
    id: 'middle',
    layer: 'middle',
    demos: [demo('edgeRight', TAUGHT.edgeRight, 'f2l'), demo('edgeLeft', TAUGHT.edgeLeft, 'f2l')],
  },
  {
    id: 'yellowCross',
    layer: 'yellow',
    demos: [
      demo('line', A, 'yellowCross'),
      demo('angle', `${A} ${A}`, 'yellowCross'),
      demo('dot', `${A} U2 ${A} ${A}`, 'yellowCross'),
    ],
  },
  {
    id: 'yellowEdges',
    layer: 'yellow',
    demos: [demo('swap', `${TAUGHT.yellowEdges} U`, 'yellowEdges')],
  },
  { id: 'cornersPlace', layer: 'yellow', demos: [demo('cycle', TAUGHT.cornersPlace, 'full')] },
  {
    id: 'cornersOrient',
    layer: 'yellow',
    demos: [demo('twist', `${TWIST} U ${TWIST} ${TWIST} U'`, 'full')],
  },
  { id: 'practice', layer: 'practice', demos: [], widget: 'practice' },
];

/** Chaque étape du solveur correspond au chapitre du même nom. */
export const chapterOfStage = (stage: StageId): ChapterId => stage;

export const findChapter = (id: string) => CHAPTERS.find((c) => c.id === id);
