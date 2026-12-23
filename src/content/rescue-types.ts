import type { RegionCode } from "@/content/regions";

export type RescueVerification = "verified_on_own_site" | "listed_by_grca_site_unreachable";

/** GRCA CARE table versus a group confirmed on its own site and not taken from that table. */
export type RescueSource = "grca-care" | "independently-verified";

export type RescueListing = {
  id: string;
  name: string;
  websiteUrl: string;
  homeState: RegionCode;
  alsoServes: readonly RegionCode[];
  areaServed: string;
  base: string | null;
  verification: RescueVerification;
  source: RescueSource;
  /** ISO date the group’s own site was opened for this directory. */
  checked: string;
  note: string | null;
};

export type RescueDraft = Omit<RescueListing, "source" | "checked">;
