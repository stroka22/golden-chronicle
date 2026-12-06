import Link from "next/link";

export default function NotFound() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-8">
      <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Not in the ledger</p>
      <h1 className="mt-4 text-4xl">This page is not part of the Chronicle.</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        The address may be private, mistyped, or not yet set.
      </p>
      <p className="mt-8">
        <Link href="/registry" className="font-semibold text-[var(--gc-accent)] underline-offset-4 hover:underline">
          Return to the registry
        </Link>
      </p>
    </article>
  );
}
