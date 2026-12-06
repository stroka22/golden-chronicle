import type { Section, Source } from "@/content/types";

export type PuppyChapter = {
  slug: string;
  chapter: number;
  title: string;
  description: string;
  published: "2026-12-06";
  updated: "2026-12-06";
  sections: Section[];
  sources: Source[];
  library: string[];
};
