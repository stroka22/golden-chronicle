import { findMatchingIngredients } from "./parse";
import type { SensitivityId } from "./types";

export const SENSITIVITY_OPTIONS: { id: SensitivityId; label: string }[] = [
  { id: "chicken", label: "Chicken / poultry" },
  { id: "beef", label: "Beef" },
  { id: "dairy", label: "Dairy" },
  { id: "wheat", label: "Wheat / gluten" },
  { id: "soy", label: "Soy" },
  { id: "grain-free", label: "Grain-free / legumes" },
];

const PATTERNS: Record<SensitivityId, RegExp[]> = {
  chicken: [
    /\bchicken\b/,
    /\bpoultry\b/,
    /\bturkey\b/,
    /\bduck\b/,
    /\bhen\b/,
  ],
  beef: [/\bbeef\b/, /\bcattle\b/, /\bbison\b/],
  dairy: [/\bmilk\b/, /\bwhey\b/, /\bcheese\b/, /\bdairy\b/, /\blactose\b/, /\bcasein\b/, /\byogurt\b/, /\bbutter\b/],
  wheat: [/\bwheat\b/, /\bgluten\b/],
  soy: [/\bsoy\b/, /\bsoya\b/, /\bsoybean\b/],
  "grain-free": [
    /\bpeas?\b/,
    /\bpea protein\b/,
    /\bpea flour\b/,
    /\bpea starch\b/,
    /\blentils?\b/,
    /\bchickpeas?\b/,
    /\bchick peas?\b/,
    /\blegumes?\b/,
    /\bbeans?\b/,
  ],
};

export function matchSensitivity(ingredients: readonly string[], sensitivity: SensitivityId): string[] {
  return findMatchingIngredients(ingredients, PATTERNS[sensitivity]);
}

export function matchSensitivities(
  ingredients: readonly string[],
  selected: readonly SensitivityId[],
): { id: SensitivityId; label: string; matched: string[] }[] {
  return selected
    .map((id) => {
      const option = SENSITIVITY_OPTIONS.find((item) => item.id === id);
      return {
        id,
        label: option?.label ?? id,
        matched: matchSensitivity(ingredients, id),
      };
    })
    .filter((item) => item.matched.length > 0);
}
