import { describe, expect, it } from 'vitest';
import { applyAlg, colorAt, isSolved, solvedState } from '../src/core/cube';
import { maskFor } from '../src/core/masks';
import { parseAlg } from '../src/core/notation';
import { countSolved, D_EDGES, EDGES, U_EDGES } from '../src/core/pieces';
import { setupFor } from '../src/core/setup';
import { STAGE_IDS } from '../src/core/solver';
import { Timeline } from '../src/core/timeline';
import { ALGORITHMS, groupsOf, SET_IDS } from '../src/data/algorithms';
import { CHAPTER_IDS, CHAPTERS, chapterOfStage, findChapter } from '../src/data/lessons';
import { detectLocale, format, LOCALE_CODES, LOCALES } from '../src/i18n';

/** Forme d'un dictionnaire : chemins des clés, longueurs de listes et paramètres {…}. */
function shape(value: unknown, path = ''): string[] {
  if (typeof value === 'string') {
    const params = [...value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    return [`${path}(${params.join(',')})`];
  }
  if (Array.isArray(value)) return value.flatMap((v, i) => shape(v, `${path}[${i}]`));
  return Object.entries(value as object).flatMap(([k, v]) => shape(v, `${path}.${k}`));
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return Object.values(value as object).flatMap(strings);
}

describe('langues', () => {
  it.each(LOCALE_CODES)('%s a exactement la même structure que le français', (code) => {
    expect(shape(LOCALES[code])).toEqual(shape(LOCALES.fr));
  });

  it.each(LOCALE_CODES)('%s ne contient aucun texte vide', (code) => {
    for (const text of strings(LOCALES[code])) expect(text.trim()).not.toBe('');
  });

  it.each(LOCALE_CODES.filter((c) => c !== 'fr'))('%s est réellement traduit', (code) => {
    const reference = strings(LOCALES.fr);
    const same = strings(LOCALES[code]).filter((text, i) => text === reference[i]);
    expect(same.length).toBeLessThan(reference.length * 0.1);
  });

  it('traduit chaque groupe, chaque jeu et chaque nom de cas', () => {
    for (const code of LOCALE_CODES) {
      const d = LOCALES[code];
      for (const set of SET_IDS) {
        expect(d.library.sets[set].title).toBeTruthy();
        for (const group of groupsOf(set)) expect(d.groups).toHaveProperty(group);
      }
      for (const c of ALGORITHMS.filter((x) => !x.label)) expect(d.cases).toHaveProperty([c.id]);
      expect(d.colors).toHaveLength(6);
    }
  });

  it('choisit la langue enregistrée, puis celle du navigateur, puis l’anglais', () => {
    expect(detectLocale(['de-AT', 'fr'], 'es')).toBe('es');
    expect(detectLocale(['pt-BR', 'fr-CA', 'en'])).toBe('fr');
    expect(detectLocale(['ja'], 'xx')).toBe('en');
    expect(detectLocale([])).toBe('en');
  });

  it('remplace les paramètres d’un texte', () => {
    expect(format('{i} / {n}', { i: 2, n: 9 })).toBe('2 / 9');
    expect(format('rien {x}', {})).toBe('rien {x}');
  });
});

describe('cours', () => {
  it('a un texte pour chaque chapitre et chaque démonstration, dans chaque langue', () => {
    expect(CHAPTERS.map((c) => c.id)).toEqual([...CHAPTER_IDS]);
    for (const code of LOCALE_CODES) {
      for (const chapter of CHAPTERS) {
        const text = LOCALES[code].chapters[chapter.id];
        expect(Object.keys(text.demos).sort()).toEqual(chapter.demos.map((d) => d.id).sort());
      }
    }
  });

  it('relie chaque étape du solveur à un chapitre', () => {
    for (const stage of STAGE_IDS) expect(findChapter(chapterOfStage(stage))).toBeDefined();
  });

  const start = (chapter: string, demo: string) => {
    const d = findChapter(chapter)!.demos.find((x) => x.id === demo)!;
    return applyAlg(solvedState(), setupFor(parseAlg(d.alg)));
  };

  it('chaque démonstration animée part d’un cube non résolu et le résout', () => {
    for (const chapter of CHAPTERS) {
      for (const d of chapter.demos.filter((x) => x.alg)) {
        const moves = parseAlg(d.alg);
        const state = applyAlg(solvedState(), setupFor(moves));
        expect(isSolved(state)).toBe(false);
        expect(isSolved(applyAlg(state, moves))).toBe(true);
      }
    }
  });

  it('les démonstrations de la croix ne dérangent qu’une arête', () => {
    for (const id of ['crossTop', 'crossMiddle', 'crossFlip']) {
      expect(countSolved(start('cross', id), D_EDGES)).toBe(3);
    }
  });

  it('les démonstrations de la croix jaune montrent bien la ligne, le L et le point', () => {
    const yellowUp = (chapter: string) =>
      (['UF', 'UR', 'UB', 'UL'] as const).filter(
        (name) => colorAt(start('yellowCross', chapter), EDGES[name][0]) === 0,
      );
    expect(yellowUp('line')).toEqual(['UR', 'UL']);
    expect(yellowUp('angle')).toEqual(['UB', 'UL']);
    expect(yellowUp('dot')).toEqual([]);
  });

  it('l’échange d’arêtes laisse en place celles de droite et de l’arrière', () => {
    const s = start('yellowEdges', 'swap');
    expect(countSolved(s, [EDGES.UR, EDGES.UB])).toBe(2);
    expect(countSolved(s, U_EDGES)).toBe(2);
  });
});

describe('masques', () => {
  it('montrent le bon nombre d’autocollants', () => {
    const visible = (id: Parameters<typeof maskFor>[0]) => maskFor(id).filter(Boolean).length;
    expect(visible('full')).toBe(54);
    expect(visible('centers')).toBe(6);
    expect(visible('edges')).toBe(24);
    expect(visible('corners')).toBe(24);
    expect(visible('cross')).toBe(6 + 8);
    expect(visible('firstLayer')).toBe(6 + 8 + 12);
    expect(visible('f2l')).toBe(6 + 8 + 12 + 8);
    expect(visible('yellowCross')).toBe(34 + 4);
    expect(visible('yellowEdges')).toBe(34 + 8);
    expect(visible('oll')).toBe(34 + 8);
  });
});

describe('ligne de temps', () => {
  const moves = parseAlg("R U R' U'");

  it('donne l’état du cube à chaque instant', () => {
    const t = new Timeline(solvedState(), moves);
    expect(t.atStart).toBe(true);
    expect(isSolved(t.state)).toBe(true);
    t.seek(4);
    expect(t.atEnd).toBe(true);
    expect(t.state).toEqual(applyAlg(solvedState(), moves));
    expect(t.stateAt(1)).toEqual(applyAlg(solvedState(), parseAlg('R')));
  });

  it('borne le curseur', () => {
    const t = new Timeline(solvedState(), moves);
    t.seek(99);
    expect(t.index).toBe(4);
    t.seek(-3);
    expect(t.index).toBe(0);
  });

  it('ajouter un mouvement abandonne la suite', () => {
    const t = new Timeline(solvedState(), moves);
    t.seek(1);
    t.push(parseAlg('F')[0]);
    expect(t.length).toBe(2);
    t.seek(2);
    expect(t.state).toEqual(applyAlg(solvedState(), parseAlg('R F')));
  });
});
