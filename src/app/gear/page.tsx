import Link from "next/link";
import { AmazonShopBox } from "@/components/amazon-shop";
import { HubBreadcrumbJsonLd } from "@/components/json-ld";
import { ComingSoon } from "@/components/coming-soon";
import { EbaySearches } from "@/components/ebay-searches";
import { amazonFootSearches } from "@/content/amazon-searches";
import { gearEbaySearches } from "@/content/ebay-searches";
import { HollySprig } from "@/components/christmas-art";
import { buyingGuides, guideProducts } from "@/data/buying-guides";
import { ownerConsensusGuides } from "@/data/owner-consensus-guides";
import { AMAZON_PICKS_PATH, AMAZON_PICKS_TITLE, CHRISTMAS_GIFTS_PATH, CHRISTMAS_GIFTS_TITLE } from "@/lib/amazon";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Golden Retriever Gear: Best Products to Buy",
  description:
    "A Golden Retriever buying hub: five category buying guides, the best Amazon products for Golden Retrievers and the best Christmas gifts, curated by breed fit, size, and safety, plus eBay searches for used gear. No prices. Affiliate links are disclosed.",
  path: "/gear",
});

export default function GearPage() {
  return (
    <ComingSoon
      kicker="Golden Gear"
      title="Golden Gear"
      lede="Your Golden Retriever buying hub. Start with the best Amazon products for Golden Retrievers, curated by breed fit, size, and safety, or the best Christmas gifts below. The eBay searches further down look for used and hard-to-find gear. Our lists are curated, not lab-tested, and a commission will never decide what makes a list."
      note="Every product page shows no prices, and a rating is only the figure from the day we checked."
      secondaryLink={{ href: "/library", label: "Browse the Library" }}
      below={
        <>
          <ul className="grid gap-4 sm:grid-cols-2">
            <li>
              <Link
                href={AMAZON_PICKS_PATH}
                className="flex h-full flex-col rounded-2xl border border-[var(--gc-line)] bg-white/80 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">Checked list</span>
                <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">{AMAZON_PICKS_TITLE}</span>
                <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">67 products in 12 categories: beds, crates, grooming, chews, harnesses and more, each with the size for a Golden and a safety note where needed.</span>
              </Link>
            </li>
            <li>
              <Link
                href={CHRISTMAS_GIFTS_PATH}
                className="flex h-full flex-col rounded-2xl border border-[#1B3B2B] bg-[#1B3B2B] p-5 text-[#FCF7EE] no-underline"
              >
                <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#F0C977] uppercase">
                  <HollySprig onDark className="h-6 w-8" /> Holiday 2026
                </span>
                <span className="mt-2 font-serif text-2xl">{CHRISTMAS_GIFTS_TITLE}</span>
                <span className="mt-2 text-sm leading-6 text-[#f1e9d8]">Gifts by stocking: cozy beds, puzzles, fetch toys, grooming, puppy and senior picks.</span>
              </Link>
            </li>
          </ul>
          <section aria-labelledby="buying-guides-heading" className="mt-10">
            <h2 id="buying-guides-heading" className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
              Category Buying Guides
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[var(--gc-brown-soft)]">
              Focused guides for the gear a Golden’s household buys most: what to look for, what to avoid, and the checked products that fit.
            </p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {buyingGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={guide.path}
                    className="flex h-full flex-col rounded-2xl border border-[var(--gc-line)] bg-white/80 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
                  >
                    <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                      {guideProducts(guide).length} checked products
                    </span>
                    <span className="mt-2 font-serif text-2xl leading-snug text-[var(--gc-brown-deep)]">{guide.title}</span>
                    <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">{guide.cardBlurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="owner-consensus-heading" className="mt-10">
            <h2 id="owner-consensus-heading" className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
              Golden Owner Consensus
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[var(--gc-brown-soft)]">
              What Golden owners keep recommending, and complaining about, pulled together from owner communities and maker specs. Not
              lab testing.
            </p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {ownerConsensusGuides.map((guide) => (
                <li key={guide.path}>
                  <Link
                    href={guide.path}
                    className="flex h-full flex-col rounded-2xl border border-[var(--gc-gold)] bg-white/80 p-5 text-inherit no-underline hover:bg-[var(--gc-background)]"
                  >
                    <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                      {guide.pickCount} owner-consensus picks
                    </span>
                    <span className="mt-2 font-serif text-2xl leading-snug text-[var(--gc-brown-deep)]">{guide.title}</span>
                    <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">{guide.blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <EbaySearches
            headingId="used-gear-heading"
            heading="Used and hard-to-find gear"
            intro="These open eBay searches for kinds of gear a Golden’s household often needs. They are searches, not specific listings, because listings expire. We have not tested the items that come up."
            searches={gearEbaySearches}
          />
          <AmazonShopBox searches={amazonFootSearches("/gear")} showPicksLink headingLevel={2} />
        </>
      }
    >
      <p>
        Read our{" "}
        <Link
          href="/affiliate-disclosure"
          className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
        >
          affiliate disclosure
        </Link>{" "}
        to see how product links are handled. Specific checked products are on{" "}
        <Link
          href={AMAZON_PICKS_PATH}
          className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
        >
          {AMAZON_PICKS_TITLE}
        </Link>
        .
      </p>
      <HubBreadcrumbJsonLd name="Golden Gear" path="/gear" />
    </ComingSoon>
  );
}
