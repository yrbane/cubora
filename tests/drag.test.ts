import { describe, expect, it } from 'vitest';
import { turnFromDrag } from '../src/core/drag';
import { formatMove } from '../src/core/notation';

const turn = (...args: Parameters<typeof turnFromDrag>) => formatMove(turnFromDrag(...args));

describe('rotation d’une face au glisser', () => {
  it('pousser un autocollant de la face avant vers le haut tourne sa colonne', () => {
    expect(turn([1, 0, 1], [0, 0, 1], 1, 1)).toBe('R');
    expect(turn([1, 0, 1], [0, 0, 1], 1, -1)).toBe("R'");
    expect(turn([-1, 1, 1], [0, 0, 1], 1, 1)).toBe("L'");
    expect(turn([0, 0, 1], [0, 0, 1], 1, 1)).toBe("M'");
  });

  it('pousser un autocollant de la face avant vers la droite tourne sa rangée', () => {
    expect(turn([0, 1, 1], [0, 0, 1], 0, 1)).toBe("U'");
    expect(turn([0, -1, 1], [0, 0, 1], 0, 1)).toBe('D');
    expect(turn([1, 0, 1], [0, 0, 1], 0, -1)).toBe("E'");
  });

  it('fonctionne depuis les faces du haut et de droite', () => {
    expect(turn([1, 1, 0], [0, 1, 0], 2, -1)).toBe('R'); // vers l'arrière
    expect(turn([0, 1, 1], [0, 1, 0], 0, 1)).toBe('F'); // bord avant du dessus, vers la droite
    expect(turn([1, 1, 0], [1, 0, 0], 2, 1)).toBe('U'); // face droite, vers l'avant
    expect(turn([1, 0, -1], [1, 0, 0], 1, 1)).toBe('B'); // face droite, colonne arrière vers le haut
  });

  it('refuse de pousser un autocollant le long de sa propre normale', () => {
    expect(() => turnFromDrag([1, 0, 1], [0, 0, 1], 2, 1)).toThrow();
  });
});
