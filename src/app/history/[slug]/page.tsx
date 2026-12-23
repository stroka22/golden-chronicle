import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackToTopLink } from "@/components/back-to-top";
import { GuideBreadcrumbs } from "@/components/guide-breadcrumbs";
import { HistoryMore } from "@/components/history-links";
import {
  ArticleJsonLd,
  ChronicleCta,
  EntryBody,
  HistoryFigure,
  ReviewedLine,
  SiteLinks,
  SourceList,
} from "@/components/article-parts";
import { guides } from "@/content/guides";
import { getHistoryPage, historyPages, historyPath } from "@/content/history";
import { pageMetadata } from "@/lib/metadata";

type HistoryEntryProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return historyPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: HistoryEntryProps): Promise<Metadata> {
  const page = getHistoryPage((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle ?? `${page.title} · The History of the Golden Retriever`,
    absoluteTitle: Boolean(page.metaTitle),
    description: page.metaDescription ?? page.summary,
    path: historyPath(page.slug),
    modifiedTime: page.reviewed,
  });
}

export default async function HistoryEntryPage({ params }: HistoryEntryProps) {
  const page = getHistoryPage((await params).slug);
  if (!page) notFound();
  const href = historyPath(page.slug);
  const guide = guides.find((item) => item.href === href);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <GuideBreadcrumbs href={historyPath(page.slug)} title={page.title} />
      <article data-pagefind-body="" className="mt-6">
        <header>
          <p data-pagefind-ignore="" className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
            {page.era}
          </p>
          <h1 className="mt-3 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">{page.title}</h1>
          <p className="mt-4 text-xl leading-8 text-[var(--gc-brown-soft)]">{page.summary}</p>
          <ReviewedLine reviewed={page.reviewed} minutes={page.readingMinutes} />
          <div className="mt-8 h-px w-16 bg-[var(--gc-gold)]" />
        </header>
        {page.image ? <HistoryFigure image={page.image} /> : null}
        <EntryBody sections={page.sections} />
        {page.links ? <SiteLinks links={page.links} /> : null}
        <SourceList sources={page.sources} />
        <BackToTopLink />
      </article>

      <HistoryMore href={href} guide={guide} />

      <ChronicleCta title="Start a Chronicle" action="Start a Chronicle">
        The breed’s long story is still being written — add your Golden to the story. A Chronicle keeps their life record,
        from Gotcha Day onward, with the warmth and dignity a long history deserves.
      </ChronicleCta>
      <ArticleJsonLd
        title={page.title}
        description={page.summary}
        path={historyPath(page.slug)}
        reviewed={page.reviewed}
      />
    </div>
  );
}
