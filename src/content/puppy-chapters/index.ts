import {
  basicCommands,
  firstYearMilestones,
  groomingAPuppy,
  teething,
  vetVisitsAndVaccines,
} from "@/content/puppy-chapters/chapters-2";
import {
  crateAndPotty,
  feedingAPuppy,
  first48Hours,
  preparingTheHome,
  socialization,
} from "@/content/puppy-chapters/chapters-1";
import type { PuppyChapter } from "@/content/puppy-chapters/types";
import { readingMinutes } from "@/content/reading";

export const puppyChapters: PuppyChapter[] = [
  preparingTheHome,
  first48Hours,
  feedingAPuppy,
  crateAndPotty,
  socialization,
  vetVisitsAndVaccines,
  teething,
  basicCommands,
  groomingAPuppy,
  firstYearMilestones,
].sort((a, b) => a.chapter - b.chapter);

export function puppyChapterPath(slug: string) {
  return `/puppy-guide/${slug}`;
}

export function getPuppyChapter(slug: string) {
  return puppyChapters.find((chapter) => chapter.slug === slug);
}

export function puppyReadingMinutes(chapter: PuppyChapter) {
  return readingMinutes(chapter.description, chapter.sections);
}

export function adjacentPuppyChapters(chapter: PuppyChapter) {
  const index = puppyChapters.findIndex((item) => item.slug === chapter.slug);
  return {
    previous: index > 0 ? puppyChapters[index - 1] : undefined,
    next: index >= 0 && index < puppyChapters.length - 1 ? puppyChapters[index + 1] : undefined,
  };
}
