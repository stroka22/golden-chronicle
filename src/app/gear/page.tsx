import Link from "next/link";
import { AmazonShopBox } from "@/components/amazon-shop";
import { ComingSoon } from "@/components/coming-soon";
import { EbaySearches } from "@/components/ebay-searches";
import { amazonFootSearches } from "@/content/amazon-searches";
import { gearEbaySearches } from "@/content/ebay-searches";
import { AMAZON_PICKS_PATH } from "@/lib/amazon";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Golden Gear",
  description:
    "eBay and Amazon searches for dog gear, while a short list of products we actually use with Golden Retrievers is still being written. Affiliate links are disclosed.",
  path: "/gear",
});

export default function GearPage() {
  return (
    <ComingSoon
      kicker="Coming soon"
      title="Golden Gear"
      lede="Golden Gear will be a short, honest list of products we actually use, from brushes to beds, each with a plain note on why it earned its place. That list is not written yet. The searches below are a way to look for used and hard-to-find gear. A search is not an endorsement, and a commission will never decide what makes the list."
      secondaryLink={{ href: "/library", label: "Browse the Library" }}
      below={
        <>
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
        to see how product links are handled. Specific products, once each one is checked, are on{" "}
        <Link
          href={AMAZON_PICKS_PATH}
          className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
        >
          Best Amazon picks
        </Link>
        .
      </p>
    </ComingSoon>
  );
}
