/** Progression dans le cours, conservée dans le navigateur (localStorage). */
import { CHAPTER_IDS, type ChapterId } from '../data/lessons';

const STORAGE_KEY = 'cubora.progress';

function read(): Set<ChapterId> {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(stored)) return new Set();
    return new Set(CHAPTER_IDS.filter((id) => stored.includes(id)));
  } catch {
    return new Set();
  }
}

let done = read();

export const isDone = (id: ChapterId) => done.has(id);
export const doneCount = () => done.size;

export function markDone(id: ChapterId): void {
  done = new Set(done).add(id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
  } catch {
    // Stockage indisponible : la progression vaut pour la session.
  }
}
