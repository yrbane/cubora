import { describe, expect, it } from 'vitest';
import {
  applyAlg,
  colorAt,
  isSolved,
  solvedState,
  stateFromAlg,
  toFaceletString,
} from '../src/core/cube';
import { FACELETS, faceletIndex } from '../src/core/geometry';
import { formatAlg, invertAlg, parseAlg, simplifyAlg } from '../src/core/notation';
import { randomScramble } from '../src/core/scramble';

const after = (alg: string) => stateFromAlg(alg);
const same = (a: string, b: string) =>
  expect(toFaceletString(after(a))).toBe(toFaceletString(after(b)));

describe('géométrie', () => {
  it('décrit 54 facettes uniques, retrouvables par position et normale', () => {
    expect(FACELETS).toHaveLength(54);
    FACELETS.forEach((f, i) => expect(faceletIndex(f.pos, f.normal)).toBe(i));
  });
});

describe('mouvements', () => {
  it('le cube neuf est résolu', () => {
    expect(isSolved(solvedState())).toBe(true);
    expect(toFaceletString(solvedState())).toBe(
      'UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB',
    );
  });

  it('R déplace les facettes comme sur un vrai cube', () => {
    expect(toFaceletString(after('R'))).toBe(
      'UUFUUFUUFRRRRRRRRRFFDFFDFFDDDBDDBDDBLLLLLLLLLUBBUBBUBB',
    );
  });

  it('U fait passer la face droite vers l’avant', () => {
    const s = after('U');
    expect(toFaceletString(s).slice(18, 21)).toBe('RRR');
    expect(toFaceletString(s).slice(9, 12)).toBe('BBB');
  });

  it.each([
    'U',
    'D',
    'L',
    'R',
    'F',
    'B',
    'M',
    'E',
    'S',
    'x',
    'y',
    'z',
    'r',
    'l',
    'u',
    'd',
    'f',
    'b',
  ])('%s répété quatre fois revient au départ, et %s suivi de son inverse aussi', (m) => {
    expect(isSolved(after(`${m} ${m} ${m} ${m}`))).toBe(true);
    expect(isSolved(after(`${m} ${m}'`))).toBe(true);
    expect(isSolved(after(`${m}2 ${m}2`))).toBe(true);
    expect(isSolved(after(m))).toBe(m === 'x' || m === 'y' || m === 'z');
  });

  it('respecte les identités connues', () => {
    expect(isSolved(after("R U R' U' R U R' U' R U R' U' R U R' U' R U R' U' R U R' U'"))).toBe(
      true,
    );
    const tPerm = "R U R' U' R' F R2 U' R' U' R U R' F'";
    expect(isSolved(after(tPerm))).toBe(false);
    expect(isSolved(after(`${tPerm} ${tPerm}`))).toBe(true);
    const sune = "R U R' U R U2 R'";
    expect(isSolved(after(`${sune} ${sune} ${sune} ${sune} ${sune} ${sune}`))).toBe(true);
  });

  it('définit tranches, mouvements larges et rotations de façon cohérente', () => {
    same('r', "R M'");
    same('l', 'L M');
    same('u', "U E'");
    same('d', 'D E');
    same('f', 'F S');
    same('b', "B S'");
    same('x', "R M' L'");
    same('y', "U E' D'");
    same('z', "F S B'");
  });

  it('y amène la couleur de droite devant', () => {
    const s = after('y');
    expect(colorAt(s, 22)).toBe(1); // centre F ← couleur R
    expect(isSolved(s)).toBe(true);
  });

  it('M2 E2 S2 dessine un damier à deux couleurs par face', () => {
    const s = toFaceletString(after('M2 E2 S2'));
    for (let f = 0; f < 6; f++) {
      expect(new Set(s.slice(f * 9, f * 9 + 9)).size).toBe(2);
    }
  });

  it('applyAlg ne modifie pas l’état reçu', () => {
    const s = solvedState();
    applyAlg(s, parseAlg('R U F'));
    expect(isSolved(s)).toBe(true);
  });
});

describe('notation', () => {
  it('analyse faces, suffixes, mouvements larges et parenthèses', () => {
    const moves = parseAlg("R U2 R' (r' F) Rw2 x y' M2'");
    expect(formatAlg(moves)).toBe("R U2 R' r' F r2 x y' M2");
    expect(moves[3].group).toBe(0);
    expect(moves[4].group).toBe(0);
    expect(moves[0].group).toBeUndefined();
  });

  it('accepte les apostrophes typographiques et les espaces multiples', () => {
    expect(formatAlg(parseAlg('R’  U′\nF'))).toBe("R' U' F");
    expect(parseAlg('')).toEqual([]);
  });

  it('refuse un jeton inconnu', () => {
    expect(() => parseAlg('R Q U')).toThrow(/Q/);
    expect(() => parseAlg('R3')).toThrow();
  });

  it('inverse un algorithme', () => {
    expect(formatAlg(invertAlg(parseAlg("R U2 F'")))).toBe("F U2 R'");
    const alg = "F R U R' U' F' r U2 x M";
    expect(isSolved(applyAlg(after(alg), invertAlg(parseAlg(alg))))).toBe(true);
  });

  it('fusionne les mouvements consécutifs d’une même famille', () => {
    expect(formatAlg(simplifyAlg(parseAlg("U U R R' F F2 U' U' U'")))).toBe("U2 F' U");
    expect(formatAlg(simplifyAlg(parseAlg("R U U' R'")))).toBe('');
  });
});

describe('mélange', () => {
  it('produit la longueur demandée sans répéter une face ni enchaîner trois fois le même axe', () => {
    let seed = 42;
    const rng = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
    for (let n = 0; n < 50; n++) {
      const moves = randomScramble(25, rng);
      expect(moves).toHaveLength(25);
      const axis = (f: string) => 'UDLRFB'.indexOf(f) >> 1;
      for (let i = 1; i < moves.length; i++) {
        expect(moves[i].family).not.toBe(moves[i - 1].family);
        if (i > 1) {
          const [a, b, c] = [moves[i - 2], moves[i - 1], moves[i]].map((m) => axis(m.family));
          expect(a === b && b === c).toBe(false);
        }
      }
    }
  });
});
