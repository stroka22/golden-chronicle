import { historyPages, historyPath } from "@/content/history";
import { articlePath, articles } from "@/content/library";
import { guides } from "@/content/guides";
import { chapterPath, chapters } from "@/content/puppy-guide";
import { puppyChapterPath, puppyChapters } from "@/content/puppy-chapters";
import { libraryArticles, libraryPath } from "@/content/site-library";
import { sectionById } from "@/content/taxonomy";
import type { Section } from "@/content/types";

function plainSections(sections: Section[]) {
  return sections
    .map((section) => [section.heading, ...section.paragraphs, ...(section.bullets ?? [])].join("\n"))
    .join("\n\n");
}

function remember(map: Map<string, string>, href: string, sections: Section[]) {
  map.set(href, plainSections(sections));
}

export function searchRecords() {
  const bodies = new Map<string, string>();
  for (const article of libraryArticles) remember(bodies, libraryPath(article.slug), article.sections);
  for (const article of articles) remember(bodies, articlePath(article.slug), article.sections);
  for (const chapter of chapters) remember(bodies, chapterPath(chapter.slug), chapter.sections);
  for (const chapter of puppyChapters) remember(bodies, puppyChapterPath(chapter.slug), chapter.sections);
  for (const page of historyPages) remember(bodies, historyPath(page.slug), page.sections);

  return guides
    .filter((guide) => guide.inSearch)
    .map((guide) => {
      const section = sectionById(guide.section)?.label ?? guide.section;
      const body = bodies.get(guide.href) ?? "";
      return {
        url: guide.href,
        content: `${guide.summary}\n${section}\n${body}`,
        language: "en",
        meta: { title: guide.title },
        filters: { section: [section] },
      };
    });
}
