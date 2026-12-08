import Link from "next/link";
import { Breadcrumbs, PageIntro } from "@/components/article-parts";
import { AmazonDisclosure } from "@/components/amazon-shop";
import { JsonLd } from "@/components/json-ld";
import { buttonClass } from "@/components/ui";
import {
  amazonPickCategories,
  amazonPicks,
  amazonPicksInCategory,
  amazonPicksLastChecked,
  type AmazonPick,
} from "@/data/amazon-picks";
import { formatIsoDate } from "@/lib/dates";
import {
  AMAZON_AFFILIATE_REL,
  AMAZON_PICKS_PATH,
  AMAZON_PICKS_TITLE,
  amazonPicksItemList,
  amazonProductUrl,
} from "@/lib/amazon";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: AMAZON_PICKS_TITLE,
  description:
    "67 Amazon products checked for a Golden Retriever on December 8, 2026. Sizes, why each one suits the breed, and safety notes. No prices. Ratings are the figures from that day.",
  path: AMAZON_PICKS_PATH,
});

function ProductCard({ pick }: { pick: AmazonPick }) {
  return (
    <li className="flex flex-col rounded-2xl border border-[var(--gc-line)] bg-white/80 p-5">
      <h3 title={pick.name} className="text-xl leading-snug text-[var(--gc-brown-deep)]">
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
      <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
        {pick.rating} out of 5, {pick.reviewCount} reviews, as of{" "}
        <time dateTime={amazonPicksLastChecked}>Dec 8, 2026</time>
      </p>
      <a
        href={amazonProductUrl(pick.asin)}
        rel={AMAZON_AFFILIATE_REL}
        target="_blank"
        className={`${buttonClass} mt-4 w-full no-underline sm:w-fit`}
      >
        View on Amazon
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}

export default function AmazonPicksPage() {
  const populated = amazonPickCategories.filter((category) => amazonPicksInCategory(category.id).length > 0);

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <Breadcrumbs
        currentPath={AMAZON_PICKS_PATH}
        items={[
          { label: "Golden Gear", href: "/gear" },
          { label: "Best Amazon picks" },
        ]}
      />
      <div className="mt-6">
        <PageIntro kicker="Golden Gear" title={AMAZON_PICKS_TITLE}>
          <p>
            {amazonPicks.length} products checked on Amazon on{" "}
            <time dateTime={amazonPicksLastChecked}>{formatIsoDate(amazonPicksLastChecked)}</time>, grouped by what a
            Golden’s household uses them for. Each card has the size that fits a Golden, why it suits the breed, and a
            note when the listing needs one.
          </p>
          <p>
            Prices are not shown. A rating is the figure the product page showed on that date, not a live score. This is
            not the short list of products we use at home. That list is still unwritten.
          </p>
          <AmazonDisclosure />
          <p>
            <Link
              href="/gear"
              className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
            >
              Back to Golden Gear
            </Link>
          </p>
        </PageIntro>
      </div>

      <nav
        aria-label="Product categories"
        className="sticky top-0 z-20 -mx-4 mt-8 border-y border-[var(--gc-line)] bg-[var(--gc-background)]/95 px-4 py-3 backdrop-blur-sm sm:-mx-8 sm:px-8"
      >
        <ul className="flex gap-2 overflow-x-auto">
          {populated.map((category) => (
            <li key={category.id} className="shrink-0">
              <a
                href={`#amazon-${category.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] bg-white/80 px-4 text-sm font-semibold whitespace-nowrap text-[var(--gc-accent)] no-underline hover:border-[var(--gc-gold)]"
              >
                {category.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {populated.map((category) => {
        const picks = amazonPicksInCategory(category.id);
        const headingId = `amazon-${category.id}`;
        return (
          <section key={category.id} aria-labelledby={headingId} className="mt-12 scroll-mt-24">
            <h2 id={headingId} className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
              {category.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
              {picks.length} {picks.length === 1 ? "product" : "products"}
            </p>
            <ul className="mt-4 grid gap-4 lg:grid-cols-2">
              {picks.map((pick) => (
                <ProductCard key={`${pick.asin}-${pick.name}`} pick={pick} />
              ))}
            </ul>
          </section>
        );
      })}

      <JsonLd data={amazonPicksItemList(amazonPicks)} />
    </article>
  );
}
