import Link from "next/link";
import { AmazonPicksNav } from "@/components/amazon-picks-nav";
import { AmazonDisclosure } from "@/components/amazon-shop";
import { ArticleJsonLd, Breadcrumbs, FaqList } from "@/components/article-parts";
import { TopPicksBox, type TopPick } from "@/components/amazon-top-picks";
import { HollySprig, Ornament, PineBough, Snowfall, StarDivider } from "@/components/christmas-art";
import { faqLd, JsonLd } from "@/components/json-ld";
import {
  allGiftPicks,
  giftCategories,
  giftPicks,
  leaveOutOfStocking,
} from "@/data/christmas-gifts";
import type { AmazonPick } from "@/data/amazon-picks";
import { amazonPicksLastChecked } from "@/data/amazon-picks";
import {
  AMAZON_AFFILIATE_REL,
  AMAZON_PICKS_PATH,
  AMAZON_PICKS_TITLE,
  CHRISTMAS_GIFTS_PATH,
  CHRISTMAS_GIFTS_TITLE,
  amazonPicksItemList,
  amazonProductUrl,
} from "@/lib/amazon";
import { christmasGiftsFaqs } from "@/data/gear-faqs";
import { LeoClip } from "@/components/leo-clip";
import { pageMetadata } from "@/lib/metadata";

const TITLE = CHRISTMAS_GIFTS_TITLE;

const metaDescription = `${allGiftPicks.length} Christmas gift ideas for Golden Retrievers, from big cozy beds to puzzle stocking stuffers, with sizes for a Golden and safety notes. No prices.`;

export const metadata = pageMetadata({
  title: TITLE,
  description: metaDescription,
  path: CHRISTMAS_GIFTS_PATH,
});

const linkClass =
  "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const topGifts: readonly TopPick[] = [
  { need: "The big gift", product: "EHEYCIGA Dog Bed (XL)", asin: "B0BDLGZCTY" },
  { need: "Stocking stuffer", product: "LUKITO Lick Mat (Large)", asin: "B09FPTDBRZ" },
  { need: "Puzzle gift", product: "Nina Ottosson Dog Brick Puzzle", asin: "B0711Y9XTF" },
  { need: "For the retriever", product: "Chuckit! Ultra Ball (Large)", asin: "B00280MUVM" },
  { need: "Spa day", product: "Coastal Pet Safari Slicker Brush (Large)", asin: "B000YIWVA0" },
  { need: "For a senior", product: "PetSafe Happy Ride Ramp (Extra Long)", asin: "B0016HPTFW" },
].map(({ need, product, asin }) => ({ need, product, href: `#gift-${asin}` }));

if (topGifts.some((item) => !allGiftPicks.some((pick) => `#gift-${pick.asin}` === item.href))) {
  throw new Error("A Top Picks link points at a gift that is not on the checked list.");
}

