import type { AafcoFinding } from "./types";

const AAFCO_PRESENT =
  /\baafco\b|association of american feed control officials|dog food nutrient profiles|feeding tests using aafco|animal feeding tests using aafco/i;

const NUTRIENT_PROFILES = /nutrient profiles/i;
const FEEDING_TRIAL = /feeding tests using aafco|animal feeding tests using aafco|feeding trial/i;
const LARGE_BREED_GROWTH =
  /growth of large size dogs|large size dogs \(70|including growth of large|large[- ]breed (puppy|growth)/i;
const INTERMITTENT = /intermittent or supplemental feeding only|for intermittent or supplemental/i;

function extractStatement(text: string): string | null {
  const compact = text.replace(/\s+/g, " ").trim();
  if (!compact) return null;
  const match = compact.match(
    /((?:animal )?feeding tests using aafco[^.]*\.|[^.]*formulated to meet the nutritional levels established by the aafco[^.]*\.|[^.]*aafco dog food nutrient profiles[^.]*\.)/i,
  );
  return match?.[1]?.trim() ?? (AAFCO_PRESENT.test(compact) ? compact.slice(0, 400) : null);
}

function lifeStageText(text: string): string | null {
  const match = text.match(
    /(all life stages[^.]*|growth(?: and maintenance)?[^.]*|maintenance(?: of adult dogs)?[^.]*|for adult dogs[^.]*|growth including growth of large size dogs[^.]*|including growth of large size dogs[^.]*|growth of large size dogs[^.]*|intermittent or supplemental feeding only)/i,
  );
  return match?.[1]?.replace(/\s+/g, " ").trim() ?? null;
}

export function checkAafco(text: string | undefined | null): AafcoFinding {
  const source = (text ?? "").replace(/\s+/g, " ").trim();
  if (!source) {
    return {
      present: false,
      statement: null,
      method: null,
      lifeStageText: null,
      largeBreedGrowth: false,
      intermittentOnly: false,
      notes: ["No AAFCO nutritional adequacy wording was found in the text provided."],
    };
  }

  const present = AAFCO_PRESENT.test(source);
  const intermittentOnly = INTERMITTENT.test(source);
  const largeBreedGrowth = LARGE_BREED_GROWTH.test(source);
  const method = !present ? null : FEEDING_TRIAL.test(source) ? "feeding-trial" : NUTRIENT_PROFILES.test(source) ? "nutrient-profiles" : "unknown";
  const notes: string[] = [];

  if (!present && intermittentOnly) {
    notes.push("The wording says this product is for intermittent or supplemental feeding only, which is typical of treats.");
  } else if (!present) {
    notes.push("No AAFCO nutritional adequacy wording was found in the text provided.");
  } else if (method === "feeding-trial") {
    notes.push("The statement cites animal feeding tests using AAFCO procedures.");
  } else if (method === "nutrient-profiles") {
    notes.push("The statement says the food is formulated to meet AAFCO Dog Food Nutrient Profiles.");
  }

  if (largeBreedGrowth) {
    notes.push("The statement includes growth of large-size dogs, which is the AAFCO wording used for large-breed puppy suitability.");
  }

  return {
    present,
    statement: present || intermittentOnly ? extractStatement(source) ?? source.slice(0, 400) : null,
    method,
    lifeStageText: lifeStageText(source),
    largeBreedGrowth,
    intermittentOnly,
    notes,
  };
}
