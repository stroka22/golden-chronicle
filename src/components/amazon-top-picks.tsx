import Link from "next/link";

export type TopPick = {
  /** The need or the stocking this pick answers, such as "A bed". */
  need: string;
  /** The checked product's card heading. */
  product: string;
  /** In-page anchor to the product card, such as `#pick-B0BDLGZCTY`. */
  href: string;
};

/**
 * A short, scannable quick-jump box of standout checked products. Each link
 * jumps to that product's card on the same page. No prices, no ratings.
 */
export function TopPicksBox({
  heading,
  intro,
  picks,
  tone = "default",
}: {
  heading: string;
  intro: string;
  picks: readonly TopPick[];
  tone?: "default" | "holiday";
}) {
  const holiday = tone === "holiday";
  return (
    <aside
      aria-labelledby="top-picks-heading"
      className={`mt-6 rounded-2xl border px-4 py-4 sm:px-6 sm:py-5 ${
        holiday ? "border-[#d9c9a8] bg-[#fffdf7]" : "border-[var(--gc-line)] bg-white/80"
      }`}
    >
      <h2 id="top-picks-heading" className="text-xl text-[var(--gc-brown-deep)] sm:text-2xl">
        {heading}
      </h2>
      <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">{intro}</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {picks.map((pick) => (
          <li key={pick.href}>
            <Link
              href={pick.href}
              className="flex min-h-11 flex-col justify-center rounded-xl border border-[var(--gc-line)] bg-[var(--gc-background)] px-3 py-2 text-inherit no-underline hover:border-[var(--gc-gold)]"
            >
              <span className="text-xs font-semibold tracking-[0.12em] text-[var(--gc-brown-soft)] uppercase">{pick.need}</span>
              <span className="text-base leading-snug font-semibold text-[var(--gc-accent)]">{pick.product}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
