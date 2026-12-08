import { amazonProductUrl } from "@/lib/amazon";

/**
 * Checked Amazon products for /gear/amazon-picks.
 *
 * Leave this list empty until a real ASIN has been verified. Do not invent a
 * product, an ASIN, a price, or a star rating. When a product is added, set
 * `amazonPicksLastChecked` to the ISO date it was checked.
 */

export const amazonPickCategories = [
  { id: "food-puzzles", title: "Food puzzles and feeders" },
  { id: "chews", title: "Chews" },
  { id: "toys", title: "Toys" },
  { id: "grooming", title: "Grooming" },
  { id: "beds", title: "Beds" },
  { id: "crates-gates", title: "Crates and gates" },
  { id: "harnesses-leashes", title: "Harnesses and leashes" },
  { id: "cooling", title: "Cooling and summer" },
  { id: "travel", title: "Travel" },
  { id: "senior", title: "Senior care" },
  { id: "cleanup", title: "Cleanup" },
  { id: "training", title: "Training" },
] as const;

export type AmazonPickCategoryId = (typeof amazonPickCategories)[number]["id"];

export type AmazonPick = {
  /** Ten-character Amazon ASIN, already verified. Not a guess. */
  asin: string;
  name: string;
  /** Fit note for a Golden Retriever. Not a price. */
  sizeForGolden: string;
  /** One line on why this item is here. */
  reason: string;
  category: AmazonPickCategoryId;
};

export const amazonPicks: readonly AmazonPick[] = [];

/** ISO date (YYYY-MM-DD) the products above were last checked. Null while the list is empty. */
export const amazonPicksLastChecked: `${number}-${number}-${number}` | null = null;

const categoryIds = new Set<string>(amazonPickCategories.map((category) => category.id));

if (amazonPicks.length === 0 && amazonPicksLastChecked !== null) {
  throw new Error("Amazon picks have a last-checked date but no products.");
}

if (amazonPicks.length > 0 && amazonPicksLastChecked === null) {
  throw new Error("Amazon picks need a last-checked date.");
}

for (const pick of amazonPicks) {
  if (!categoryIds.has(pick.category)) {
    throw new Error(`Unknown Amazon pick category: ${pick.category}`);
  }
  amazonProductUrl(pick.asin);
}

export function amazonPicksInCategory(category: AmazonPickCategoryId): readonly AmazonPick[] {
  return amazonPicks.filter((pick) => pick.category === category);
}
