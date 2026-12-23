/**
 * The digital keepsakes made from a Chronicle. The basic keepsake PDF stays free.
 * The only price Brian has set is $4.97 for the Digital Edition. The milestone poster and the phone
 * wallpapers have no price yet, so they are owner downloads with no charge (change \`access\` below if
 * that decision changes; "edition" puts them behind the Digital Edition purchase).
 */
export const digitalEdition = {
  id: "digital_edition",
  name: "Golden Chronicle Digital Edition",
  priceCents: 497,
  currency: "usd",
  includes: [
    "A designed cover with your Golden's name and the Golden Chronicle seal",
    "The full timeline, from puppyhood through each life stage, with captions and dates",
    "A high-resolution PDF made for printing at home",
    "A version sized for phones, to share with family",
    "A private web page of the Chronicle you can share by link, designed as a book you turn page by page",
    "Your Golden's films, playable on the private web page",
  ],
  /** Photographs placed in the edition. Every life event and milestone is listed; photographs past this are left out. */
  photoCap: 60,
} as const;

export type DigitalProductId = typeof digitalEdition.id;

export type ExtraAccess = "free" | "edition";

export const milestonePoster = {
  id: "milestone_poster",
  name: "Milestone poster",
  access: "free" as ExtraAccess,
  /** The hero photograph plus up to this many milestone tiles. */
  tiles: 8,
} as const;

export const phoneWallpapers = {
  id: "phone_wallpapers",
  name: "Phone wallpapers",
  access: "free" as ExtraAccess,
  /** Suggested photographs shown first; any library photograph can be made into a wallpaper. */
  suggested: 6,
} as const;

export function formatPrice(cents: number, currency = "usd") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);
}
