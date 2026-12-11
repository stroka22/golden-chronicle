import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArticleJsonLd,
  Breadcrumbs,
  EntryBody,
  EntryCards,
  FaqList,
  ReviewedLine,
  SourceList,
  VetNote,
} from "@/components/article-parts";
import { amazonAfterSections } from "@/components/amazon-shop";
import { EbaySearches } from "@/components/ebay-searches";
import { LeoClip } from "@/components/leo-clip";
import { faqLd, JsonLd } from "@/components/json-ld";
import { TrainingVideoPlayer } from "@/components/training-video";
import { trainingVideos } from "@/content/training-videos";
import { TrainingHubLink } from "@/components/training-hub";
import { isTrainingHubHref } from "@/content/training-hub";
import {
  getLibraryArticle,
  libraryArticles,
  libraryCard,
  libraryPath,
  libraryReadingMinutes,
  relatedLibraryArticles,
} from "@/content/site-library";
import { stageLabels } from "@/content/site-library/types";
import { amazonPlacementsFor } from "@/content/amazon-searches";
import { libraryEbaySearches } from "@/content/ebay-searches";
import { pageMetadata } from "@/lib/metadata";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return libraryArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getLibraryArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: libraryPath(article.slug),
    modifiedTime: article.updated,
  });
}

export default async function LibraryArticlePage({ params }: ArticlePageProps) {
  const article = getLibraryArticle((await params).slug);
  if (!article) notFound();
  const stage = stageLabels[article.stage];
  const related = relatedLibraryArticles(article);
  const searches = libraryEbaySearches[article.slug];
  const videos = trainingVideos[article.slug];
  const sectionVideos = videos?.sections
    ? Object.fromEntries(
        Object.entries(videos.sections).map(([heading, video]) => [
          heading,
          <TrainingVideoPlayer key={heading} video={video} label="Video" />,
        ]),
      )
    : undefined;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <Breadcrumbs
        currentPath={libraryPath(article.slug)}
        items={[
          { label: "Library", href: "/library" },
          { label: article.topic },
          { label: article.title },
        ]}
      />
      <article className="mt-6">
        <header>
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
            {stage.label}
            <span aria-hidden="true"> · </span>
            {article.topic}
          </p>
          <h1 className="mt-3 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">{article.title}</h1>
          <p className="mt-4 text-xl leading-8 text-[var(--gc-brown-soft)]">{article.description}</p>
          <ReviewedLine reviewed={article.updated} minutes={libraryReadingMinutes(article)} />
          <div className="mt-8 h-px w-16 bg-[var(--gc-gold)]" />
        </header>
        {videos?.top ? <TrainingVideoPlayer video={videos.top} /> : null}
        <EntryBody
          sections={article.sections}
          afterSection={amazonAfterSections(amazonPlacementsFor(libraryPath(article.slug)))}
          afterHeading={sectionVideos}
        />
        <LeoClip path={libraryPath(article.slug)} />
        <VetNote subject="article" />
        {article.faqs ? <FaqList faqs={article.faqs} /> : null}
        <SourceList sources={article.sources} />
        {isTrainingHubHref(libraryPath(article.slug)) ? <TrainingHubLink /> : null}
        {searches ? (
          <EbaySearches
            headingId="library-gear-heading"
            heading={searches.heading}
            intro={searches.intro}
            searches={searches.searches}
          />
        ) : null}
      </article>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mt-14">
          <h2 id="related-heading" className="text-2xl">
            Related articles
          </h2>
          <EntryCards items={related.map(libraryCard)} />
        </section>
      ) : null}

      <ArticleJsonLd
        title={article.title}
        description={article.description}
        path={libraryPath(article.slug)}
        reviewed={article.updated}
        published={article.published}
      />
      {article.faqs && article.faqs.length > 0 ? <JsonLd data={faqLd(article.faqs)} /> : null}
    </div>
  );
}
