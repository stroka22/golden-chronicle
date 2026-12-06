/**
 * Daily trivia: saved scores, streak bookkeeping, and result records.
 * Pure functions (module state lives in lib/games/stores.ts).
 */
import { shiftDateKey } from "./daily";

export const DAILY_TRIVIA_COUNT = 5;

export type TriviaResult = { date: string; score: number; total: number };

export type TriviaState = {
  history: TriviaResult[];
  best: number;
  streak: { current: number; longest: number; lastDate: string | null };
};

export function initialTriviaState(): TriviaState {
  return { history: [], best: 0, streak: { current: 0, longest: 0, lastDate: null } };
}

const dateKeyPattern = /^\d{4}-\d{2}-\d{2}$/;

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

/** Strict parse of saved trivia data; null means unreadable, so the store shows its empty state hint. */
export function parseTriviaState(value: unknown): TriviaState | null {
  if (typeof value !== "object" || value === null) return null;
  const candidate = value as Record<string, unknown>;
  if (!Array.isArray(candidate.history) || !isNonNegativeInteger(candidate.best)) return null;
  const streak = candidate.streak;
  if (typeof streak !== "object" || streak === null) return null;
  const streakRecord = streak as Record<string, unknown>;
  if (!isNonNegativeInteger(streakRecord.current) || !isNonNegativeInteger(streakRecord.longest)) return null;
  if (streakRecord.lastDate !== null && (!dateKeyPattern.test(String(streakRecord.lastDate)) || typeof streakRecord.lastDate !== "string")) return null;
  const history: TriviaResult[] = [];
  for (const entry of candidate.history) {
    if (typeof entry !== "object" || entry === null) return null;
    const record = entry as Record<string, unknown>;
    if (typeof record.date !== "string" || !dateKeyPattern.test(record.date)) return null;
    if (!isNonNegativeInteger(record.score) || !isNonNegativeInteger(record.total) || record.total === 0 || record.score > record.total) return null;
    history.push({ date: record.date, score: record.score, total: record.total });
  }
  return { history, best: candidate.best, streak: { current: streakRecord.current, longest: streakRecord.longest, lastDate: (streakRecord.lastDate as string | null) ?? null } };
}

/** Record one finished day: first write for the date wins; the streak continues across consecutive dates only. */
export function recordTriviaResult(state: TriviaState, dateKey: string, score: number, total: number): TriviaState {
  if (state.history.some((record) => record.date === dateKey)) return state;
  const yesterday = shiftDateKey(dateKey, -1);
  const current = state.streak.lastDate === yesterday ? state.streak.current + 1 : 1;
  return {
    history: [...state.history, { date: dateKey, score, total }].slice(-365),
    best: Math.max(state.best, score),
    streak: { current, longest: Math.max(state.streak.longest, current), lastDate: dateKey },
  };
}

/** Text a player can copy after finishing the day's set. */
export function shareTriviaText(input: { dateKey: string; score: number; total: number; streak: number; best: number }): string {
  return `Golden Chronicle daily trivia (${input.dateKey}): ${input.score}/${input.total} correct. Streak: ${input.streak} ${input.streak === 1 ? "day" : "days"}. Best day: ${input.best}/${input.total}.`;
}
