import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { amazonAfterSections } from "@/components/amazon-shop";
import {
  ArticleJsonLd,
  Breadcrumbs,
  ChronicleCta,
  EntryBody,
  EntryCards,
  ReviewedLine,
  SiteLinks,
  SourceList,
  StageBadge,
  VetNote,
} from "@/components/article-parts";
import {
  articleCard,
  articlePath,
  articles,
  getArticle,
  relatedArticles,
  stageFor,
  stagePath,
} from "@/content/library";
import { TrainingHubLink } from "@/components/training-hub";
import { isTrainingHubHref } from "@/content/training-hub";
import { amazonPlacementsFor } from "@/content/amazon-searches";
import { pageMetadata } from "@/lib/metadata";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: articlePath(article.slug),
    modifiedTime: article.reviewed,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const stage = stageFor(article.stage);
  const related = relatedArticles(article);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <Breadcrumbs
        currentPath={articlePath(article.slug)}
        items={[
          { label: "Life-stage guides", href: "/knowledge" },
          { label: stage.label, href: stagePath(stage.id) },
          { label: article.title },
        ]}
      />
      <article className="mt-6">
        <header>
          <StageBadge stage={stage} />
          <h1 className="mt-5 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">{article.title}</h1>
          <p className="mt-4 text-xl leading-8 text-[var(--gc-brown-soft)]">{article.summary}</p>
          <ReviewedLine reviewed={article.reviewed} minutes={article.readingMinutes} />
          <div className="mt-8 h-px w-16 bg-[var(--gc-gold)]" />
        </header>
        <EntryBody
          sections={article.sections}
          afterSection={amazonAfterSections(amazonPlacementsFor(articlePath(article.slug)))}
        />
        <VetNote subject="article" />
        {article.links ? <SiteLinks links={article.links} /> : null}
        <SourceList sources={article.sources} />
        {isTrainingHubHref(articlePath(article.slug)) ? <TrainingHubLink /> : null}
      </article>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mt-14 print:hidden">
          <h2 id="related-heading" className="text-2xl">
            Related reading
          </h2>
          <EntryCards items={related.map(articleCard)} />
        </section>
      ) : null}

      <ChronicleCta>{stage.milestone}</ChronicleCta>
      <ArticleJsonLd
        title={article.title}
        description={article.summary}
        path={articlePath(article.slug)}
        reviewed={article.reviewed}
      />
    </div>
  );
}
