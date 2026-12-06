/**
 * Deterministic daily-set helpers for the games room.
 * Self-contained on purpose (no imports) so the picker can be verified
 * directly with Node: the same local date always yields the same set.
 */

/** 32-bit FNV-1a hash of a string, as an unsigned integer. */
export function hashString(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Small deterministic PRNG (mulberry32) for seeded shuffles. */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher–Yates shuffle driven by the given random function. */
export function seededShuffle<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

/** Local calendar date of a Date, formatted YYYY-MM-DD (never UTC). */
export function toDateKey(date: Date): string {
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

const dateKeyPattern = /^\d{4}-\d{2}-\d{2}$/;

/** Shift a YYYY-MM-DD key by whole days, staying in the same calendar system. */
export function shiftDateKey(dateKey: string, days: number): string {
  if (!dateKeyPattern.test(dateKey)) return dateKey;
  const [year, month, day] = dateKey.split("-").map(Number);
  const shifted = new Date(Date.UTC(year, month - 1, day) + days * 86400000);
  return `${shifted.getUTCFullYear()}-${`${shifted.getUTCMonth() + 1}`.padStart(2, "0")}-${`${shifted.getUTCDate()}`.padStart(2, "0")}`;
}

/**
 * Day's set: `count` items chosen from the bank with a seeded shuffle, where
 * the seed hashes the local date string. Same date → same set, with no repeats
 * within a day (the shuffle moves each item at most once). Invalid date keys
 * deterministically fall back to the first items.
 */
export function pickDailySet<T>(items: readonly T[], dateKey: string, count: number): T[] {
  const take = Math.max(0, Math.min(count, items.length));
  if (take === 0 || !dateKeyPattern.test(dateKey)) return items.slice(0, take);
  const random = mulberry32(hashString(`gc:trivia:${dateKey}`));
  return seededShuffle(items, random).slice(0, take);
}
