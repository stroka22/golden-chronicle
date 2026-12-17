"use client";

import { useState } from "react";
import Image from "next/image";
import { buttonClass, inputClass, quietButtonClass } from "@/components/ui";
import { checkPrintQuality, printQuality, type PrintCheck } from "@/lib/hardcover/print-quality";
import {
  dollars,
  hardcoverPrice,
  hardcoverQuantity,
  hardcoverSize,
  hardcoverSizes,
  hardcoverTerms,
  type HardcoverSizeId,
} from "@/lib/hardcover/products";
import type { ChroniclePhoto, KeepsakePageDraft } from "@/lib/keepsake/types";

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
  pages = [],
  photos = [],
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
  /** The book's photograph pages as on screen, and the library photos, for the print sharpness check. */
  pages?: KeepsakePageDraft[];
  photos?: ChroniclePhoto[];
  /** The book's page size is Square, which is the shape a printed square book needs. */
  squarePages: boolean;
  dirty: boolean;
  notifyEmail: string;
  onNotifyEmail: (value: string) => void;
  onNotify: (email: string) => void;
}) {
  const [size, setSize] = useState<HardcoverSizeId>("8x8");
  const [quantity, setQuantity] = useState(1);
  const chosen = pageCount ? hardcoverPrice(size, pageCount) : null;
  const sharpness = checkPrintQuality(pages, photos, hardcoverSize(size).edgeInches);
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
          <SizeComparison />
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="sr-only">Hardcover size</legend>
            {hardcoverSizes.map((option) => (
              <label
                key={option.id}
                className={`grid cursor-pointer content-start gap-1 overflow-hidden rounded-2xl border-2 bg-[#fcf7ee] pb-3 text-center has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#143047] ${size === option.id ? "border-[#143047]" : "border-[var(--gc-line)]"}`}
              >
                <input
                  type="radio"
                  name="size"
                  value={option.id}
                  checked={size === option.id}
                  onChange={() => setSize(option.id)}
                  className="sr-only"
                />
                <SizePicture size={option.id} />
                <span className="font-serif text-2xl">{option.short}</span>
                <span className="text-lg font-semibold">{dollars(option.priceCents)}</span>
                <span
                  aria-hidden="true"
                  className={`mx-auto mt-1 inline-flex min-h-6 items-center rounded-full px-3 text-xs font-semibold ${size === option.id ? "bg-[#143047] text-[#fcf7ee]" : "text-[var(--gc-brown-soft)]"}`}
                >
                  {size === option.id ? "✓ Selected" : "Tap to choose"}
                </span>
              </label>
            ))}
          </fieldset>
          <Terms />
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--gc-line)] bg-white px-4 py-3 text-sm">
            <span>
              <span className="block font-semibold">Copies</span>
              <span className="block text-xs text-[var(--gc-brown-soft)]">Extra copies for family, same book and size</span>
            </span>
            <select
              name="quantity"
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
              className="min-h-11 rounded-xl border border-[var(--gc-line)] bg-[#fcf7ee] px-3 text-base"
            >
              {Array.from({ length: hardcoverQuantity.max - hardcoverQuantity.min + 1 }, (_, index) => hardcoverQuantity.min + index).map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </select>
          </label>
          {chosen ? <Estimate price={chosen} quantity={quantity} /> : null}
          <SharpnessNote check={sharpness} sizeLabel={hardcoverSizes.find((item) => item.id === size)?.short ?? ""} photos={photos} />
          {blocker ? (
            <p role="status" className="rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] px-4 py-3 text-sm leading-6">
              {blocker}
            </p>
          ) : null}
          <button type="submit" className={`${buttonClass} w-full sm:w-auto`} disabled={!canOrder}>
            {chosen
              ? `Order ${quantity > 1 ? quantity + " copies of the" : "the"} ${hardcoverSizes.find((item) => item.id === size)?.short} hardcover, ${dollars(chosen.totalCents * quantity)}`
              : "Order the hardcover"}
          </button>
          <p className="text-xs leading-5 text-[var(--gc-brown-soft)]">You will enter your US shipping address on the next page, on Stripe.</p>
        </form>
      ) : (
        <div className="mt-4 grid gap-4">
          <SizeComparison />
          <ul className="grid list-none grid-cols-2 gap-3 p-0" aria-label="Hardcover sizes and prices">
            {hardcoverSizes.map((option) => (
              <li key={option.id} className="grid content-start gap-1 overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] pb-3 text-center">
                <SizePicture size={option.id} />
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
          <SharpnessNote check={sharpness} sizeLabel="8 × 8" photos={photos} />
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

/** Side-by-side drawing of both hardbound sizes next to a phone for scale (sample cover: Barley). */
function SizeComparison() {
  return (
    <figure className="m-0 overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee]">
      <Image
        src="/images/hardcover/size-comparison.webp"
        width={1178}
        height={864}
        sizes="(min-width: 768px) 640px, 100vw"
        alt="Two square sizes, shown next to a phone so you can see the difference: the 8 × 8 inch hardbound book, $49, and the 10.75 × 10.75 inch hardbound book, $69, both with the sample cover Barley."
        className="mx-auto block h-auto w-full sm:max-w-xl"
      />
    </figure>
  );
}

/** One size beside a phone at the same scale. Decorative: the size and price are written under it. */
function SizePicture({ size }: { size: HardcoverSizeId }) {
  return (
    <Image
      src={size === "10x10" ? "/images/hardcover/size-10x10.webp" : "/images/hardcover/size-8x8.webp"}
      width={623}
      height={453}
      sizes="(min-width: 640px) 480px, 45vw"
      alt=""
      className="block h-auto w-full"
    />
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

function Estimate({ price, quantity }: { price: ReturnType<typeof hardcoverPrice>; quantity: number }) {
  return (
    <p className="rounded-2xl bg-[#fcf7ee] px-4 py-3 text-sm leading-6">
      Your book is {price.pageCount} {price.pageCount === 1 ? "page" : "pages"}.{" "}
      {price.extraPages > 0
        ? `That is ${price.extraPages} over ${hardcoverTerms.includedPages}, so ${dollars(price.extraCents)} is added to ${dollars(price.basePriceCents)}. `
        : "No extra-page charge. "}
      {quantity > 1 ? (
        <>
          {dollars(price.totalCents)} a copy × {quantity} copies. <strong>Total {dollars(price.totalCents * quantity)}</strong>, shipping included.
        </>
      ) : (
        <>
          <strong>Total {dollars(price.totalCents)}</strong>, shipping included.
        </>
      )}
    </p>
  );
}

/**
 * Warns, without blocking, when a photograph in the book is small for its printed frame. Uses the
 * width and height stored with each photograph at upload.
 */
function SharpnessNote({ check, sizeLabel, photos }: { check: PrintCheck; sizeLabel: string; photos: ChroniclePhoto[] }) {
  if (check.soft.length === 0 && check.unknown === 0) return null;
  const thumb = (id: string) => {
    const photo = photos.find((item) => item.id === id);
    return photo ? (photo.thumbUrl ?? photo.url) : "";
  };
  const one = check.soft.length === 1;
  return (
    <div role="note" className="rounded-2xl border border-[#E3BD6B] bg-[#fff8e6] px-4 py-3 text-sm leading-6" data-testid="print-sharpness">
      {check.soft.length > 0 ? (
        <>
          <p className="font-semibold">
            {one ? "1 photo" : check.soft.length + " photos"} may print soft at {sizeLabel}
          </p>
          <p className="text-[var(--gc-brown-soft)]">
            {one ? "It is" : "They are"} small for the printed page, so {one ? "it" : "they"} may look blurry. For a sharp print, swap in a larger
            copy (the original from your phone or camera) or leave {one ? "it" : "them"} out. You can still order as it is.
          </p>
          <ul className="mt-3 grid list-none gap-2 p-0">
            {check.soft.slice(0, 8).map((item) => (
              <li key={item.page + "-" + item.photoId} className="flex items-center gap-3">
                {thumb(item.photoId) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb(item.photoId)} alt="" width={44} height={44} className="size-11 shrink-0 rounded-lg object-cover" />
                ) : null}
                <span className="min-w-0">
                  <span className="block font-medium">
                    Page {item.page}
                    {item.caption ? <span className="font-normal text-[var(--gc-brown-soft)]"> · {item.caption}</span> : null}
                  </span>
                  <span className="block text-xs text-[var(--gc-brown-soft)]">
                    About {item.ppi} pixels per inch ({printQuality.idealPpi} is ideal, under {printQuality.warnBelowPpi} can blur)
                  </span>
                </span>
              </li>
            ))}
          </ul>
          {check.soft.length > 8 ? <p className="mt-2 text-xs text-[var(--gc-brown-soft)]">And {check.soft.length - 8} more.</p> : null}
        </>
      ) : null}
      {check.unknown > 0 ? (
        <p className={check.soft.length > 0 ? "mt-3 text-xs text-[var(--gc-brown-soft)]" : "text-[var(--gc-brown-soft)]"}>
          {check.unknown === 1 ? "1 photo was" : check.unknown + " photos were"} added before sizes were recorded, so {check.unknown === 1 ? "it" : "they"}{" "}
          could not be checked for print sharpness.
        </p>
      ) : null}
    </div>
  );
}
