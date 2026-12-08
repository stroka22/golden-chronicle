import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideBreadcrumbs } from "@/components/guide-breadcrumbs";
import {
  ArticleJsonLd,
  ChronicleCta,
  EntryBody,
  HistoryFigure,
  ReviewedLine,
  SiteLinks,
  SourceList,
} from "@/components/article-parts";
import { getHistoryPage, historyCard, historyPages, historyPath } from "@/content/history";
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
    title: `${page.title} · The History of the Golden Retriever`,
    description: page.summary,
    path: historyPath(page.slug),
    modifiedTime: page.reviewed,
  });
}

export default async function HistoryEntryPage({ params }: HistoryEntryProps) {
  const page = getHistoryPage((await params).slug);
  if (!page) notFound();
  const others = historyPages.filter((other) => other.slug !== page.slug);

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
      </article>

      <nav aria-labelledby="more-history-heading" className="mt-14 print:hidden">
        <h2 id="more-history-heading" className="text-2xl">
          More from the history
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {others.map((other) => {
            const card = historyCard(other);
            return (
              <li key={other.slug}>
                <Link
                  href={historyPath(other.slug)}
                  className="block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
                >
                  <span className="block text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                    {other.era}
                  </span>
                  <span className="mt-1 block font-serif text-xl text-[var(--gc-accent)]">{card.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{card.summary}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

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
