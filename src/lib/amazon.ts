import { AFFILIATE_REL } from "./affiliate";

/**
 * Amazon Associates links for goldenchronicle.com.
 *
 * Search links only, unless a verified ASIN is supplied in the picks data.
 * Do not invent an ASIN or a product URL. Amazon forbids a static price or
 * star rating next to an Associates link.
 */

export const AMAZON_ASSOCIATE_TAG = "goldenchronic-20";

/** Required Associates statement. Keep this sentence exact. */
export const AMAZON_ASSOCIATE_DISCLOSURE = "As an Amazon Associate I earn from qualifying purchases.";

export const AMAZON_PICKS_PATH = "/gear/amazon-picks";

export const AMAZON_PICKS_TITLE = "Best Amazon Products for Golden Retrievers";

/** Link to one category heading on the picks page, for example `amazonPicksCategoryHref("grooming")`. */
export function amazonPicksCategoryHref(categoryId: string): string {
  return `${AMAZON_PICKS_PATH}#amazon-${categoryId}`;
}

export const CHRISTMAS_GIFTS_PATH = "/gear/christmas-gifts";

export const CHRISTMAS_GIFTS_TITLE = "Best Christmas Gifts for Golden Retrievers";

/** Re-exported so Amazon anchors match the eBay ones. */
export const AMAZON_AFFILIATE_REL = AFFILIATE_REL;

const ASIN = /^[A-Z0-9]{10}$/;

export type AmazonSearch = {
  /** Stable id, unique across the site. Not sent to Amazon. */
  id: string;
  /** Search keywords. Used when this row has no checked ASIN. */
  keywords: string;
  label: string;
  note: string;
  /** Set only when this row points at a product on the checked list. */
  asin?: string;
};

export type AmazonPickFields = {
  asin: string;
  name: string;
  sizeForGolden: string;
  reason: string;
};

function searchKeywords(keywords: string) {
  const query = keywords.trim().replace(/\s+/g, " ");
  if (!query || query.length > 80) {
    throw new Error("Amazon search keywords must be 1–80 characters.");
  }
  if (/\$\d|\bstars?\b|\bB0[A-Z0-9]{8}\b/i.test(query)) {
    throw new Error(`Amazon search must not carry a price, rating, or ASIN: ${query}`);
  }
  return query;
}

/** An Amazon search-results URL with the Associates tag. */
export function amazonSearchUrl(keywords: string): string {
  const url = new URL("https://www.amazon.com/s");
  url.searchParams.set("k", searchKeywords(keywords));
  url.searchParams.set("tag", AMAZON_ASSOCIATE_TAG);
  return url.toString();
}

/**
 * A direct product URL for a verified ASIN. Call this only with an ASIN that
 * is already in the picks data. There is no lookup and no guessed ASIN.
 */
export function amazonProductUrl(asin: string): string {
  if (!ASIN.test(asin)) {
    throw new Error(`Amazon ASIN must be 10 letters or digits: ${asin}`);
  }
  const url = new URL(`https://www.amazon.com/dp/${asin}`);
  url.searchParams.set("tag", AMAZON_ASSOCIATE_TAG);
  return url.toString();
}

export function isWellFormedAmazonSearchUrl(href: string, keywords: string): boolean {
  const url = new URL(href);
  return (
    url.protocol === "https:" &&
    url.hostname === "www.amazon.com" &&
    url.pathname === "/s" &&
    url.searchParams.get("tag") === AMAZON_ASSOCIATE_TAG &&
    url.searchParams.get("k") === searchKeywords(keywords) &&
    !url.searchParams.has("price") &&
    !url.searchParams.has("rating")
  );
}

/** A checked product when `asin` is set. Otherwise a search. */
export function amazonOfferUrl(item: Pick<AmazonSearch, "keywords" | "asin">): string {
  return item.asin ? amazonProductUrl(item.asin) : amazonSearchUrl(item.keywords);
}

/** ItemList of Thing nodes (no offers, prices, or ratings, avoiding Google Product snippet errors). */
export function amazonPicksItemList(
  picks: readonly (AmazonPickFields & { safetyNote?: string })[],
  listName: string = AMAZON_PICKS_TITLE,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    numberOfItems: picks.length,
    itemListElement: picks.map((pick, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: pick.name,
      item: {
        "@type": "Thing",
        name: pick.name,
        description: [`Size for a Golden: ${pick.sizeForGolden}. ${pick.reason}`, pick.safetyNote]
          .filter(Boolean)
          .join(" "),
        url: amazonProductUrl(pick.asin),
      },
    })),
  };
}
