/** Food-label arithmetic only. No assumed calorie density or cup weight. */
export function foodPortions(
  kcal: { low: number; high: number },
  kcalPerUnit: number,
  unit: "cup" | "kg",
  meals: 2 | 3,
  gramsPerCup?: number,
) {
  if (!Number.isFinite(kcalPerUnit) || kcalPerUnit <= 0 ||
      !Number.isFinite(kcal.low) || !Number.isFinite(kcal.high) ||
      kcal.low < 0 || kcal.high < kcal.low ||
      (unit !== "cup" && unit !== "kg") ||
      (meals !== 2 && meals !== 3) ||
      (gramsPerCup !== undefined && (!Number.isFinite(gramsPerCup) || gramsPerCup <= 0))) {
    throw new RangeError("Enter positive food-label values and a valid calorie range.");
  }
  const divide = (divisor: number) => ({ low: kcal.low / divisor, high: kcal.high / divisor });
  const grams = unit === "kg" ? divide(kcalPerUnit / 1000) : null;
  const cups = unit === "cup" ? divide(kcalPerUnit) :
    grams && gramsPerCup ? { low: grams.low / gramsPerCup, high: grams.high / gramsPerCup } : null;
  if ([grams, cups].some((range) => range && (!Number.isFinite(range.low) || !Number.isFinite(range.high)))) {
    throw new RangeError("Food-label values produce an out-of-range portion.");
  }
  const perMeal = (range: { low: number; high: number } | null) =>
    range ? { low: range.low / meals, high: range.high / meals } : null;
  return { grams, cups, gramsPerMeal: perMeal(grams), cupsPerMeal: perMeal(cups) };
}
