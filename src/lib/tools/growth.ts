import { isIsoDate } from "./dates";
import { isRecord } from "./validation";
import { lbToKg, type WeightUnit } from "./calculations";

export type WeightLog = { id: string; date: string; weightKg: number; note: string };
export type GrowthData = {
  name: string;
  birthDate: string;
  sex: "male" | "female" | "";
  unit: WeightUnit;
  entries: WeightLog[];
};

export const initialGrowthData: GrowthData = { name: "", birthDate: "", sex: "", unit: "lb", entries: [] };

export function parseGrowthData(value: unknown): GrowthData | null {
  if (!isRecord(value) || typeof value.name !== "string" || value.name.length > 80 ||
      typeof value.birthDate !== "string" || (value.birthDate !== "" && !isIsoDate(value.birthDate)) ||
      !["", "male", "female"].includes(String(value.sex)) || !["lb", "kg"].includes(String(value.unit)) ||
      !Array.isArray(value.entries) || value.entries.length > 1000) return null;
  const entries: WeightLog[] = [];
  for (const entry of value.entries) {
    if (!isRecord(entry) || typeof entry.id !== "string" || entry.id.length === 0 || entry.id.length > 100 ||
        !isIsoDate(entry.date) || (value.birthDate && entry.date < value.birthDate) ||
        typeof entry.weightKg !== "number" || !Number.isFinite(entry.weightKg) || entry.weightKg <= 0 || entry.weightKg > 120 ||
        typeof entry.note !== "string" || entry.note.length > 280) return null;
    entries.push({ id: entry.id, date: entry.date, weightKg: entry.weightKg, note: entry.note });
  }
  if (new Set(entries.map((entry) => entry.id)).size !== entries.length ||
      new Set(entries.map((entry) => entry.date)).size !== entries.length) return null;
  return {
    name: value.name, birthDate: value.birthDate, sex: value.sex as GrowthData["sex"],
    unit: value.unit as WeightUnit, entries,
  };
}

/** AKC breed-page adult reference only, never a puppy growth curve. */
export function adultWeightBand(sex: GrowthData["sex"]): [number, number] | null {
  if (sex === "male") return [lbToKg(65), lbToKg(75)];
  if (sex === "female") return [lbToKg(55), lbToKg(65)];
  return null;
}
