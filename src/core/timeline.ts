/**
 * Ligne de temps d'une formule : un état de départ, une suite de mouvements et un curseur.
 * Elle sait donner l'état du cube à n'importe quel instant, ce qui permet au lecteur
 * d'avancer, de reculer ou de sauter sans jamais accumuler d'erreur.
 */
import { applyMove, type CubeState } from './cube';
import type { Move } from './moves';

export class Timeline {
  /** Nombre de mouvements déjà joués (0 = au départ). */
  index = 0;
  private moveList: Move[];
  private states: CubeState[];

  constructor(start: CubeState, moves: readonly Move[] = []) {
    this.moveList = [...moves];
    this.states = [start];
  }

  get moves(): readonly Move[] {
    return this.moveList;
  }

  get length(): number {
    return this.moveList.length;
  }

  get atStart(): boolean {
    return this.index === 0;
  }

  get atEnd(): boolean {
    return this.index >= this.moveList.length;
  }

  /** État du cube après les `i` premiers mouvements. */
  stateAt(i: number): CubeState {
    for (let k = this.states.length; k <= i; k++) {
      this.states.push(applyMove(this.states[k - 1], this.moveList[k - 1]));
    }
    return this.states[i];
  }

  get state(): CubeState {
    return this.stateAt(this.index);
  }

  /** Place le curseur, borné à la durée de la formule. */
  seek(i: number): void {
    this.index = Math.max(0, Math.min(this.moveList.length, Math.round(i)));
  }

  /** Ajoute un mouvement à la position du curseur ; ce qui suivait est abandonné. */
  push(move: Move): void {
    this.stateAt(this.index); // garantit que les états conservés sont calculés
    this.moveList.length = this.index;
    this.states.length = this.index + 1;
    this.moveList.push(move);
  }
}
