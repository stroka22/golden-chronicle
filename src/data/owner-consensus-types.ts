import type { HeroImage } from "@/content/types";

/** Shared shape for every "Golden Owner Consensus" guide under /gear. */

export type ConsensusPick = {
  id: string;
  /** Quick-pick pill label. */
  pill: string;
  /** Category badge on the card. */
  badge: string;
  asin: string;
  /** Exact Amazon listing title at the time of the check. */
  listingTitle: string;
  displayName: string;
  /** A short factual spec phrase for the Thing description. */
  specNote: string;
  verdict: string;
  loves: readonly string[];
  complaints: readonly string[];
  coatFit: string;
  /** How strong the owner discussion behind this pick is. Shown honestly. */
  evidence: string;
};

export type ConsensusGuide = {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  kicker: string;
  researched: string;
  researchedLabel: string;
  intro: readonly string[];
  picksCountWord: string;
  methodParagraphs: readonly string[];
  /** Optional callout shown before the picks. */
  preBuy?: { heading: string; body: string; links: readonly { label: string; href: string }[] };
  themesHeading: string;
  /** Heading above the praise list on each card. */
  lovesHeading?: string;
  themes: readonly { heading: string; body: string }[];
  picks: readonly ConsensusPick[];
  faqs: readonly { question: string; answer: string }[];
  sources: readonly { label: string; href: string }[];
  /** Library article slugs. */
  libraryLinks: readonly string[];
  /** Slugs from buyingGuides to link as related. */
  relatedGuides: readonly string[];
  extraLinks: readonly { label: string; href: string }[];
  /** Optional editorial hero photo (see HeroImage in src/content/types.ts). */
  heroImage?: HeroImage;
};
