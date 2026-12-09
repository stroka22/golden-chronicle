import Link from "next/link";
import { AmazonPicksNav } from "@/components/amazon-picks-nav";
import { Breadcrumbs } from "@/components/article-parts";
import { AmazonDisclosure } from "@/components/amazon-shop";
import { JsonLd } from "@/components/json-ld";
import { HollySprig, PineBough } from "@/components/christmas-art";
import { buttonClass, kickerClass } from "@/components/ui";
import {
  amazonPickCategories,
  amazonPicks,
  amazonPicksInCategory,
  amazonPicksLastChecked,
  type AmazonPick,
} from "@/data/amazon-picks";
import {
  AMAZON_AFFILIATE_REL,
  AMAZON_PICKS_PATH,
  AMAZON_PICKS_TITLE,
  CHRISTMAS_GIFTS_PATH,
  CHRISTMAS_GIFTS_TITLE,
  amazonPicksItemList,
  amazonProductUrl,
} from "@/lib/amazon";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: AMAZON_PICKS_TITLE,
  description:
    "The best-selling Amazon products for Golden Retrievers: 67 products checked on December 8, 2026. Sizes, why each one suits the breed, and safety notes. No prices. Ratings are the figures from that day.",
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
    <article className="mx-auto max-w-5xl px-4 pt-6 sm:px-8 sm:py-12">
      <Breadcrumbs
        currentPath={AMAZON_PICKS_PATH}
        items={[
          { label: "Golden Gear", href: "/gear" },
          { label: "Best-selling Amazon products" },
        ]}
      />
      <header className="mt-3 sm:mt-6">
        <p className={kickerClass}>Golden Gear</p>
        <h1 className="mt-2 text-3xl leading-tight text-[var(--gc-brown-deep)] sm:mt-3 sm:text-5xl">
          {AMAZON_PICKS_TITLE}
        </h1>
        <div className="my-3 h-px w-16 bg-[var(--gc-gold)] sm:my-6" />
        <div className="max-w-2xl space-y-3 text-base leading-6 text-[var(--gc-brown-soft)] sm:space-y-4 sm:text-lg sm:leading-8">
          <p>
            {amazonPicks.length} products, grouped by what a Golden’s household uses them for. Each card has the size
            that fits a Golden, why it suits the breed, and a note when one is needed.
          </p>
          <p>
            These are the best-selling Amazon products for Golden Retrievers in each category, checked on{" "}
            <time dateTime={amazonPicksLastChecked}>Dec 8, 2026</time>, with products vets warn against for Goldens left
            out. Prices are not shown. A rating is the figure Amazon showed that day, not a live score.
          </p>
          <AmazonDisclosure />
        </div>
      </header>

      <Link
        href={CHRISTMAS_GIFTS_PATH}
        className="relative mt-5 flex items-center gap-4 overflow-hidden rounded-2xl bg-[#1B3B2B] px-5 py-4 text-[#FCF7EE] no-underline sm:mt-6 sm:px-8"
      >
        <HollySprig onDark className="h-10 w-14 shrink-0" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold tracking-[0.22em] text-[#F0C977] uppercase">Holiday 2026</span>
          <span className="mt-1 block font-serif text-lg leading-snug sm:text-xl">{CHRISTMAS_GIFTS_TITLE}</span>
          <span className="mt-1 block text-sm leading-6 text-[#f1e9d8]">Gift ideas by stocking, from puzzles to cozy beds.</span>
        </span>
        <span className="hidden shrink-0 rounded-full bg-[#D9A441] px-5 py-3 text-sm font-semibold text-[#1B3B2B] sm:inline-flex">See the gifts</span>
        <PineBough className="pointer-events-none absolute -right-3 -bottom-3 h-12 w-24 -scale-x-100 opacity-50" />
      </Link>

      <AmazonPicksNav categories={populated.map(({ id, title }) => ({ id, title }))} />

      {populated.map((category) => {
        const picks = amazonPicksInCategory(category.id);
        const headingId = `amazon-${category.id}`;
        return (
          <section key={category.id} aria-labelledby={headingId} className="mt-10 sm:mt-12">
            <h2 id={headingId} className="scroll-mt-28 text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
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
