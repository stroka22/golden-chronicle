import { choosingABreederOrRescue } from "@/content/site-library/choosing-a-breeder-or-rescue";
import { commonHealthIssues } from "@/content/site-library/common-health-issues";
import { dentalCare } from "@/content/site-library/dental-care";
import { endOfLifeAndMemorials } from "@/content/site-library/end-of-life-and-memorials";
import { exerciseNeeds } from "@/content/site-library/exercise-needs";
import { feedingByLifeStage } from "@/content/site-library/feeding-by-life-stage";
import { groomingAndShedding } from "@/content/site-library/grooming-and-shedding";
import { heatSafetyInFlorida } from "@/content/site-library/heat-safety-in-florida";
import { petInsuranceBasics } from "@/content/site-library/pet-insurance-basics";
import { seniorGoldenCare } from "@/content/site-library/senior-golden-care";
import { swimmingSafety } from "@/content/site-library/swimming-safety";
import { trainingBasics } from "@/content/site-library/training-basics";
import { stageLabels, topicOrder, type LibraryArticle, type LibraryTopic } from "@/content/site-library/types";
import { bodyWordCount, readingMinutes } from "@/content/reading";

export const libraryArticles: LibraryArticle[] = [
  choosingABreederOrRescue,
  groomingAndShedding,
  feedingByLifeStage,
  exerciseNeeds,
  dentalCare,
  commonHealthIssues,
  trainingBasics,
  heatSafetyInFlorida,
  swimmingSafety,
  seniorGoldenCare,
  endOfLifeAndMemorials,
  petInsuranceBasics,
];

export function libraryPath(slug: string) {
  return `/library/${slug}`;
}

export function getLibraryArticle(slug: string) {
  return libraryArticles.find((article) => article.slug === slug);
}

export function libraryReadingMinutes(article: LibraryArticle) {
  return readingMinutes(article.description, article.sections);
}

export function libraryWordCount(article: LibraryArticle) {
  return bodyWordCount(article.description, article.sections);
}

export function relatedLibraryArticles(article: LibraryArticle) {
  return article.related.flatMap((slug) => getLibraryArticle(slug) ?? []);
}

export function articlesInTopic(topic: LibraryTopic) {
  return libraryArticles.filter((article) => article.topic === topic);
}

export function libraryCard(article: LibraryArticle) {
  const stage = stageLabels[article.stage];
  return {
    href: libraryPath(article.slug),
    title: article.title,
    summary: article.description,
    meta: `${stage.label} · ${article.topic} · ${libraryReadingMinutes(article)} min read`,
  };
}

export { stageLabels, topicOrder };
