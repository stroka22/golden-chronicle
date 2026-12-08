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

export const AMAZON_PICKS_TITLE = "Best Amazon Picks for Golden Retrievers";

/** Re-exported so Amazon anchors match the eBay ones. */
export const AMAZON_AFFILIATE_REL = AFFILIATE_REL;

const ASIN = /^[A-Z0-9]{10}$/;

export type AmazonSearch = {
  /** Stable id, unique across the site. Not sent to Amazon. */
  id: string;
  /** Search keywords. A results page, never an invented product. */
  keywords: string;
  label: string;
  note: string;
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

/** ItemList of Product nodes. No offers, prices, or ratings. */
export function amazonPicksItemList(picks: readonly AmazonPickFields[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: AMAZON_PICKS_TITLE,
    numberOfItems: picks.length,
    itemListElement: picks.map((pick, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: pick.name,
      item: {
        "@type": "Product",
        name: pick.name,
        description: `Size for a Golden: ${pick.sizeForGolden}. ${pick.reason}`,
        url: amazonProductUrl(pick.asin),
      },
    })),
  };
}
