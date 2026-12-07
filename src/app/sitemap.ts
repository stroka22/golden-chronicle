import type { MetadataRoute } from "next";
import { historyPath, historyPages } from "@/content/history";
import { articlePath, articles, stagePath, stages } from "@/content/library";
import { chapterPath, chapters } from "@/content/puppy-guide";
import { puppyChapterPath, puppyChapters } from "@/content/puppy-chapters";
import { libraryArticles, libraryPath } from "@/content/site-library";
import { siteConfig } from "@/lib/config";

function absolute(path: string) {
  return new URL(path, siteConfig.url).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string) => ({ url: absolute(path) });

  return [
    page("/"),
    page("/registry"),
    page("/knowledge"),
    ...stages.map((stage) => page(stagePath(stage.id))),
    ...articles.map((article) => ({ url: absolute(articlePath(article.slug)), lastModified: article.reviewed })),
    page("/library"),
    ...libraryArticles.map((article) => ({ url: absolute(libraryPath(article.slug)), lastModified: article.updated })),
    page("/puppy-guide"),
    ...puppyChapters.map((chapter) => ({
      url: absolute(puppyChapterPath(chapter.slug)),
      lastModified: chapter.updated,
    })),
    page("/history"),
    ...historyPages.map((entry) => ({ url: absolute(historyPath(entry.slug)), lastModified: entry.reviewed })),
    page("/puppies"),
    ...chapters.map((chapter) => ({ url: absolute(chapterPath(chapter.slug)), lastModified: chapter.reviewed })),
    page("/leo"),
    page("/tools"),
    page("/tools/growth-tracker"),
    page("/tools/feeding-calculator"),
    page("/tools/golden-age-calculator"),
    page("/tools/first-year-cost-planner"),
    page("/tools/pet-insurance"),
    page("/tools/is-a-golden-right-for-me"),
    page("/tools/golden-name-finder"),
    page("/tools/leo-videos"),
    page("/tools/leo-photos"),
    page("/games"),
    page("/games/daily-trivia"),
    page("/games/memory-match"),
    page("/games/fetch"),
    page("/directory"),
    page("/gear"),
    page("/events"),
    page("/editorial-standards"),
    page("/about"),
    page("/privacy"),
    page("/affiliate-disclosure"),
    page("/contact"),
    page("/memory-book"),
    page("/pricing"),
  ];
}
