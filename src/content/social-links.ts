/**
 * Single source of truth for Golden Chronicle's official social accounts.
 * Used by the site footer, the Organization JSON-LD (sameAs) and the Golden Care Guide page.
 * URLs confirmed by Brian on December 25, 2026. TikTok is not created yet for Golden Chronicle.
 * Leo Says No's accounts are separate and live in src/content/leo.ts.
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
    url: "https://www.instagram.com/goldenchronicleofficial",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Golden Chronicle",
    // Brian's confirmed Page URL. Do NOT use facebook.com/GoldenChronicle, which belongs to someone else.
    url: "https://www.facebook.com/profile.php?id=61597254369858",
  },
  {
    id: "pinterest",
    label: "Pinterest",
    handle: "@goldenchronicleofficial",
    url: "https://www.pinterest.com/goldenchronicleofficial",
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
