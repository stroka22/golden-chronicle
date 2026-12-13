import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideBreadcrumbs } from "@/components/guide-breadcrumbs";
import { amazonAfterSections } from "@/components/amazon-shop";
import {
  ArticleJsonLd,
  EntryBody,
  EntryCards,
  ReviewedLine,
  SourceList,
  VetNote,
} from "@/components/article-parts";
import { kickerClass } from "@/components/ui";
import { getLibraryArticle, libraryCard } from "@/content/site-library";
import {
  adjacentPuppyChapters,
  getPuppyChapter,
  puppyChapterPath,
  puppyChapters,
  puppyReadingMinutes,
} from "@/content/puppy-chapters";
import type { PuppyChapter } from "@/content/puppy-chapters/types";
import { TrainingHubLink } from "@/components/training-hub";
import { isTrainingHubHref } from "@/content/training-hub";
import { amazonPlacementsFor } from "@/content/amazon-searches";
import { pageMetadata } from "@/lib/metadata";

type ChapterPageProps = {
  params: Promise<{ chapter: string }>;
};

const pagerLinkClass =
  "block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]";

export const dynamicParams = false;

export function generateStaticParams() {
  return puppyChapters.map((chapter) => ({ chapter: chapter.slug }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const chapter = getPuppyChapter((await params).chapter);
  if (!chapter) return {};
  return pageMetadata({
    title: `${chapter.title} · Puppy Guide`,
    description: chapter.description,
    path: puppyChapterPath(chapter.slug),
    modifiedTime: chapter.updated,
  });
}

function PagerLink({ chapter, direction }: { chapter: PuppyChapter; direction: "previous" | "next" }) {
  return (
    <Link
      href={puppyChapterPath(chapter.slug)}
      rel={direction === "previous" ? "prev" : "next"}
      className={`${pagerLinkClass} ${direction === "next" ? "sm:text-right" : ""}`}
    >
      <span className={`block ${kickerClass}`}>{direction === "previous" ? "Previous chapter" : "Next chapter"}</span>
      <span className="mt-2 block font-serif text-xl text-[var(--gc-accent)]">
        {chapter.chapter}. {chapter.title}
      </span>
    </Link>
  );
}

export default async function PuppyChapterPage({ params }: ChapterPageProps) {
  const chapter = getPuppyChapter((await params).chapter);
  if (!chapter) notFound();
  const { previous, next } = adjacentPuppyChapters(chapter);
  const related = chapter.library.flatMap((slug) => getLibraryArticle(slug) ?? []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <GuideBreadcrumbs href={puppyChapterPath(chapter.slug)} title={chapter.title} />
      <article data-pagefind-body="" className="mt-6">
        <header>
          <p data-pagefind-ignore="" className={kickerClass}>
            Chapter {chapter.chapter} of {puppyChapters.length}
          </p>
          <h1 className="mt-3 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">{chapter.title}</h1>
          <p className="mt-4 text-xl leading-8 text-[var(--gc-brown-soft)]">{chapter.description}</p>
          <ReviewedLine reviewed={chapter.updated} minutes={puppyReadingMinutes(chapter)} />
          <div className="mt-8 h-px w-16 bg-[var(--gc-gold)]" />
        </header>
        <EntryBody
          sections={chapter.sections}
          afterSection={amazonAfterSections(amazonPlacementsFor(puppyChapterPath(chapter.slug)))}
        />
        <VetNote subject="chapter" />
        {related.length > 0 ? (
          <section aria-labelledby="library-heading" className="mt-12">
            <h2 id="library-heading" className="text-2xl">
              From the Library
            </h2>
            <EntryCards items={related.map(libraryCard)} />
          </section>
        ) : null}
        <SourceList sources={chapter.sources} />
        {isTrainingHubHref(puppyChapterPath(chapter.slug)) ? <TrainingHubLink /> : null}
      </article>

      <nav aria-label="Puppy Guide chapters" className="mt-14 grid gap-4 sm:grid-cols-2">
        {previous ? <PagerLink chapter={previous} direction="previous" /> : null}
        {next ? (
          <div className="sm:col-start-2">
            <PagerLink chapter={next} direction="next" />
          </div>
        ) : null}
      </nav>

      <ArticleJsonLd
        title={chapter.title}
        description={chapter.description}
        path={puppyChapterPath(chapter.slug)}
        reviewed={chapter.updated}
        published={chapter.published}
      />
    </div>
  );
}
