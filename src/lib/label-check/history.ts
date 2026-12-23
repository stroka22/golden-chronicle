import type { AnalysisResult, LifeStage, SensitivityId, Verdict } from "./types";

export const HISTORY_KEY = "gc-label-check-history";
export const HISTORY_LIMIT = 12;

export type HistoryEntry = {
  id: string;
  savedAt: string;
  productName: string;
  brand: string;
  verdict: Verdict;
  verdictLabel: string;
  score: number;
  ingredientsText: string;
  lifeStage: LifeStage;
  sensitivities: SensitivityId[];
};

export function readHistory(storage: Pick<Storage, "getItem"> | null): HistoryEntry[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isHistoryEntry).slice(0, HISTORY_LIMIT);
  } catch {
    return [];
  }
}

export function writeHistory(storage: Pick<Storage, "setItem"> | null, entries: HistoryEntry[]) {
  if (!storage) return;
  storage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(0, HISTORY_LIMIT)));
}

export function rememberScan(
  storage: Pick<Storage, "getItem" | "setItem"> | null,
  result: AnalysisResult,
  extras: { ingredientsText: string; lifeStage: LifeStage; sensitivities: SensitivityId[] },
): HistoryEntry[] {
  const next: HistoryEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    savedAt: new Date().toISOString(),
    productName: result.productName,
    brand: result.brand,
    verdict: result.verdict,
    verdictLabel: result.verdictLabel,
    score: result.score,
    ingredientsText: extras.ingredientsText,
    lifeStage: extras.lifeStage,
    sensitivities: extras.sensitivities,
  };
  const entries = [next, ...readHistory(storage).filter((item) => item.ingredientsText !== extras.ingredientsText)].slice(
    0,
    HISTORY_LIMIT,
  );
  writeHistory(storage, entries);
  return entries;
}

function isHistoryEntry(value: unknown): value is HistoryEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as HistoryEntry;
  return typeof entry.id === "string" && typeof entry.productName === "string" && typeof entry.ingredientsText === "string";
}
