"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <article className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-8">
      <h1 className="text-4xl">This page could not be opened.</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--gc-brown-soft)]">
        The press stopped on this sheet. You can try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-[var(--gc-accent)] px-5 text-sm font-semibold text-[var(--gc-surface)]"
      >
        Try again
      </button>
    </article>
  );
}
