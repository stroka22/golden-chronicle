import Link from "next/link";
import { LeoClip } from "@/components/leo-clip";
import { ArticleHero, ArticleJsonLd, Breadcrumbs, FaqList } from "@/components/article-parts";
import { AmazonDisclosure } from "@/components/amazon-shop";
import { TopPicksBox } from "@/components/amazon-top-picks";
import { faqLd, JsonLd } from "@/components/json-ld";
import { buttonClass, kickerClass } from "@/components/ui";
import { libraryArticles, libraryPath } from "@/content/site-library";
import { amazonPicksLastChecked, type AmazonPick } from "@/data/amazon-picks";
import { bedGuidePath, bedGuideTitle } from "@/data/owner-consensus-beds";
import { vacuumGuidePath, vacuumGuideTitle } from "@/data/owner-consensus-vacuums";
import { buyingGuides, guidePick, guideProducts, guideTopPicks, type BuyingGuide } from "@/data/buying-guides";
import {
  AMAZON_AFFILIATE_REL,
  AMAZON_PICKS_PATH,
  AMAZON_PICKS_TITLE,
  CHRISTMAS_GIFTS_PATH,
  CHRISTMAS_GIFTS_TITLE,
  amazonPicksItemList,
  amazonProductUrl,
} from "@/lib/amazon";

const linkClass = "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

