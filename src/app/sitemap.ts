import type { MetadataRoute } from "next";
import { historyPath, historyPages } from "@/content/history";
import { articlePath, articles, articlesByStage, stagePath, stages } from "@/content/library";
import { chapterPath, chapters } from "@/content/puppy-guide";
import { puppyChapterPath, puppyChapters } from "@/content/puppy-chapters";
import { breedersPath, breedersReviewed } from "@/content/breeder-guide";
import { rescuesChecked, rescuesPath } from "@/content/rescues";
import { socialAccountsLastChecked, socialAccountsPath } from "@/content/social-accounts";
import { subgroupPages } from "@/content/guides";
import { libraryArticles, libraryPath } from "@/content/site-library";
import { buyingGuides } from "@/data/buying-guides";
import { ownerConsensusGuides } from "@/data/owner-consensus-guides";
import { LAST_REVIEWED } from "@/data/pet-insurance";
import { siteConfig } from "@/lib/config";

const editorial = "2026-12-06";
const copyTouch = "2026-12-08";
const buyingGuidesTouch = "2026-12-10";

function absolute(path: string) {
  return new URL(path, siteConfig.url).toString();
}

function latest(dates: readonly string[]) {
  return dates.reduce((max, date) => (date > max ? date : max));
}

function entry(path: string, lastModified: string): MetadataRoute.Sitemap[number] {
  return { url: absolute(path), lastModified };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const libraryUpdated = latest(libraryArticles.map((article) => article.updated));
  const knowledgeUpdated = latest(articles.map((article) => article.reviewed));
  const puppyGuideUpdated = latest(puppyChapters.map((chapter) => chapter.updated));
  const puppiesUpdated = latest(chapters.map((chapter) => chapter.reviewed));
  const historyUpdated = latest(historyPages.map((page) => page.reviewed));

  return [
    entry("/", copyTouch),
    entry("/registry", editorial),
    entry("/knowledge", latest([knowledgeUpdated, copyTouch])),
    ...stages.map((stage) =>
      entry(stagePath(stage.id), latest([editorial, ...articlesByStage(stage.id).map((article) => article.reviewed)])),
    ),
    ...articles.map((article) => entry(articlePath(article.slug), article.reviewed)),
    entry("/training", copyTouch),
    entry("/library", latest([libraryUpdated, copyTouch])),
    ...libraryArticles.map((article) => entry(libraryPath(article.slug), article.updated)),
    entry("/puppy-guide", latest([puppyGuideUpdated, copyTouch])),
    ...puppyChapters.map((chapter) => entry(puppyChapterPath(chapter.slug), chapter.updated)),
    entry("/history", historyUpdated),
    ...historyPages.map((page) => entry(historyPath(page.slug), page.reviewed)),
    entry("/puppies", latest([puppiesUpdated, copyTouch])),
    ...chapters.map((chapter) => entry(chapterPath(chapter.slug), chapter.reviewed)),
    entry("/leo", editorial),
    entry(socialAccountsPath, socialAccountsLastChecked),
    entry(rescuesPath, rescuesChecked),
    entry(breedersPath, breedersReviewed),
    entry("/tools", copyTouch),
    entry("/tools/growth-tracker", editorial),
    entry("/tools/feeding-calculator", editorial),
    entry("/label-check", "2026-12-23"),
    entry("/tools/golden-age-calculator", editorial),
    entry("/tools/first-year-cost-planner", editorial),
    entry("/tools/pet-insurance", LAST_REVIEWED),
    entry("/tools/is-a-golden-right-for-me", editorial),
    entry("/tools/golden-name-finder", editorial),
    entry("/tools/leo-photos", editorial),
    entry("/games", copyTouch),
    entry("/games/daily-trivia", copyTouch),
    entry("/games/memory-match", copyTouch),
    entry("/games/fetch", copyTouch),
    entry("/rescue-challenge", "2026-12-26"),
    entry("/directory", copyTouch),
    entry("/gear", buyingGuidesTouch),
    entry("/gear/amazon-picks", copyTouch),
    entry("/gear/christmas-gifts", copyTouch),
    ...buyingGuides.map((guide) => entry(guide.path, buyingGuidesTouch)),
    ...ownerConsensusGuides.map((guide) => entry(guide.path, guide.researched)),
    entry("/events", copyTouch),
    entry("/editorial-standards", copyTouch),
    entry("/about", copyTouch),
    entry("/privacy", copyTouch),
    entry("/terms", "2026-12-25"),
    entry("/affiliate-disclosure", copyTouch),
    entry("/contact", editorial),
    entry("/memory-book", editorial),
    entry("/chronicles", "2026-12-15"),
    entry("/gift", "2026-12-15"),
    entry("/get-a-golden", copyTouch),
    entry("/health", copyTouch),
    entry("/care-guide", "2026-12-17"),
    entry("/make-gifts", "2026-12-17"),
    entry("/explore", copyTouch),
    ...subgroupPages().map((page) => entry(page.href, copyTouch)),
  ];
}
