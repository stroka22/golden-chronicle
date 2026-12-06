import type { MetadataRoute } from "next";
import { articlePath, articles, stagePath, stages } from "@/content/library";
import { chapterPath, chapters } from "@/content/puppy-guide";
import { historyPath, historyPages } from "@/content/history";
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
    page("/history"),
    ...historyPages.map((entry) => ({ url: absolute(historyPath(entry.slug)), lastModified: entry.reviewed })),
    page("/puppies"),
    ...chapters.map((chapter) => ({ url: absolute(chapterPath(chapter.slug)), lastModified: chapter.reviewed })),
    page("/leo"),
    page("/directory"),
    page("/gear"),
    page("/events"),
    page("/editorial-standards"),
    page("/affiliate-disclosure"),
    page("/memory-book"),
    page("/pricing"),
  ];
}
