import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideBreadcrumbs } from "@/components/guide-breadcrumbs";
import { faqLd, JsonLd } from "@/components/json-ld";
import { amazonAfterSections } from "@/components/amazon-shop";
import {
  ArticleHero,
  ArticleJsonLd,
  ChronicleCta,
  EntryBody,
  EntryCards,
  FaqList,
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
} from "@/content/library";
import { TrainingHubLink } from "@/components/training-hub";
import { isTrainingHubHref } from "@/content/training-hub";
import { amazonPlacementsFor } from "@/content/amazon-searches";
import { pageMetadata } from "@/lib/metadata";
import { NewsletterSignup } from "@/components/newsletter-signup";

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
    title: article.metaTitle ?? article.title,
    absoluteTitle: Boolean(article.metaTitle),
    description: article.metaDescription ?? article.summary,
    path: articlePath(article.slug),
    modifiedTime: article.reviewed,
    heroImage: article.heroImage,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const stage = stageFor(article.stage);
  const related = relatedArticles(article);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <GuideBreadcrumbs href={articlePath(article.slug)} title={article.title} />
      <article data-pagefind-body="" className="mt-6">
        <header>
          <StageBadge stage={stage} />
          <h1 className="mt-5 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">{article.title}</h1>
          <p className="mt-4 text-xl leading-8 text-[var(--gc-brown-soft)]">{article.summary}</p>
          <ReviewedLine reviewed={article.reviewed} minutes={article.readingMinutes} />
          <div className="mt-8 h-px w-16 bg-[var(--gc-gold)]" />
        </header>
        {article.heroImage ? <ArticleHero image={article.heroImage} /> : null}
        <EntryBody
          sections={article.sections}
          afterSection={amazonAfterSections(amazonPlacementsFor(articlePath(article.slug)))}
        />
        <VetNote subject="article" />
        {article.faqs ? <FaqList faqs={article.faqs} /> : null}
        {article.links ? <SiteLinks links={article.links} /> : null}
        <SourceList sources={article.sources} />
        {isTrainingHubHref(articlePath(article.slug)) ? <TrainingHubLink /> : null}
        <NewsletterSignup variant="card" />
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
        image={article.heroImage?.src}
      />
      {article.faqs && article.faqs.length > 0 ? <JsonLd data={faqLd(article.faqs)} /> : null}
    </div>
  );
}