function GuideProductCard({ pick, bestFor }: { pick: AmazonPick; bestFor: string }) {
  return (
    <li id={`pick-${pick.asin}`} className="scroll-mt-28 flex flex-col rounded-2xl border border-[var(--gc-line)] bg-white/80 p-5">
      <p className="w-fit rounded-full bg-[var(--gc-background)] px-3 py-1 text-xs font-semibold tracking-[0.08em] text-[var(--gc-accent)] uppercase">
        {bestFor}
      </p>
      <h3 title={pick.name} className="mt-3 text-xl leading-snug text-[var(--gc-brown-deep)]">
        {pick.displayName}
      </h3>
      <p className="mt-3 text-base leading-7 text-[var(--gc-brown-deep)]">{pick.reason}</p>
      <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
        <span className="font-semibold text-[var(--gc-brown-deep)]">Size for a Golden. </span>
        {pick.sizeForGolden}
      </p>
      {pick.safetyNote ? (
        <p className="mt-3 rounded-xl border border-[var(--gc-line)] bg-[var(--gc-background)] px-3 py-2 text-sm leading-6 text-[var(--gc-brown-deep)]">
          <span className="font-semibold">Note. </span>
          {pick.safetyNote}
        </p>
      ) : null}
      <a
        href={amazonProductUrl(pick.asin)}
        rel={AMAZON_AFFILIATE_REL}
        target="_blank"
        className={`${buttonClass} mt-auto w-full no-underline sm:w-fit`}
      >
        View on Amazon
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}

function CriteriaList({ heading, items }: { heading: string; items: readonly string[] }) {
  return (
    <div className="rounded-2xl border border-[var(--gc-line)] bg-white/80 p-5">
      <h3 className="text-xl text-[var(--gc-brown-deep)]">{heading}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-[var(--gc-brown-deep)]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** One shared template for every /gear/best-* category buying guide. */
export function BuyingGuidePage({ guide }: { guide: BuyingGuide }) {
  const products = guideProducts(guide);
  const topPicks = guideTopPicks(guide).map((entry) => {
    const pick = guidePick(guide, entry.asin);
    return { need: entry.bestFor, product: pick.displayName, href: `#pick-${entry.asin}` };
  });
  const library = guide.libraryLinks.map((slug) => libraryArticles.find((article) => article.slug === slug)!);
  const otherGuides = buyingGuides.filter((other) => other.slug !== guide.slug);

  return (
    <article className="mx-auto max-w-5xl px-4 pt-6 sm:px-8 sm:py-12">
      <Breadcrumbs
        currentPath={guide.path}
        items={[
          { label: "Golden Gear", href: "/gear" },
          { label: guide.shortTitle },
        ]}
      />
      <header className="mt-3 sm:mt-6">
        <p className={kickerClass}>Golden Gear buying guide</p>
        <h1 className="mt-2 text-3xl leading-tight text-[var(--gc-brown-deep)] sm:mt-3 sm:text-5xl">{guide.title}</h1>
        <div className="my-3 h-px w-16 bg-[var(--gc-gold)] sm:my-6" />
        <div className="max-w-2xl space-y-3 text-base leading-6 text-[var(--gc-brown-soft)] sm:space-y-4 sm:text-lg sm:leading-8">
          {guide.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            {products.length} products, checked on <time dateTime={amazonPicksLastChecked}>Dec 8, 2026</time>. No prices are shown.
          </p>
          <AmazonDisclosure />
        </div>
      </header>

      {guide.heroImage ? <ArticleHero image={guide.heroImage} className="mt-6 sm:mt-8" /> : null}

      <TopPicksBox
        heading="Top Picks at a Glance"
        intro="Standout checked products to start with. Each link jumps to its card below."
        picks={topPicks}
      />

      <section aria-labelledby="criteria-heading" className="mt-10 sm:mt-12">
        <h2 id="criteria-heading" className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
          What to look for in a Golden
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <CriteriaList heading="Look for" items={guide.lookFor} />
          <CriteriaList heading="Avoid for a Golden" items={guide.avoid} />
        </div>
      </section>

      <LeoClip path={guide.path} />

      {guide.sections.map((section) => {
        const headingId = `${guide.slug}-${section.id}`;
        return (
          <section key={section.id} aria-labelledby={headingId} className="mt-10 sm:mt-12">
            <h2 id={headingId} className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
              {section.heading}
            </h2>
            {section.intro ? <p className="mt-2 text-base leading-7 text-[var(--gc-brown-soft)]">{section.intro}</p> : null}
            <ul className="mt-4 grid gap-4 lg:grid-cols-2">
              {section.picks.map((entry) => (
                <GuideProductCard key={entry.asin} pick={guidePick(guide, entry.asin)} bestFor={entry.bestFor} />
              ))}
            </ul>
          </section>
        );
      })}

      <FaqList faqs={[...guide.faqs]} />

      <section aria-labelledby="related-heading" className="mt-12">
        <h2 id="related-heading" className="text-2xl text-[var(--gc-brown-deep)]">
          Keep reading
        </h2>
        <ul className="mt-3 space-y-2 text-base leading-7">
          <li>
            <Link href="/gear" className={linkClass}>
              Golden Gear
            </Link>
          </li>
          <li>
            <Link href={AMAZON_PICKS_PATH} className={linkClass}>
              {AMAZON_PICKS_TITLE}
            </Link>
          </li>
          <li>
            <Link href={CHRISTMAS_GIFTS_PATH} className={linkClass}>
              {CHRISTMAS_GIFTS_TITLE}
            </Link>
          </li>
          {guide.slug === "best-vacuums" ? (
            <li>
              <Link href={vacuumGuidePath} className={linkClass}>
                {vacuumGuideTitle}
              </Link>
            </li>
          ) : null}
          {guide.slug === "best-dog-beds" ? (
            <li>
              <Link href={bedGuidePath} className={linkClass}>
                {bedGuideTitle}
              </Link>
            </li>
          ) : null}
          {library.map((article) => (
            <li key={article.slug}>
              <Link href={libraryPath(article.slug)} className={linkClass}>
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm font-semibold tracking-[0.12em] text-[var(--gc-brown-soft)] uppercase">More buying guides</p>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-base leading-7">
          {otherGuides.map((other) => (
            <li key={other.slug}>
              <Link href={other.path} className={linkClass}>
                {other.shortTitle}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ArticleJsonLd
        title={guide.title}
        description={guide.description}
        path={guide.path}
        reviewed={amazonPicksLastChecked}
        image={guide.heroImage?.src}
      />
      <JsonLd data={amazonPicksItemList(products, guide.title)} />
      <JsonLd data={faqLd([...guide.faqs])} />
    </article>
  );
}