function GiftCard({ pick }: { pick: AmazonPick }) {
  return (
    <li id={`gift-${pick.asin}`} className="scroll-mt-28 relative flex flex-col overflow-hidden rounded-2xl border border-[#d9c9a8] bg-[#fffdf7] p-5 pt-6 shadow-[0_1px_0_rgba(27,59,43,0.06)]">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#7A1F2B] via-[#D9A441] to-[#1B3B2B]" />
      <h3 title={pick.name} className="text-xl leading-snug text-[#1B3B2B]">
        {pick.displayName}
      </h3>
      <p className="mt-3 text-base leading-7 text-[var(--gc-brown-deep)]">{pick.reason}</p>
      <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
        <span className="font-semibold text-[var(--gc-brown-deep)]">Size for a Golden. </span>
        {pick.sizeForGolden}
      </p>
      {pick.safetyNote ? (
        <p className="mt-3 rounded-xl border border-[#e4d3b0] bg-[#f8f2e7] px-3 py-2 text-sm leading-6 text-[var(--gc-brown-deep)]">
          <span className="font-semibold text-[#7A1F2B]">Note. </span>
          {pick.safetyNote}
        </p>
      ) : null}
      <a
        href={amazonProductUrl(pick.asin)}
        rel={AMAZON_AFFILIATE_REL}
        target="_blank"
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#7A1F2B] px-5 text-sm font-semibold text-[#fcf7ee] no-underline sm:w-fit"
      >
        View on Amazon
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}

export default function ChristmasGiftsPage() {
  const jumps = giftCategories.map(({ id, title }) => ({ id, title }));

  return (
    <article className="mx-auto max-w-5xl px-4 pt-6 sm:px-8 sm:py-12">
      <Breadcrumbs
        currentPath={CHRISTMAS_GIFTS_PATH}
        items={[{ label: "Golden Gear", href: "/gear" }, { label: "Christmas gifts" }]}
      />

      <header className="relative mt-3 overflow-hidden rounded-3xl bg-[#1B3B2B] px-5 pt-14 pb-8 text-[#FCF7EE] sm:mt-6 sm:px-12 sm:pt-16 sm:pb-12">
        <Snowfall className="pointer-events-none absolute inset-0 h-full w-full" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex justify-around px-6 sm:px-24">
          <Ornament className="h-12 w-8 sm:h-16 sm:w-10" />
          <Ornament className="-mt-3 h-12 w-8 sm:h-16 sm:w-10" fill="#D9A441" />
          <Ornament className="h-12 w-8 sm:h-16 sm:w-10" />
          <Ornament className="-mt-3 hidden h-12 w-8 sm:block sm:h-16 sm:w-10" fill="#D9A441" />
          <Ornament className="hidden h-12 w-8 sm:block sm:h-16 sm:w-10" />
        </div>
        <PineBough className="pointer-events-none absolute -bottom-2 -left-4 h-14 w-28 opacity-90 sm:h-20 sm:w-40" />
        <PineBough className="pointer-events-none absolute -right-4 -bottom-2 h-14 w-28 -scale-x-100 opacity-90 sm:h-20 sm:w-40" />
        <div className="relative">
          <p className="text-xs font-semibold tracking-[0.28em] text-[#F0C977] uppercase">Golden Gear · Holiday 2026</p>
          <h1 className="mt-3 text-3xl leading-tight text-[#FCF7EE] sm:text-5xl">{TITLE}</h1>
          <StarDivider className="my-4 h-5 w-48 sm:my-6" />
          <div className="max-w-2xl space-y-3 text-base leading-7 text-[#f1e9d8] sm:space-y-4 sm:text-lg sm:leading-8">
            <p>
              {allGiftPicks.length} gifts in {giftCategories.length} stockings, each one checked on Amazon on{" "}
              <time dateTime={amazonPicksLastChecked}>Dec 8, 2026</time> for a full-size Golden. Every card gives the
              size to buy, why it suits the breed, and a note when one is needed. Prices are not shown.
            </p>
            <p>
              Looking for everyday gear instead? See the{" "}
              <Link href={AMAZON_PICKS_PATH} className="font-semibold text-[#F0C977] underline underline-offset-4">
                {AMAZON_PICKS_TITLE}
              </Link>
              .
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#under-the-tree"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#D9A441] px-6 text-sm font-semibold text-[#1B3B2B] no-underline"
            >
              Start with the big gifts
            </a>
            <a
              href="#left-out-of-the-stocking"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#F0C977] px-6 text-sm font-semibold text-[#F0C977] no-underline"
            >
              What we leave out
            </a>
          </div>
        </div>
      </header>

      <div className="mt-4 rounded-2xl border border-[#d9c9a8] bg-[#fffdf7] px-4 py-3">
        <AmazonDisclosure />
      </div>

      <TopPicksBox
        heading="Top gifts by stocking"
        intro="Standout checked gifts to start with. Each link jumps to its card below. Or use the stocking menu."
        picks={topGifts}
        tone="holiday"
      />

      <LeoClip path="/gear/christmas-gifts" />

      <AmazonPicksNav categories={jumps} />

      {giftCategories.map((category, index) => {
        const picks = giftPicks(category);
        const headingId = `amazon-${category.id}`;
        return (
          <section key={category.id} id={category.id} aria-labelledby={headingId} className="mt-10 scroll-mt-28 sm:mt-14">
            <div className="flex items-start gap-3">
              <HollySprig className="mt-1 h-10 w-14 shrink-0 sm:h-12 sm:w-16" />
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-[#7A1F2B] uppercase">{category.kicker}</p>
                <h2 id={headingId} className="scroll-mt-28 text-2xl text-[#1B3B2B] sm:text-3xl">
                  {category.title}
                </h2>
              </div>
            </div>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--gc-brown-soft)]">{category.intro}</p>
            <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
              {picks.length} {picks.length === 1 ? "gift" : "gifts"}
            </p>
            <ul className="mt-4 grid gap-4 lg:grid-cols-2">
              {picks.map((pick) => (
                <GiftCard key={pick.asin} pick={pick} />
              ))}
            </ul>
            {index < giftCategories.length - 1 ? <StarDivider className="mx-auto mt-10 h-5 w-48 opacity-80" /> : null}
          </section>
        );
      })}

      <section
        id="left-out-of-the-stocking"
        aria-labelledby="left-out-heading"
        className="mt-12 scroll-mt-28 rounded-3xl border-2 border-[#7A1F2B]/50 bg-[#fffdf7] p-5 sm:p-8"
      >
        <p className="text-xs font-semibold tracking-[0.22em] text-[#7A1F2B] uppercase">A note from the stocking</p>
        <h2 id="left-out-heading" className="mt-1 text-2xl text-[#1B3B2B] sm:text-3xl">
          What we leave out of the stocking
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--gc-brown-soft)]">
          A Golden will happily chew anything, and some popular chews crack teeth or cause a blockage. None of these are on
          our list, and we suggest you skip them when you shop:
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {leaveOutOfStocking.map((item) => (
            <li
              key={item}
              className="rounded-full border border-[#7A1F2B]/40 bg-[#f8f2e7] px-4 py-2 text-sm font-semibold text-[#7A1F2B]"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--gc-brown-soft)]">
          If you cannot dent a chew with a fingernail, it can crack a tooth. Read{" "}
          <Link href="/library/bones-and-chews" className={linkClass}>
            the guide to bones and chews
          </Link>
          , and keep the holiday table in mind too:{" "}
          <Link href="/library/holiday-foods" className={linkClass}>
            holiday foods
          </Link>{" "}
          covers what is safe and what is not. This is general information, not veterinary advice. Ask your vet about your
          dog.
        </p>
      </section>

      <div className="mt-10 rounded-2xl border border-[#d9c9a8] bg-[#fffdf7] p-5">
        <AmazonDisclosure />
        <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Prices are not shown, and availability can change on Amazon. These are products, not our own testing.{" "}
          <Link href={AMAZON_PICKS_PATH} className={linkClass}>
            See the {AMAZON_PICKS_TITLE}
          </Link>
          .
        </p>
      </div>

      <FaqList faqs={[...christmasGiftsFaqs]} />

      <ArticleJsonLd
        title={TITLE}
        description={metaDescription}
        path={CHRISTMAS_GIFTS_PATH}
        reviewed={amazonPicksLastChecked}
      />
      <JsonLd data={{ ...amazonPicksItemList(allGiftPicks), name: TITLE }} />
      <JsonLd data={faqLd([...christmasGiftsFaqs])} />
    </article>
  );
}
