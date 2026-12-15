"use client";

import { useState } from "react";
import { buttonClass, inputClass, quietButtonClass } from "@/components/ui";
import {
  dollars,
  hardcoverPrice,
  hardcoverSizes,
  hardcoverTerms,
  type HardcoverSizeId,
} from "@/lib/hardcover/products";

export type HardcoverOffer = {
  /** Ordering is open: the flag is on and Stripe and the database are set up. Otherwise prices show but nothing can be bought. */
  open: boolean;
  /** POST target for checkout; null on the sample page. */
  action: string | null;
};

/**
 * The hardbound book on the keepsake desk. Shows both sizes and prices whether or not ordering is
 * open. While closed, it says plainly that printed books are not open for orders and offers the
 * email note. The price shown is the same one the server charges: size price plus $1 for each page
 * above 40.
 */
export function HardcoverSection({
  offer,
  chronicleId,
  bookId,
  pageCount,
  squarePages,
  dirty,
  notifyEmail,
  onNotifyEmail,
  onNotify,
}: {
  offer: HardcoverOffer;
  chronicleId?: string;
  bookId: string | null;
  /** Pages in the book as it is on screen (title page plus photograph pages), or null when there are none. */
  pageCount: number | null;
  /** The book's page size is Square, which is the shape a printed square book needs. */
  squarePages: boolean;
  dirty: boolean;
  notifyEmail: string;
  onNotifyEmail: (value: string) => void;
  onNotify: (email: string) => void;
}) {
  const [size, setSize] = useState<HardcoverSizeId>("8x8");
  const chosen = pageCount ? hardcoverPrice(size, pageCount) : null;
  const canOrder = offer.open && Boolean(offer.action && chronicleId && bookId) && !dirty && squarePages && pageCount !== null;
  const blocker = !offer.open
    ? null
    : !bookId
      ? "Save your book first, then order the hardcover."
      : dirty
        ? "Save your changes first so the printed book matches this one."
        : !squarePages
          ? "Hardcover books are square. Change this book's page size to Square, save it, then order."
          : pageCount === null
            ? "Add at least one photograph page to order."
            : null;

  return (
    <section className="rounded-3xl border border-[var(--gc-line)] bg-white/75 p-5" aria-labelledby="hardcover-heading">
      <p className="text-xs font-semibold tracking-[0.22em] text-[var(--gc-accent)] uppercase">
        {offer.open ? "Hardcover" : "Hardcover: not open yet"}
      </p>
      <h2 id="hardcover-heading" className="mt-2 text-2xl">
        A printed, hardbound copy
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">
        {offer.open
          ? "Your book, printed and bound, shipped to your door."
          : "Printed books are not open for orders yet, so nothing can be bought today. These are the planned sizes and prices."}
      </p>

      {canOrder || (offer.open && blocker) ? (
        <form method="post" action={offer.action ?? undefined} className="mt-4 grid gap-4">
          <input type="hidden" name="chronicleId" value={chronicleId ?? ""} />
          <input type="hidden" name="bookId" value={bookId ?? ""} />
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="sr-only">Hardcover size</legend>
            {hardcoverSizes.map((option) => (
              <label
                key={option.id}
                className={`grid min-h-24 cursor-pointer content-center gap-1 rounded-2xl border-2 px-4 py-3 text-center ${size === option.id ? "border-[#143047] bg-[#fcf7ee]" : "border-[var(--gc-line)] bg-white"}`}
              >
                <input
                  type="radio"
                  name="size"
                  value={option.id}
                  checked={size === option.id}
                  onChange={() => setSize(option.id)}
                  className="sr-only"
                />
                <span className="font-serif text-2xl">{option.short}</span>
                <span className="text-lg font-semibold">{dollars(option.priceCents)}</span>
              </label>
            ))}
          </fieldset>
          <Terms />
          {chosen ? <Estimate price={chosen} /> : null}
          {blocker ? (
            <p role="status" className="rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] px-4 py-3 text-sm leading-6">
              {blocker}
            </p>
          ) : null}
          <button type="submit" className={`${buttonClass} w-full sm:w-auto`} disabled={!canOrder}>
            {chosen ? `Order the ${hardcoverSizes.find((item) => item.id === size)?.short} hardcover, ${dollars(chosen.totalCents)}` : "Order the hardcover"}
          </button>
          <p className="text-xs leading-5 text-[var(--gc-brown-soft)]">You will enter your US shipping address on the next page, on Stripe.</p>
        </form>
      ) : (
        <div className="mt-4 grid gap-4">
          <ul className="grid list-none grid-cols-2 gap-3 p-0" aria-label="Hardcover sizes and prices">
            {hardcoverSizes.map((option) => (
              <li key={option.id} className="grid min-h-24 content-center gap-1 rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] px-4 py-3 text-center">
                <span className="font-serif text-2xl">{option.short}</span>
                <span className="text-lg font-semibold">{dollars(option.priceCents)}</span>
              </li>
            ))}
          </ul>
          <Terms />
          {pageCount ? (
            <p className="text-sm leading-6">
              Your book is {pageCount} {pageCount === 1 ? "page" : "pages"}:{" "}
              {hardcoverSizes
                .map((option) => option.short + " would be " + dollars(hardcoverPrice(option.id, pageCount).totalCents))
                .join(", ")}
              .
            </p>
          ) : null}
        </div>
      )}

      {!offer.open ? (
        <>
          <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">
            Leave an email if you want a note when printed books open. Nothing is sent today.
          </p>
          <form
            className="mt-3 flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              onNotify(String(data.get("notify_email") ?? ""));
            }}
          >
            <label className="sr-only" htmlFor="notify_email">
              Email for the hardcover note
            </label>
            <input
              id="notify_email"
              name="notify_email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={notifyEmail}
              onChange={(event) => onNotifyEmail(event.target.value)}
              className={inputClass}
            />
            <button type="submit" className={quietButtonClass}>
              Note my interest
            </button>
          </form>
        </>
      ) : null}
    </section>
  );
}

function Terms() {
  return (
    <ul className="grid list-none gap-2 p-0 text-sm leading-6">
      {[
        `Up to ${hardcoverTerms.includedPages} pages included`,
        `Each extra page is ${dollars(hardcoverTerms.extraPageCents)}`,
        hardcoverTerms.shipping,
      ].map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 size-2 shrink-0 rotate-45 bg-[#E3BD6B]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Estimate({ price }: { price: ReturnType<typeof hardcoverPrice> }) {
  return (
    <p className="rounded-2xl bg-[#fcf7ee] px-4 py-3 text-sm leading-6">
      Your book is {price.pageCount} {price.pageCount === 1 ? "page" : "pages"}.{" "}
      {price.extraPages > 0
        ? `That is ${price.extraPages} over ${hardcoverTerms.includedPages}, so ${dollars(price.extraCents)} is added to ${dollars(price.basePriceCents)}. `
        : "No extra-page charge. "}
      <strong>Total {dollars(price.totalCents)}</strong>, shipping included.
    </p>
  );
}
