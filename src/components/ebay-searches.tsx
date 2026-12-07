import Link from "next/link";
import { ebaySearchUrl, type EbaySearch } from "@/lib/ebay";

/**
 * Same relationship as the insurer quote buttons, plus noreferrer, which those
 * buttons already set. `sponsored` is what the click counter looks for.
 */
const affiliateRel = "sponsored nofollow noopener noreferrer";

export function EbaySearches({
  headingId,
  heading,
  intro,
  searches,
}: {
  headingId: string;
  heading: string;
  intro: string;
  searches: readonly EbaySearch[];
}) {
  return (
    <section aria-labelledby={headingId} className="mt-14 print:hidden">
      <h2 id={headingId} className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
        {heading}
      </h2>
      <p className="mt-3 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">{intro}</p>
      <ul className="mt-6 grid max-w-2xl gap-3">
        {searches.map((search) => (
          <li key={search.customId}>
            <a
              href={ebaySearchUrl(search.keywords, search.customId)}
              rel={affiliateRel}
              target="_blank"
              className="block rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
            >
              <span className="block font-serif text-xl text-[var(--gc-accent)]">{search.label}</span>
              <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{search.note}</span>
              <span className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4">
                Search on eBay
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">
        eBay Partner Network: Golden Chronicle may earn a commission if you buy through these links. As an Amazon
        Associate we earn from qualifying purchases. We do not set the price, the seller, or the condition.{" "}
        <Link
          href="/affiliate-disclosure"
          className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
        >
          Affiliate disclosure
        </Link>
      </p>
    </section>
  );
}
