import { historyPages, historyPath } from "@/content/history";
import { articlePath, articles } from "@/content/library";
import { guides } from "@/content/guides";
import { chapterPath, chapters } from "@/content/puppy-guide";
import { puppyChapterPath, puppyChapters } from "@/content/puppy-chapters";
import { libraryArticles, libraryPath } from "@/content/site-library";
import { sectionById } from "@/content/taxonomy";
import type { Section } from "@/content/types";

function withTerminalPeriod(value: string) {
  const trimmed = value.trim();
  if (!trimmed || /[.!?…]$/.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

/** Headings get their own block, with a period so they do not run into the next paragraph. */
function plainSections(sections: Section[]) {
  return sections
    .map((section) => {
      const blocks = [withTerminalPeriod(section.heading)];
      for (const paragraph of section.paragraphs) {
        const text = paragraph.trim();
        if (text) blocks.push(text);
      }
      if (section.bullets?.length) blocks.push(section.bullets.join(" "));
      return blocks.filter(Boolean).join("\n\n");
    })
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
      return {
        url: guide.href,
        title: guide.title,
        summary: guide.summary,
        body: bodies.get(guide.href) ?? "",
        ignoredLabel: section,
      };
    });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, (character) => {
    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    if (character === ">") return "&gt;";
    return "&quot;";
  });
}

/** HTML Pagefind actually indexes: only the article is in data-pagefind-body. */
export function searchDocumentHtml(record: ReturnType<typeof searchRecords>[number]) {
  const paragraphs = record.body
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const heading = part.length < 90 && /[.!?…]$/.test(part) && !part.slice(0, -1).includes(".");
      return heading ? `<h2>${escapeHtml(part)}</h2>` : `<p>${escapeHtml(part)}</p>`;
    })
    .join("");
  return `<!DOCTYPE html><html lang="en"><body>
<p data-pagefind-ignore>${escapeHtml(record.ignoredLabel)}</p>
<nav data-pagefind-ignore>Home</nav>
<article data-pagefind-body>
<h1>${escapeHtml(record.title)}</h1>
<p>${escapeHtml(record.summary)}</p>
${paragraphs}
</article>
</body></html>`;
}
