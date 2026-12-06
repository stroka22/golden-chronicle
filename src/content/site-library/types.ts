import type { Section, Source } from "@/content/types";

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
  stage: LibraryStage;
  topic: LibraryTopic;
  published: "2026-12-06";
  updated: "2026-12-06";
  sections: Section[];
  sources: Source[];
  related: string[];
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
