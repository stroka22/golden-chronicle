/**
 * Single source of truth for Golden Chronicle's official social accounts.
 * Used by the site footer, the Organization JSON-LD (sameAs) and the Golden Care Guide page.
 * Only add an account here once its exact URL has been verified as belonging to Golden Chronicle.
 */
export type OfficialSocialId = "instagram" | "facebook" | "pinterest" | "youtube";

export type OfficialSocialLink = {
  id: OfficialSocialId;
  /** Platform name shown to visitors. */
  label: string;
  handle: string;
  url: string;
};

export const officialSocialLinks: readonly OfficialSocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@goldenchronicleofficial",
    url: "https://www.instagram.com/goldenchronicleofficial/",
  },
  // Facebook: the Page is named "Golden Chronicle", but its exact URL is not verified yet.
  // Do NOT use https://www.facebook.com/GoldenChronicle — that address belongs to someone else.
  // Once Brian confirms the exact Page URL, add it here and it will appear in the footer,
  // the Organization sameAs list and the Care Guide page automatically:
  // { id: "facebook", label: "Facebook", handle: "Golden Chronicle", url: "<exact Facebook Page URL>" },
  {
    id: "pinterest",
    label: "Pinterest",
    handle: "@goldenchronicleofficial",
    url: "https://www.pinterest.com/goldenchronicleofficial/",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@goldenchronicleofficial",
    url: "https://www.youtube.com/@goldenchronicleofficial",
  },
];

/** HTTPS profile URLs for schema.org sameAs. */
export const officialSocialUrls: readonly string[] = officialSocialLinks.map((link) => link.url);
