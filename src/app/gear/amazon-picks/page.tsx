import Link from "next/link";
import { Breadcrumbs, PageIntro } from "@/components/article-parts";
import { AmazonDisclosure } from "@/components/amazon-shop";
import { JsonLd } from "@/components/json-ld";
import { buttonClass } from "@/components/ui";
import {
  amazonPickCategories,
  amazonPicksInCategory,
  amazonPicksLastChecked,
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
    "Checked Amazon products for a Golden Retriever household, grouped by job. No prices or star ratings. The list stays empty until each product is verified.",
  path: AMAZON_PICKS_PATH,
});

export default function AmazonPicksPage() {
  const picksInOrder = amazonPickCategories.flatMap((category) => amazonPicksInCategory(category.id));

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
            A checked list of products for a Golden’s household, grouped by what they are for. Each card names the item,
            the size that fits a Golden, and why it is here. Prices and star ratings are not shown.
          </p>
          <p>Nothing is listed until that exact product has been checked. Categories with nothing checked yet are left off this page.</p>
          <AmazonDisclosure />
          <p>
            Last checked:{" "}
            {amazonPicksLastChecked ? (
              <time dateTime={amazonPicksLastChecked}>{formatIsoDate(amazonPicksLastChecked)}</time>
            ) : (
              "no products have been checked yet"
            )}
          </p>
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

      {amazonPickCategories.map((category) => {
        const picks = amazonPicksInCategory(category.id);
        if (picks.length === 0) return null;
        const headingId = `amazon-${category.id}`;
        return (
          <section key={category.id} aria-labelledby={headingId} className="mt-12">
            <h2 id={headingId} className="text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
              {category.title}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {picks.map((pick) => (
                <li key={pick.asin} className="flex flex-col rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5">
                  <h3 className="text-xl text-[var(--gc-brown-deep)]">{pick.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-[var(--gc-brown-deep)]">
                    Size for a Golden: {pick.sizeForGolden}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">{pick.reason}</p>
                  <a
                    href={amazonProductUrl(pick.asin)}
                    rel={AMAZON_AFFILIATE_REL}
                    target="_blank"
                    className={`${buttonClass} mt-4 w-fit no-underline`}
                  >
                    View on Amazon
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <JsonLd data={amazonPicksItemList(picksInOrder)} />
    </article>
  );
}
