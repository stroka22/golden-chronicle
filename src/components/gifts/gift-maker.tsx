"use client";

import { useState } from "react";
import { calendarImageOrder, calendarSlots, giftOpenPath, giftProducts, zazzleCreateUrl, zazzlePreviewUrl } from "@/lib/gifts/zazzle";

export type GiftPickerPhoto = {
  id: string;
  /** Small copy shown in the picker grid. */
  thumb: string;
  /** The photograph URL Zazzle's preview service reads (a signed thumbnail or full photo on an allowed host). */
  preview: string | null;
  caption: string | null;
  isCover: boolean;
};

/**
 * "Make gifts": pick one Chronicle photograph, then tap a product to open it on Zazzle with that photo.
 * Each product is a plain link to our own route, which signs the photo and redirects to Zazzle, so it
 * opens in a new tab even before JavaScript loads.
 */
export function GiftMaker({
  chronicleId,
  name,
  photos,
  sample = false,
}: {
  chronicleId: string;
  name: string;
  photos: GiftPickerPhoto[];
  /** Dev sample only: links go straight to Zazzle with the sample photo's public URL. */
  sample?: boolean;
}) {
  const cover = photos.find((photo) => photo.isCover) ?? photos[0] ?? null;
  const [chosenId, setChosenId] = useState<string | null>(cover?.id ?? null);
  const chosen = photos.find((photo) => photo.id === chosenId) ?? cover;
  const calendarPreviewPhotos = chosen ? calendarImageOrder(calendarSlots(photos, chosen.id).map((photo) => photo.preview ?? "")) : [];

  if (photos.length === 0 || !chosen) {
    return (
      <p className="mt-6 rounded-2xl border border-[var(--gc-line)] bg-white/75 px-4 py-3 text-sm leading-6">
        Add a photo to {name}&apos;s Chronicle first, then come back to make gifts.
      </p>
    );
  }

  return (
    <div className="mt-8 grid gap-8">
      <section aria-labelledby="gift-photo-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="gift-photo-heading" className="text-2xl">
            1. Choose a photo
          </h2>
          <p className="text-sm text-[var(--gc-brown-soft)]" aria-live="polite">
            {photos.length} {photos.length === 1 ? "photo" : "photos"}
          </p>
        </div>
        <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Tap a photo to use it. The calendar uses it for the cover and fills the months from the rest of the Chronicle.
        </p>
        <div
          role="radiogroup"
          aria-labelledby="gift-photo-heading"
          className="mt-4 grid max-h-[26rem] grid-cols-3 gap-1.5 overflow-y-auto rounded-2xl border border-[var(--gc-line)] bg-white/60 p-1.5 sm:grid-cols-4 md:grid-cols-5"
        >
          {photos.map((photo) => {
            const on = photo.id === chosen.id;
            return (
              <button
                key={photo.id}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={(photo.caption ? photo.caption : "Photo") + (photo.isCover ? ", main photo" : "")}
                onClick={() => setChosenId(photo.id)}
                className={
                  "relative block aspect-square w-full overflow-hidden rounded-lg bg-[#EFE4D2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2C3F] " +
                  (on ? "ring-4 ring-[#1F3D2E]" : "")
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.thumb}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={"h-full w-full object-cover transition duration-200 " + (on ? "" : "opacity-80")}
                />
                {on ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full border-2 border-white bg-[#1F3D2E] text-xs font-bold text-white"
                  >
                    ✓
                  </span>
                ) : null}
                {photo.isCover ? (
                  <span className="absolute bottom-1 left-1 rounded-full bg-[#fcf7ee]/90 px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-wide text-[#1F3D2E] uppercase">
                    Main
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="gift-product-heading">
        <h2 id="gift-product-heading" className="text-2xl">
          2. Pick a gift
        </h2>
        <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Each gift opens on Zazzle with your photo in place.
        </p>
        <ul className="mt-4 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3">
          {giftProducts.map((product) => {
            const previewImages =
              product.slots === 13 ? calendarPreviewPhotos : chosen.preview ? [chosen.preview] : [];
            const preview =
              previewImages.length > 0 && previewImages.every((url) => url.length > 0)
                ? zazzlePreviewUrl(product, previewImages, 512)
                : null;
            const href = sample
              ? zazzleCreateUrl(product, product.slots === 13 ? calendarPreviewPhotos : chosen.preview ? [chosen.preview] : [])
              : giftOpenPath(chronicleId, product.id, chosen.id);
            return (
              <li key={product.id} className="min-w-0">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-white no-underline transition-colors hover:border-[#C4922A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2C3F]"
                >
                  <span className="relative block aspect-square w-full bg-[#F8F2E7]">
                    {preview ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={preview} alt={product.name + " with the chosen photo"} loading="lazy" decoding="async" className="h-full w-full object-contain" />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={chosen.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
                    )}
                  </span>
                  <span className="flex flex-1 flex-col gap-1 p-3">
                    <span className="font-serif text-lg leading-6 text-[var(--gc-brown-deep)]">{product.name}</span>
                    <span className="text-xs leading-5 text-[var(--gc-brown-soft)]">{product.note}</span>
                    <span className="mt-auto pt-2 text-sm font-semibold text-[#1F3D2E] group-hover:text-[#8E2C3F]">
                      Opens on Zazzle <span aria-hidden="true">↗</span>
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] px-4 py-3 text-sm leading-6 text-[var(--gc-brown-deep)]">
          <p className="font-semibold">Want to move or resize your photo?</p>
          <p className="mt-1">
            On the Zazzle product page, click <span className="font-semibold">Personalize this design</span>. Then click the photo and drag it to move it, or use <span className="font-semibold">Crop</span>, <span className="font-semibold">Fit</span> (shows the whole photo) and <span className="font-semibold">Fill</span>. On the calendar, pick the cover or a month on the right to adjust that photo.
          </p>
        </div>
        <p className="mt-3 text-xs leading-5 text-[var(--gc-brown-soft)]">
          Zazzle makes, ships and handles orders and payments for these gifts. Golden Chronicle may earn a commission on purchases.
        </p>
      </section>
    </div>
  );
}
