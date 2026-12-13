import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideBreadcrumbs } from "@/components/guide-breadcrumbs";
import { amazonAfterSections } from "@/components/amazon-shop";
import {
  ArticleJsonLd,
  ChronicleCta,
  EntryBody,
  EntryCards,
  ReviewedLine,
  SiteLinks,
  SourceList,
  VetNote,
} from "@/components/article-parts";
import { kickerClass } from "@/components/ui";
import { articleCard, getArticle } from "@/content/library";
import { getLibraryArticle, libraryCard } from "@/content/site-library";
import { adjacentChapters, chapterPath, chapters, getChapter } from "@/content/puppy-guide";
import type { ChapterCta, GuideChapter } from "@/content/types";
import { TrainingHubLink } from "@/components/training-hub";
import { isTrainingHubHref } from "@/content/training-hub";
import { amazonPlacementsFor } from "@/content/amazon-searches";
import { pageMetadata } from "@/lib/metadata";

type ChapterPageProps = {
  params: Promise<{ chapter: string }>;
};

const defaultCta: ChapterCta = {
  text: "When your Golden comes home, a Chronicle keeps their story from the very first day: Gotcha Day, the first vet visit, the first bath, and every milestone after.",
};

const pagerLinkClass =
  "block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]";

export const dynamicParams = false;

export function generateStaticParams() {
  return chapters.map((chapter) => ({ chapter: chapter.slug }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const chapter = getChapter((await params).chapter);
  if (!chapter) return {};
  return pageMetadata({
    title: `${chapter.title} · Puppy Guide`,
    description: chapter.summary,
    path: chapterPath(chapter.slug),
    modifiedTime: chapter.reviewed,
  });
}

function PagerLink({ chapter, direction }: { chapter: GuideChapter; direction: "previous" | "next" }) {
  return (
    <Link
      href={chapterPath(chapter.slug)}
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

export default async function ChapterPage({ params }: ChapterPageProps) {
  const chapter = getChapter((await params).chapter);
  if (!chapter) notFound();
  const { previous, next } = adjacentChapters(chapter);
  const library = (chapter.library ?? []).flatMap((slug) => {
    const knowledge = getArticle(slug);
    if (knowledge) return [articleCard(knowledge)];
    const article = getLibraryArticle(slug);
    return article ? [libraryCard(article)] : [];
  });
  const cta = chapter.cta ?? defaultCta;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <GuideBreadcrumbs href={chapterPath(chapter.slug)} title={chapter.title} />
      <article data-pagefind-body="" className="mt-6">
        <header>
          <p data-pagefind-ignore="" className={kickerClass}>
            Chapter {chapter.chapter} of {chapters.length}
          </p>
          <h1 className="mt-3 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">{chapter.title}</h1>
          <p className="mt-4 text-xl leading-8 text-[var(--gc-brown-soft)]">{chapter.summary}</p>
          <ReviewedLine reviewed={chapter.reviewed} minutes={chapter.readingMinutes} />
          <div className="mt-8 h-px w-16 bg-[var(--gc-gold)]" />
        </header>
        <EntryBody
          sections={chapter.sections}
          afterSection={amazonAfterSections(amazonPlacementsFor(chapterPath(chapter.slug)))}
        />
        {chapter.healthNote ? <VetNote subject="chapter" /> : null}
        {library.length > 0 ? (
          <section aria-labelledby="library-heading" className="mt-12 print:hidden">
            <h2 id="library-heading" className="text-2xl">
              From the Library
            </h2>
            <EntryCards items={library} />
          </section>
        ) : null}
        {chapter.links ? <SiteLinks links={chapter.links} /> : null}
        <SourceList sources={chapter.sources} />
        {isTrainingHubHref(chapterPath(chapter.slug)) ? <TrainingHubLink /> : null}
      </article>

      <nav aria-label="Puppy Guide chapters" className="mt-14 grid gap-4 sm:grid-cols-2 print:hidden">
        {previous ? <PagerLink chapter={previous} direction="previous" /> : null}
        {next ? (
          <div className="sm:col-start-2">
            <PagerLink chapter={next} direction="next" />
          </div>
        ) : null}
      </nav>

      <ChronicleCta title={cta.title} action={cta.action}>
        {cta.text}
      </ChronicleCta>
      <ArticleJsonLd
        title={chapter.title}
        description={chapter.summary}
        path={chapterPath(chapter.slug)}
        reviewed={chapter.reviewed}
      />
    </div>
  );
}
