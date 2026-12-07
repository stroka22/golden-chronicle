/**
 * eBay Partner Network links for goldenchronicle.com.
 *
 * Tracking parameters follow eBay's current EPN format:
 * https://developer.ebay.com/api-docs/buy/static/ref-epn-link.html
 *
 * `{target}&mkevt={event}&mkcid={channel}&mkrid={rotation}&campid={campaign}&toolid={tool}&customid={sub id}`
 *
 * US ebay.com uses rotation id 711-53200-19255-0. mkcid 1 is the EPN channel.
 * mkevt 1 is a click. toolid 10001 is the documented default for a custom link.
 * The older `siteid` parameter is not part of this format; the rotation id
 * identifies the marketplace.
 *
 * customid is the placement sub-id (EPN's "Custom ID"), up to 256 characters.
 * The developer example is `abc123!`. We keep ids short and URL-safe.
 */

/** The one EPN campaign for this site. Placements are distinguished with customid. */
export const EBAY_CAMPAIGN_ID = "5339077638";

const US_EBAY_HOST = "www.ebay.com";
/** Rotation id for ebay.com (United States). */
const US_ROTATION_ID = "711-53200-19255-0";
const CLICK_EVENT = "1";
const EPN_CHANNEL_ID = "1";
/** Default tool id for links built by the publisher rather than an eBay feed or API. */
const CUSTOM_LINK_TOOL_ID = "10001";

const CUSTOM_ID = /^[A-Za-z0-9_-]{1,64}$/;

export type EbaySearch = {
  /** Stable placement id sent as EPN customid. Unique per link. */
  customId: string;
  /** Search keywords. A results page, never a single listing. */
  keywords: string;
  label: string;
  note: string;
};

function assertCustomId(customId: string) {
  if (!CUSTOM_ID.test(customId)) {
    throw new Error(`eBay customid must be 1–64 letters, numbers, hyphens, or underscores: ${customId}`);
  }
}

function assertKeywords(keywords: string) {
  const query = keywords.trim().replace(/\s+/g, " ");
  if (!query || query.length > 80) {
    throw new Error("eBay search keywords must be 1–80 characters.");
  }
  return query;
}

/**
 * Append EPN click-tracking parameters to an https://www.ebay.com URL.
 * The campaign id always comes from {@link EBAY_CAMPAIGN_ID}.
 */
export function ebayAffiliateUrl(target: string | URL, customId: string): string {
  assertCustomId(customId);
  const url = typeof target === "string" ? new URL(target) : new URL(target.href);
  if (url.protocol !== "https:" || url.hostname !== US_EBAY_HOST) {
    throw new Error("eBay affiliate links must use https://www.ebay.com");
  }

  url.searchParams.set("mkevt", CLICK_EVENT);
  url.searchParams.set("mkcid", EPN_CHANNEL_ID);
  url.searchParams.set("mkrid", US_ROTATION_ID);
  url.searchParams.set("campid", EBAY_CAMPAIGN_ID);
  url.searchParams.set("toolid", CUSTOM_LINK_TOOL_ID);
  url.searchParams.set("customid", customId);
  return url.toString();
}

/** An eBay search-results URL with EPN tracking. Listings expire; the search does not. */
export function ebaySearchUrl(keywords: string, customId: string): string {
  const url = new URL("https://www.ebay.com/sch/i.html");
  url.searchParams.set("_nkw", assertKeywords(keywords));
  url.searchParams.set("_sacat", "0");
  return ebayAffiliateUrl(url, customId);
}
