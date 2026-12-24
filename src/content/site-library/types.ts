import type { HeroImage, IsoDate, Section, Source } from "@/content/types";

export type LibraryFaq = {
  question: string;
  answer: string;
};

export type LibraryStage = "puppy" | "adult" | "senior" | "all";

export type LibraryTopic =
  | "Getting a Golden"
  | "Everyday care"
  | "Health"
  | "Training"
  | "Safety"
  | "Senior years"
  | "Planning";

export type LibraryArticle = {
  slug: string;
  title: string;
  description: string;
  /** Search-result title (<= ~60 chars, brand included). Falls back to the page title. */
  metaTitle?: string;
  /** Search-result description (<= ~155 chars). Falls back to the description. */
  metaDescription?: string;
  stage: LibraryStage;
  topic: LibraryTopic;
  published: IsoDate;
  updated: IsoDate;
  sections: Section[];
  faqs?: LibraryFaq[];
  sources: Source[];
  related: string[];
  /** Optional editorial hero photo (see HeroImage). */
  heroImage?: HeroImage;
};

export const stageLabels: Record<LibraryStage, { label: string; ages: string }> = {
  puppy: { label: "Puppy", ages: "Growing up" },
  adult: { label: "Adult", ages: "The prime years" },
  senior: { label: "Senior", ages: "About 8 years and on" },
  all: { label: "Every age", ages: "The whole life" },
};

export const topicOrder: LibraryTopic[] = [
  "Getting a Golden",
  "Everyday care",
  "Health",
  "Training",
  "Safety",
  "Senior years",
  "Planning",
];
