export type WeightUnit = "kg" | "lb";

export const KG_PER_LB = 0.45359237;

export function lbToKg(pounds: number): number {
  return pounds * KG_PER_LB;
}

export function kgToLb(kilograms: number): number {
  return kilograms / KG_PER_LB;
}

export function toKg(weight: number, unit: WeightUnit): number {
  return unit === "lb" ? lbToKg(weight) : weight;
}

export function fromKg(weight: number, unit: WeightUnit): number {
  return unit === "lb" ? kgToLb(weight) : weight;
}

/** AAHA 2021, Box 1. Weight is in kilograms; result is kcal/day. */
export function rer(weightKg: number): number {
  if (!Number.isFinite(weightKg) || weightKg <= 0) {
    throw new RangeError("Weight must be a positive, finite number.");
  }
  return 70 * weightKg ** 0.75;
}

export const lifeStages = [
  { id: "neutered", label: "Neutered adult", low: 1.4, high: 1.6 },
  { id: "intact", label: "Intact adult", low: 1.6, high: 1.8 },
  { id: "inactive", label: "Inactive / obese-prone", low: 1.0, high: 1.2 },
  { id: "weight-loss", label: "Weight loss (use ideal weight from your vet)", low: 1.0, high: 1.0 },
  { id: "puppy-young", label: "Growth: under 4 months", low: 3.0, high: 3.0 },
  { id: "puppy-older", label: "Growth: 4 months or older", low: 2.0, high: 2.0 },
  { id: "work-light", label: "Work: light", low: 1.6, high: 2.0 },
  { id: "work-moderate", label: "Work: moderate", low: 2.0, high: 5.0 },
  { id: "work-heavy", label: "Work: heavy", low: 5.0, high: 11.0 },
] as const;

export type LifeStageId = (typeof lifeStages)[number]["id"];

export function dailyCalories(weightKg: number, stageId: LifeStageId) {
  const stage = lifeStages.find((item) => item.id === stageId);
  if (!stage) throw new RangeError("Unknown life stage.");
  const resting = rer(weightKg);
  return { rer: resting, low: resting * stage.low, high: resting * stage.high };
}

/** Wang et al., Cell Systems (2020). Natural logarithm; not breed-specific. */
export function humanAge(dogYears: number): number {
  if (!Number.isFinite(dogYears) || dogYears <= 0) {
    throw new RangeError("Dog age must be a positive, finite number.");
  }
  return 16 * Math.log(dogYears) + 31;
}

export function formatRange(low: number, high: number, digits = 0): string {
  const format = (number: number) =>
    number.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return low === high ? format(low) : `${format(low)}–${format(high)}`;
}
