import Link from "next/link";
import { ArticleHero, ArticleJsonLd, Breadcrumbs, FaqList } from "@/components/article-parts";
import { AmazonDisclosure } from "@/components/amazon-shop";
import { faqLd, JsonLd } from "@/components/json-ld";
import { buttonClass, kickerClass } from "@/components/ui";
import { libraryArticles, libraryPath } from "@/content/site-library";
import { amazonPicksLastChecked } from "@/data/amazon-picks";
import { buyingGuides } from "@/data/buying-guides";
import type { ConsensusGuide, ConsensusPick } from "@/data/owner-consensus-types";
import { AMAZON_AFFILIATE_REL, amazonPicksItemList, amazonProductUrl } from "@/lib/amazon";

const linkClass = "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

function BulletList({ items, tone }: { items: readonly string[]; tone: "love" | "watch" }) {
  return (
    <ul className="mt-3 space-y-3 text-base leading-7 text-[var(--gc-brown-deep)]">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className={
              tone === "love"
                ? "mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--gc-gold)]"
                : "mt-2.5 h-2 w-2 shrink-0 rotate-45 border border-[var(--gc-brown-soft)]"
            }
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PickCard({ pick, index, lovesHeading }: { pick: ConsensusPick; index: number; lovesHeading: string }) {
  return (
    <section
      id={pick.id}
      aria-labelledby={"pick-" + pick.id + "-heading"}
      className="scroll-mt-28 rounded-3xl border border-[var(--gc-line)] bg-white/80 p-5 sm:p-8"
    >
      <p className="w-fit rounded-full bg-[var(--gc-background)] px-3 py-1 text-xs font-semibold tracking-[0.08em] text-[var(--gc-accent)] uppercase">
        {String(index + 1)}. {pick.badge}
      </p>
      <h2 id={"pick-" + pick.id + "-heading"} className="mt-3 text-2xl leading-snug text-[var(--gc-brown-deep)] sm:text-3xl">
        {pick.displayName}
      </h2>
      <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]" title={pick.listingTitle}>
        {pick.specNote}
      </p>

      <div className="mt-4 rounded-2xl border-l-4 border-[var(--gc-gold)] bg-[var(--gc-background)] px-4 py-3">
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">The verdict</p>
        <p className="mt-1 text-base leading-7 text-[var(--gc-brown-deep)] sm:text-lg sm:leading-8">{pick.verdict}</p>
      </div>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-xl text-[var(--gc-brown-deep)]">{lovesHeading}</h3>
          <BulletList items={pick.loves} tone="love" />
        </div>
        <div>
          <h3 className="text-xl text-[var(--gc-brown-deep)]">Common complaints to watch for</h3>
          <BulletList items={pick.complaints} tone="watch" />
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-[var(--gc-line)] px-4 py-3">
        <h3 className="text-lg text-[var(--gc-brown-deep)]">Golden coat fit notes</h3>
        <p className="mt-1 text-base leading-7 text-[var(--gc-brown-deep)]">{pick.coatFit}</p>
      </div>

      <p className="mt-4 text-sm leading-6 text-[var(--gc-brown-soft)]">
        <span className="font-semibold text-[var(--gc-brown-deep)]">How strong is the evidence? </span>
        {pick.evidence}
      </p>

      <a
        href={amazonProductUrl(pick.asin)}
        rel={AMAZON_AFFILIATE_REL}
        target="_blank"
        className={buttonClass + " mt-5 w-full no-underline sm:w-fit"}
      >
        View on Amazon
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </section>
  );
}

/** One shared template for every "Golden Owner Consensus" guide under /gear. */
export function OwnerConsensusGuidePage({ guide }: { guide: ConsensusGuide }) {
  const library = guide.libraryLinks.map((slug) => libraryArticles.find((article) => article.slug === slug)!);
  const jsonLdPicks = guide.picks.map((pick) => ({
    asin: pick.asin,
    name: pick.listingTitle,
    sizeForGolden: pick.specNote,
    reason: pick.verdict,
  }));
  const relatedGuides = buyingGuides.filter((item) => guide.relatedGuides.includes(item.slug));

  return (
    <article className="mx-auto max-w-5xl px-4 pt-6 sm:px-8 sm:py-12">
      <Breadcrumbs
        currentPath={guide.path}
        items={[{ label: "Golden Gear", href: "/gear" }, { label: guide.shortTitle }]}
      />
      <header className="mt-3 sm:mt-6">
        <p className={kickerClass}>{guide.kicker}</p>
        <h1 className="mt-2 text-3xl leading-tight text-[var(--gc-brown-deep)] sm:mt-3 sm:text-5xl">{guide.title}</h1>
        <div className="my-3 h-px w-16 bg-[var(--gc-gold)] sm:my-6" />
        <div className="max-w-2xl space-y-3 text-base leading-6 text-[var(--gc-brown-soft)] sm:space-y-4 sm:text-lg sm:leading-8">
          {guide.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Picks checked on <time dateTime={guide.researched}>{guide.researchedLabel}</time>. No prices are shown.
          </p>
          <AmazonDisclosure />
        </div>
      </header>

      {guide.heroImage ? <ArticleHero image={guide.heroImage} className="mt-6 sm:mt-8" /> : null}

      <nav aria-label="Jump to a category" className="mt-6 sm:mt-8">
        <p className="text-sm font-semibold tracking-[0.12em] text-[var(--gc-brown-soft)] uppercase">Jump to category</p>
        <ul className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {guide.picks.map((pick) => (
            <li key={pick.id}>
              <a
                href={"#" + pick.id}
                className="flex min-h-11 items-center justify-center rounded-full border border-[var(--gc-gold)] bg-white/80 px-4 py-2 text-center text-sm font-semibold text-[var(--gc-brown-deep)] no-underline hover:bg-[var(--gc-background)]"
              >
                {pick.pill}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section
        aria-labelledby="method-heading"
        className="mt-8 rounded-3xl border border-[var(--gc-gold)] bg-[var(--gc-background)] p-5 sm:p-8"
      >
        <h2 id="method-heading" className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
          How we researched this
        </h2>
        <div className="mt-3 max-w-3xl space-y-3 text-base leading-7 text-[var(--gc-brown-deep)]">
          {guide.methodParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <details className="mt-3">
          <summary className="min-h-11 cursor-pointer py-2 text-base font-semibold text-[var(--gc-accent)]">Threads and sources we read</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7 text-[var(--gc-brown-deep)]">
            {guide.sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} rel="nofollow noopener noreferrer" target="_blank" className={linkClass}>
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </section>

      {guide.preBuy ? (
        <section aria-labelledby="prebuy-heading" className="mt-6 rounded-3xl border border-[var(--gc-line)] bg-white/80 p-5 sm:p-8">
          <h2 id="prebuy-heading" className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
            {guide.preBuy.heading}
          </h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[var(--gc-brown-deep)]">{guide.preBuy.body}</p>
          <ul className="mt-3 space-y-2 text-base leading-7">
            {guide.preBuy.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="themes-heading" className="mt-10 sm:mt-12">
        <h2 id="themes-heading" className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
          {guide.themesHeading}
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {guide.themes.map((theme) => (
            <li key={theme.heading} className="rounded-2xl border border-[var(--gc-line)] bg-white/80 p-4">
              <h3 className="text-lg text-[var(--gc-brown-deep)]">{theme.heading}</h3>
              <p className="mt-1 text-base leading-7 text-[var(--gc-brown-soft)]">{theme.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 space-y-6 sm:mt-12">
        {guide.picks.map((pick, index) => (
          <PickCard key={pick.id} pick={pick} index={index} lovesHeading={guide.lovesHeading ?? "What owners love"} />
        ))}
      </div>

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
          {guide.extraLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
          {relatedGuides.map((item) => (
            <li key={item.slug}>
              <Link href={item.path} className={linkClass}>
                {item.title}
              </Link>
            </li>
          ))}
          {library.map((article) => (
            <li key={article.slug}>
              <Link href={libraryPath(article.slug)} className={linkClass}>
                {article.title}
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
      <JsonLd data={amazonPicksItemList(jsonLdPicks, guide.title)} />
      <JsonLd data={faqLd([...guide.faqs])} />
    </article>
  );
}
