import type { KeepsakePageDraft } from "@/lib/keepsake/types";

/**
 * The printed hardbound keepsake book. Prices were chosen by Brian on Dec 15, 2026: $49 for the
 * 8 × 8 and $69 for the larger book. The terms that go with them (up to 40 pages included, free US
 * shipping, $1 for each extra page) come from the Dec 8, 2026 proposal and were not reconfirmed
 * on Dec 15. On Dec 16, 2026 Brian chose RPI Print as the printer and the 10.75 × 10.75 inch book
 * in place of the 10 × 10 (RPI has no 10 × 10). Its internal id stays "10x10" because the database
 * check, Stripe metadata and STRIPE_HARDCOVER_10X10_PRICE_ID use it. Print specs: rpi-spec.ts.
 * Ordering stays closed until HARDCOVER_CHECKOUT_OPEN is set (see checkout.ts).
 */
export const hardcoverProductId = "hardcover_book" as const;

export const hardcoverSizes = [
  { id: "8x8", label: "8 × 8 inch", short: "8 × 8", priceCents: 4900, edgeInches: 8 },
  { id: "10x10", label: "10.75 × 10.75 inch", short: "10.75 × 10.75", priceCents: 6900, edgeInches: 10.75 },
] as const;

export type HardcoverSizeId = (typeof hardcoverSizes)[number]["id"];

export const hardcoverTerms = {
  currency: "usd",
  /** Pages included in the base price. */
  includedPages: 40,
  /** Each page above the included pages. */
  extraPageCents: 100,
  shipping: "Free shipping within the United States",
} as const;

/** Copies of the same book in one order. Each copy is charged the full book price, extra pages included. */
export const hardcoverQuantity = { min: 1, max: 5 } as const;

export function isHardcoverQuantity(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= hardcoverQuantity.min && value <= hardcoverQuantity.max;
}

/** Parses a quantity from a form or Stripe metadata. Missing means one copy (orders made before copies existed). */
export function parseHardcoverQuantity(value: unknown): number | null {
  if (value === undefined || value === null || value === "") return 1;
  const parsed = Number(value);
  return isHardcoverQuantity(parsed) ? parsed : null;
}

export function isHardcoverSize(value: unknown): value is HardcoverSizeId {
  return hardcoverSizes.some((size) => size.id === value);
}

export function hardcoverSize(id: HardcoverSizeId) {
  return hardcoverSizes.find((size) => size.id === id)!;
}

/**
 * Pages in a saved keepsake book: the title page plus every complete photograph page. This is the
 * same set of sheets the free PDF is built from (see pdf-sheets.ts), so a book with one title page
 * and 23 photograph pages is 24 pages. Whether a printer counts or adds pages differently (blank
 * leaves, endpapers, even page counts) is not decided; this is the count of pages in the book as made.
 */
export function keepsakePageCount(pages: KeepsakePageDraft[]) {
  const complete = pages.filter((page) => (page.layout === "two_up" ? page.photoIds.length === 2 : page.photoIds.length === 1));
  return 1 + complete.length;
}

export type HardcoverPrice = {
  size: HardcoverSizeId;
  pageCount: number;
  basePriceCents: number;
  extraPages: number;
  extraCents: number;
  totalCents: number;
  currency: string;
};

/** Price of one book: the size price, plus $1 for each page above 40. Whole numbers of cents only. */
export function hardcoverPrice(size: HardcoverSizeId, pageCount: number): HardcoverPrice {
  if (!Number.isInteger(pageCount) || pageCount < 1) throw new Error("A page count is needed to price a hardcover.");
  const basePriceCents = hardcoverSize(size).priceCents;
  const extraPages = Math.max(0, pageCount - hardcoverTerms.includedPages);
  const extraCents = extraPages * hardcoverTerms.extraPageCents;
  return { size, pageCount, basePriceCents, extraPages, extraCents, totalCents: basePriceCents + extraCents, currency: hardcoverTerms.currency };
}

/** Goods total for an order of several copies of the same book. */
export function hardcoverOrderCents(price: HardcoverPrice, quantity: number) {
  if (!isHardcoverQuantity(quantity)) throw new Error("Choose between " + hardcoverQuantity.min + " and " + hardcoverQuantity.max + " copies.");
  return price.totalCents * quantity;
}

/** "$49" for whole dollars, "$49.50" otherwise. */
export function dollars(cents: number) {
  return cents % 100 === 0 ? "$" + cents / 100 : "$" + (cents / 100).toFixed(2);
}
