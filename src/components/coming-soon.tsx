import Link from "next/link";

export function ComingSoon({
  kicker = "In preparation",
  title,
  lede,
}: {
  kicker?: string;
  title: string;
  lede: string;
}) {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">
        {kicker}
      </p>
      <h1 className="mt-4 text-4xl text-[var(--gc-brown-deep)] sm:text-5xl">{title}</h1>
      <div className="my-6 h-px w-16 bg-[var(--gc-gold)]" />
      <p className="text-lg leading-8 text-[var(--gc-brown-soft)]">{lede}</p>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        This chapter is still being set. The Golden Registry is open.
      </p>
      <p className="mt-8">
        <Link
          href="/registry"
          className="inline-flex min-h-11 items-center rounded-full bg-[var(--gc-accent)] px-5 text-sm font-semibold text-[var(--gc-surface)] no-underline"
        >
          Visit the registry
        </Link>
      </p>
    </article>
  );
}
