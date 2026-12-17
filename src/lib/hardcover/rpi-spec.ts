import type { HardcoverSizeId } from "@/lib/hardcover/products";

/**
 * RPI Print API print specifications for the two hardbound books (Brian chose RPI on Dec 16, 2026).
 * Copied from RPI's public catalog (https://products.api.rpiprint.com/catalog/v1/products.json, generated
 * 2026-10-14), so building files needs no network call. All measurements are PDF points (72 per inch).
 *
 * Product: Full Bleed photobook, ImageWrap hardcover, matte laminate, 100# gloss text, full colour.
 * Interior pages: trim + 9 pt (0.125 in) bleed on every side; 20 to 550 pages, even counts only.
 * Cover: one page holding back board, spine and front board side by side, with 54 pt (0.75 in) wrap
 * bleed all round. Board size already includes RPI's 0.25 in hardcover allowance.
 */
export type RpiBookSpec = {
  manufacturingSku: string;
  /** Interior trim, points. */
  trim: number;
  /** Interior bleed on each side, points. */
  pageBleed: number;
  /** Interior safe zone from the trim edge (outside/top/bottom), and on the gutter side, points. */
  pageSafe: number;
  pageSafeInside: number;
  minPages: number;
  maxPages: number;
  pageStep: number;
  /** Front or back board after trimming (trim + 0.25 in allowance), points. */
  board: number;
  /** Wrap bleed on each side of the cover, points. */
  coverBleed: number;
  /** Cover safe zone inside each board edge, points. */
  coverSafe: number;
  /** Hinge on each board next to the spine: keep content out of it, points. */
  hinge: number;
  spineSafety: number;
  /** Below this page count the spine width is zero. */
  minPagesForSpine: number;
  spine: { from: number; to: number; width: number }[];
  /** RPI list price (USD) for the minimum page count, and for each page above it. */
  basePrice: number;
  perPagePrice: number;
};

const hardcoverSpine = [
  { from: 20, to: 60, width: 19.152 },
  { from: 62, to: 130, width: 31.896 },
  { from: 132, to: 200, width: 44.64 },
  { from: 202, to: 270, width: 57.384 },
  { from: 272, to: 340, width: 70.128 },
  { from: 342, to: 410, width: 82.872 },
  { from: 412, to: 480, width: 95.76 },
  { from: 482, to: 550, width: 108.36 },
];

const shared = {
  pageBleed: 9,
  pageSafe: 9,
  pageSafeInside: 27,
  minPages: 20,
  maxPages: 550,
  pageStep: 2,
  coverBleed: 54,
  coverSafe: 18,
  hinge: 36,
  spineSafety: 4.5,
  minPagesForSpine: 20,
  spine: hardcoverSpine,
};

export const rpiSpecs: Record<HardcoverSizeId, RpiBookSpec> = {
  "8x8": {
    ...shared,
    manufacturingSku: "BKPH_HCIW_STD_8.000x8.000IN_80C_MT_40_100T_GLS_44",
    trim: 576,
    board: 594,
    basePrice: 12.6,
    perPagePrice: 0.09,
  },
  // The internal size id stays "10x10" (database check, Stripe metadata and the price setting use it);
  // the book it names is the 10.75 × 10.75 inch book since Dec 16, 2026.
  "10x10": {
    ...shared,
    manufacturingSku: "BKPH_HCIW_STD_10.750x10.750IN_80C_MT_40_100T_GLS_44",
    trim: 774,
    board: 792,
    basePrice: 14.6,
    perPagePrice: 0.17,
  },
};

/**
 * Pages the printed interior will have: the book's own pages, padded with blank pages up to RPI's
 * minimum and to an even count. Throws when the book is longer than RPI can bind.
 */
export function printPageCount(bookPages: number, spec: RpiBookSpec) {
  if (!Number.isInteger(bookPages) || bookPages < 1) throw new Error("A page count is needed.");
  let pages = Math.max(bookPages, spec.minPages);
  if (pages % spec.pageStep !== 0) pages += spec.pageStep - (pages % spec.pageStep);
  if (pages > spec.maxPages) throw new Error("The book has more pages than the printer can bind (" + spec.maxPages + ").");
  return pages;
}

/** Blank pages added after the book's own pages. */
export function blankPagesNeeded(bookPages: number, spec: RpiBookSpec) {
  return printPageCount(bookPages, spec) - bookPages;
}

/** Spine width in points for an interior of this many pages (RPI's BY_PAGECOUNT_RANGES table). */
export function spineWidth(printPages: number, spec: RpiBookSpec) {
  if (!Number.isInteger(printPages) || printPages < spec.minPages || printPages % spec.pageStep !== 0) {
    throw new Error("Print page counts are even and at least " + spec.minPages + "; got " + printPages + ".");
  }
  if (printPages < spec.minPagesForSpine) return 0;
  const row = spec.spine.find((range) => printPages >= range.from && printPages <= range.to);
  if (!row) throw new Error("No spine width for " + printPages + " pages.");
  return row.width;
}

/** Interior page size including bleed, points. */
export function interiorPageSize(spec: RpiBookSpec) {
  const side = spec.trim + spec.pageBleed * 2;
  return { width: side, height: side };
}

/**
 * Full wraparound cover size and the position of each panel, points, origin top-left.
 * width = bleed + board + spine + board + bleed; height = bleed + board + bleed (RPI product specifications).
 */
export function coverLayout(printPages: number, spec: RpiBookSpec) {
  const spine = spineWidth(printPages, spec);
  const width = spec.coverBleed * 2 + spec.board * 2 + spine;
  const height = spec.coverBleed * 2 + spec.board;
  return {
    width,
    height,
    spine,
    back: { x: spec.coverBleed, y: spec.coverBleed, size: spec.board },
    spineBox: { x: spec.coverBleed + spec.board, y: spec.coverBleed, width: spine, height: spec.board },
    front: { x: spec.coverBleed + spec.board + spine, y: spec.coverBleed, size: spec.board },
  };
}

/** RPI list price of one printed book (USD, before shipping and tax): base price plus each page above the minimum. */
export function rpiUnitPrice(printPages: number, spec: RpiBookSpec) {
  const extra = Math.max(0, printPages - spec.minPages);
  return Math.round((spec.basePrice + spec.perPagePrice * extra) * 100) / 100;
}
