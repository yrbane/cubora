/**
 * Notation des algorithmes (notation Singmaster étendue).
 *
 *   R U F …   quart de tour horaire d'une face        R'   sens inverse      R2   demi-tour
 *   r, Rw     mouvement large (deux couches)          M E S   tranches centrales
 *   x y z     rotation du cube entier                 ( … )   simple regroupement visuel
 */
import { MOVE_FAMILIES, type FamilyName, type Move } from './moves';

const TOKEN = /^([URFDLBMESxyzurfdlb])(w?)(2'|2|')?$/;

/** Transforme un texte en liste de mouvements. Lève une erreur sur un jeton inconnu. */
export function parseAlg(text: string): Move[] {
  const moves: Move[] = [];
  let group: number | undefined;
  let groupCount = 0;
  const tokens = text
    .replace(/[’′`]/g, "'")
    .replace(/([()])/g, ' $1 ')
    .split(/\s+/)
    .filter(Boolean);

  for (const token of tokens) {
    if (token === '(') {
      group = groupCount++;
      continue;
    }
    if (token === ')') {
      group = undefined;
      continue;
    }
    const m = TOKEN.exec(token);
    if (!m) throw new Error(`Mouvement inconnu : « ${token} »`);
    let family = m[1];
    if (m[2]) {
      // « Rw » est l'autre écriture du mouvement large « r ».
      if (!'URFDLB'.includes(family)) throw new Error(`Mouvement inconnu : « ${token} »`);
      family = family.toLowerCase();
    }
    if (!(family in MOVE_FAMILIES)) throw new Error(`Mouvement inconnu : « ${token} »`);
    const amount = m[3] === "'" ? 3 : m[3] ? 2 : 1;
    const move: Move = { family: family as FamilyName, amount };
    if (group !== undefined) move.group = group;
    moves.push(move);
  }
  return moves;
}

export function formatMove(move: Move): string {
  return move.family + (move.amount === 2 ? '2' : move.amount === 3 ? "'" : '');
}

export function formatAlg(moves: readonly Move[]): string {
  return moves.map(formatMove).join(' ');
}

export function invertMove(move: Move): Move {
  return { family: move.family, amount: (4 - move.amount) as 1 | 2 | 3 };
}

/** Algorithme inverse : il défait exactement ce que fait `moves`. */
export function invertAlg(moves: readonly Move[]): Move[] {
  return moves.map(invertMove).reverse();
}

/** Fusionne les mouvements consécutifs d'une même famille (U U → U2, R R' → rien). */
export function simplifyAlg(moves: readonly Move[]): Move[] {
  const out: Move[] = [];
  for (const move of moves) {
    const last = out[out.length - 1];
    if (last && last.family === move.family) {
      out.pop();
      const amount = (last.amount + move.amount) % 4;
      if (amount) out.push({ family: move.family, amount: amount as 1 | 2 | 3 });
    } else {
      out.push({ family: move.family, amount: move.amount });
    }
  }
  return out;
}
