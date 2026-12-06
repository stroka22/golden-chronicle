/**
 * Fetch mini-game: saved best catch count.
 * Pure functions; storage lives in lib/games/stores.ts.
 */

export type FetchState = { best: number };

export function initialFetchState(): FetchState {
  return { best: 0 };
}

/** Strict parse of saved fetch data; null means unreadable. */
export function parseFetchState(value: unknown): FetchState | null {
  if (typeof value !== "object" || value === null) return null;
  const best = (value as Record<string, unknown>).best;
  if (typeof best !== "number" || !Number.isInteger(best) || best < 0) return null;
  return { best };
}

export function recordFetchResult(state: FetchState, score: number): FetchState {
  return score > state.best ? { best: score } : state;
}
