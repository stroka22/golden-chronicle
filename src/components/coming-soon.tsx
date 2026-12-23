import Link from "next/link";
import type { ReactNode } from "react";
import { quietButtonClass } from "@/components/ui";

export function ComingSoon({
  kicker = "In preparation",
  title,
  lede,
  secondaryLink,
  note,
  children,
  below,
}: {
  kicker?: string;
  title: string;
  lede: string;
  secondaryLink?: { href: string; label: string };
  note?: string;
  children?: ReactNode;
  /** Sits after the actions, outside the lede color. Used for labelled affiliate searches. */
  below?: ReactNode;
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
        {note ?? "This chapter is still being set. The Golden Registry is open."}
      </p>
      {children ? <div className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">{children}</div> : null}
      <p className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/registry"
          className="inline-flex min-h-11 items-center rounded-full bg-[var(--gc-accent)] px-5 text-sm font-semibold text-[var(--gc-surface)] no-underline"
        >
          Visit the registry
        </Link>
        {secondaryLink ? (
          <Link href={secondaryLink.href} className={`${quietButtonClass} no-underline`}>
            {secondaryLink.label}
          </Link>
        ) : null}
      </p>
      {below}
    </article>
  );
}
