import Link from "next/link";
import type { ReactNode } from "react";
import { amazonPickCategories } from "@/data/amazon-picks";
import {
  AMAZON_ASSOCIATE_DISCLOSURE,
  AMAZON_AFFILIATE_REL,
  AMAZON_PICKS_PATH,
  AMAZON_PICKS_TITLE,
  amazonOfferUrl,
  amazonPicksCategoryHref,
  type AmazonSearch,
} from "@/lib/amazon";

const textLinkClass =
  "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

export type AmazonSectionPlacement = {
  /** Article heading this box follows. Empty string means the page renders the box itself. */
  section: string;
  searches: readonly AmazonSearch[];
  /** Category ids on the picks page. Each becomes a link to that category's heading. */
  categories?: readonly string[];
};

export function AmazonDisclosure({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-6 text-[var(--gc-brown-soft)] ${className}`.trim()}>
      {AMAZON_ASSOCIATE_DISCLOSURE} Golden Chronicle may earn a commission if you buy through these links.{" "}
      <Link href="/affiliate-disclosure" className={textLinkClass}>
        Affiliate disclosure
      </Link>
    </p>
  );
}

/**
 * Compact search links for a kind of item the surrounding text already recommends.
 * A search, not a product we have tested, and not a price.
 */
export function AmazonShopBox({
  searches,
  categories = [],
  showPicksLink = false,
  headingLevel = 3,
}: {
  searches: readonly AmazonSearch[];
  categories?: readonly string[];
  showPicksLink?: boolean;
  headingLevel?: 2 | 3;
}) {
  if (searches.length === 0) return null;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const categoryLinks = categories.flatMap((id) => {
    const category = amazonPickCategories.find((item) => item.id === id);
    return category ? [{ id, title: category.title }] : [];
  });

  return (
    <aside className="mt-6 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-4 py-4 print:hidden sm:px-5">
      <Heading className="text-lg text-[var(--gc-brown-deep)]">What we&apos;d buy</Heading>
      <AmazonDisclosure className="mt-2" />
      <ul className="mt-1 divide-y divide-[var(--gc-line)]">
        {searches.map((search) => (
          <li
            key={search.id}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <span className="min-w-0">
              <span className="block font-semibold text-[var(--gc-brown-deep)]">{search.label}</span>
              <span className="mt-0.5 block text-sm leading-6 text-[var(--gc-brown-soft)]">{search.note}</span>
            </span>
            <a
              href={amazonOfferUrl(search)}
              rel={AMAZON_AFFILIATE_REL}
              target="_blank"
              className={`inline-flex min-h-11 shrink-0 items-center text-sm ${textLinkClass}`}
            >
              {search.asin ? "View on Amazon" : "Shop on Amazon"}
              <span className="sr-only">
                {" "}
                for {search.label} (opens in a new tab)
              </span>
            </a>
          </li>
        ))}
      </ul>
      {showPicksLink ? (
        <p className="border-t border-[var(--gc-line)] pt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
          <Link href={AMAZON_PICKS_PATH} className={textLinkClass}>
            {AMAZON_PICKS_TITLE}
          </Link>{" "}
          is the checked list, with the size for a Golden and any safety note.
        </p>
      ) : null}
      {categoryLinks.length > 0 ? (
        <p className="border-t border-[var(--gc-line)] pt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
          More checked products:{" "}
          {categoryLinks.map((category, index) => (
            <span key={category.id}>
              {index > 0 ? <span aria-hidden="true"> · </span> : null}
              <Link href={amazonPicksCategoryHref(category.id)} className={`inline-flex min-h-11 items-center ${textLinkClass}`}>
                {category.title}
              </Link>
            </span>
          ))}
        </p>
      ) : null}
    </aside>
  );
}

/** Boxes keyed by section heading, for `EntryBody`. The first box links to the picks page. */
export function amazonAfterSections(
  placements: readonly AmazonSectionPlacement[] | undefined,
): Record<string, ReactNode> | undefined {
  const blocks = placements?.filter((placement) => placement.section && placement.searches.length > 0);
  if (!blocks || blocks.length === 0) return undefined;
  return Object.fromEntries(
    blocks.map((placement, index) => [
      placement.section,
      <AmazonShopBox
        key={placement.section}
        searches={placement.searches}
        categories={placement.categories}
        showPicksLink={index === 0}
      />,
    ]),
  );
}
