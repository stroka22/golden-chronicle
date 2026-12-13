import Link from "next/link";
import { guidesIn, type Guide } from "@/content/guides";
import { historyPages, historyPath } from "@/content/history";

const textLinkClass = "font-semibold text-[var(--gc-accent)] underline underline-offset-4";

/** How-to and choosing guides that stay in another section and should point at the history hub. */
const breedHistorySlugs = new Set([
  "akc-registration",
  "grca-code-of-ethics",
  "what-a-parent-club-does",
  "grca-care",
  "finding-a-golden-in-the-uk",
  "finding-a-golden-in-canada",
  "golden-vs-flat-coated",
  "hunting",
  "hunt-tests",
  "conformation-for-pet-owners",
  "guide-dogs",
  "obedience",
  "tracking",
  "search-and-rescue",
]);

function chapterNeighbors(href: string) {
  const index = historyPages.findIndex((page) => historyPath(page.slug) === href);
  if (index < 0) return { previous: null, next: null };
  const previous = index > 0 ? historyPages[index - 1] : null;
  const next = index < historyPages.length - 1 ? historyPages[index + 1] : null;
  return { previous, next };
}

export function BreedHistoryLink({ slug }: { slug: string }) {
  if (!breedHistorySlugs.has(slug)) return null;
  return (
    <aside className="mt-14 print:hidden">
      <h2 className="text-2xl">Breed history</h2>
      <Link
        href="/history"
        className="mt-4 block rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
      >
        <span className="block font-serif text-xl text-[var(--gc-accent)]">History & Heritage</span>
        <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">
          How the Golden began at Guisachan, and the clubs, colors, and dogs that followed.
        </span>
      </Link>
    </aside>
  );
}

export function HistoryMore({ href, guide }: { href: string; guide: Guide | undefined }) {
  const { previous, next } = chapterNeighbors(href);
  const taken = new Set([href, previous ? historyPath(previous.slug) : "", next ? historyPath(next.slug) : ""]);
  const related =
    guide?.section === "history"
      ? guidesIn("history", guide.subgroup)
          .filter((item) => !taken.has(item.href))
          .slice(0, 4)
      : [];
  if (!previous && !next && related.length === 0) return null;

  return (
    <nav aria-labelledby="more-history-heading" className="mt-14 print:hidden">
      <h2 id="more-history-heading" className="text-2xl">
        More from History & Heritage
      </h2>
      {previous || next ? (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {previous ? (
            <li>
              <Link href={historyPath(previous.slug)} className="block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]">
                <span className="block text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">Previous</span>
                <span className="mt-1 block font-serif text-xl text-[var(--gc-accent)]">{previous.title}</span>
              </Link>
            </li>
          ) : null}
          {next ? (
            <li>
              <Link href={historyPath(next.slug)} className="block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]">
                <span className="block text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">Next</span>
                <span className="mt-1 block font-serif text-xl text-[var(--gc-accent)]">{next.title}</span>
              </Link>
            </li>
          ) : null}
        </ul>
      ) : null}
      {related.length > 0 ? (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {related.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]">
                <span className="block font-serif text-xl text-[var(--gc-accent)]">{item.title}</span>
                <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{item.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-4 text-sm leading-6 text-[var(--gc-brown-soft)]">
        <Link href="/history" className={`inline-flex min-h-11 items-center ${textLinkClass}`}>
          All history
        </Link>
      </p>
    </nav>
  );
}
