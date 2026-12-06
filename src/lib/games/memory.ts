/**
 * Memory match: decks, random sources, and local best results.
 * Pure functions; the deck is shuffled only on explicit client actions.
 */

export type MemoryDifficulty = "easy" | "medium";

export const memoryDifficulties: readonly {
  id: MemoryDifficulty;
  label: string;
  pairs: number;
  columns: number;
  grid: string;
}[] = [
  { id: "easy", label: "Easy", pairs: 6, columns: 4, grid: "4 columns × 3 rows, 6 pairs" },
  { id: "medium", label: "Medium", pairs: 8, columns: 4, grid: "4 columns × 4 rows, 8 pairs" },
];

export type MemoryFace = { id: string; name: string };

export type MemoryDealtCard = { key: string; face: MemoryFace };

export type MemoryBest = { moves: number; seconds: number };

export type MemoryState = { best: Partial<Record<MemoryDifficulty, MemoryBest>> };

export function initialMemoryState(): MemoryState {
  return { best: {} };
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

/** Strict parse of saved memory data; null means unreadable. */
export function parseMemoryState(value: unknown): MemoryState | null {
  if (typeof value !== "object" || value === null) return null;
  const candidate = value as Record<string, unknown>;
  const best = candidate.best;
  if (typeof best !== "object" || best === null) return null;
  const parsed: MemoryState = { best: {} };
  for (const difficulty of ["easy", "medium"] as const) {
    const entry = (best as Record<string, unknown>)[difficulty];
    if (entry === undefined) continue;
    if (typeof entry !== "object" || entry === null) return null;
    const record = entry as Record<string, unknown>;
    if (!isPositiveInteger(record.moves) || !isPositiveInteger(record.seconds)) return null;
    parsed.best[difficulty] = { moves: record.moves, seconds: record.seconds };
  }
  return parsed;
}

/** Fewer moves wins; equal moves are settled by the faster time. */
export function isBetterMemoryResult(best: MemoryBest | undefined, moves: number, seconds: number): boolean {
  if (!best) return true;
  return moves < best.moves || (moves === best.moves && seconds < best.seconds);
}

export function recordMemoryResult(state: MemoryState, difficulty: MemoryDifficulty, moves: number, seconds: number): MemoryState {
  if (!isBetterMemoryResult(state.best[difficulty], moves, seconds)) return state;
  return { best: { ...state.best, [difficulty]: { moves, seconds } } };
}

/** Fisher–Yates shuffle of the doubled deck, driven by the given random function. */
export function dealMemoryDeck(faces: readonly MemoryFace[], random: () => number): MemoryDealtCard[] {
  const deck: MemoryDealtCard[] = faces.flatMap((face) => [
    { key: `${face.id}-a`, face },
    { key: `${face.id}-b`, face },
  ]);
  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [deck[index], deck[swap]] = [deck[swap], deck[index]];
  }
  return deck;
}

/**
 * Client-only random source: crypto.getRandomValues when available, Math.random
 * otherwise. Never called during render, so no hydration mismatch.
 */
export function clientRandom(): () => number {
  const source = typeof globalThis === "undefined" ? undefined : globalThis.crypto;
  if (source && typeof source.getRandomValues === "function") {
    const buffer = new Uint32Array(1);
    return () => {
      source.getRandomValues(buffer);
      return buffer[0] / 4294967296;
    };
  }
  return Math.random;
}
