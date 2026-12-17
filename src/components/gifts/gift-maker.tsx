"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { scrollEdges, scrollTarget, type ScrollEdges } from "@/lib/chip-scroll";
import {
  calendarImageOrder,
  calendarSlots,
  giftCategories,
  giftCategory,
  giftCategoryGroups,
  giftOpenPath,
  giftProducts,
  zazzleCreateUrl,
  zazzlePreviewUrl,
  type GiftCategoryId,
  type GiftProduct,
} from "@/lib/gifts/zazzle";

export type GiftPickerPhoto = {
  id: string;
  /** Small copy shown in the picker grid. */
  thumb: string;
  /** The photograph URL Zazzle's preview service reads (a signed thumbnail or full photo on an allowed host). */
  preview: string | null;
  caption: string | null;
  isCover: boolean;
};

type CategoryFilter = "all" | GiftCategoryId;

const categoryParam = "category";
const categoryEvent = "giftcategorychange";

function subscribeCategory(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(categoryEvent, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(categoryEvent, onChange);
  };
}

function serverCategory(): CategoryFilter {
  return "all";
}

/** Reads ?category= from the address, for links that open a category directly and for Back/Forward. */
function categoryFromLocation(): CategoryFilter {
  if (typeof window === "undefined") return "all";
  return giftCategory(new URLSearchParams(window.location.search).get(categoryParam)) ?? "all";
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {direction === "left" ? <path d="M12.5 4.5 7 10l5.5 5.5" /> : <path d="M7.5 4.5 13 10l-5.5 5.5" />}
    </svg>
  );
}

const arrowClass =
  "hidden size-9 shrink-0 place-items-center rounded-full border border-[var(--gc-line)] bg-white text-[#1f4d3a] disabled:opacity-35 sm:grid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2C3F]";

/**
 * Sticky, sideways-scrolling category chips: All, then each category that has products, with counts.
 * Sticks just under the site header and the Chronicle back bar. Arrows appear on wider screens when
 * chips run past the edge; swiping works everywhere.
 */
function CategoryChips({
  active,
  onSelect,
  counts,
  total,
}: {
  active: CategoryFilter;
  onSelect: (value: CategoryFilter) => void;
  counts: Map<GiftCategoryId, number>;
  total: number;
}) {
  const [edges, setEdges] = useState<ScrollEdges>({ left: false, right: false, overflow: false });
  const listRef = useRef<HTMLDivElement>(null);

  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const next = scrollEdges(list.scrollLeft, list.clientWidth, list.scrollWidth);
    setEdges((prev) => (prev.left === next.left && prev.right === next.right && prev.overflow === next.overflow ? prev : next));
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const frame = requestAnimationFrame(measure);
    list.addEventListener("scroll", measure, { passive: true });
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(list);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("scroll", measure);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // Keep the chosen chip in view inside the row.
  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>('[data-gift-chip="' + active + '"]');
    if (!list || !chip) return;
    const left = chip.offsetLeft - list.offsetLeft;
    const right = left + chip.offsetWidth;
    if (left < list.scrollLeft + 8) list.scrollTo({ left: Math.max(0, left - 16) });
    else if (right > list.scrollLeft + list.clientWidth - 8) list.scrollTo({ left: right - list.clientWidth + 16 });
  }, [active]);

  function scrollByPage(direction: -1 | 1) {
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: scrollTarget(list.scrollLeft, list.clientWidth, list.scrollWidth, direction), behavior: reduce ? "auto" : "smooth" });
  }

  const fadeLeft = edges.left ? "transparent 0, black 2rem" : "black 0";
  const fadeRight = edges.right ? "black calc(100% - 2rem), transparent 100%" : "black 100%";
  const mask = "linear-gradient(to right, " + fadeLeft + ", " + fadeRight + ")";

  const chips: { id: CategoryFilter; label: string; count: number }[] = [
    { id: "all", label: "All", count: total },
    ...giftCategories.filter((category) => counts.has(category.id)).map((category) => ({ id: category.id, label: category.label, count: counts.get(category.id) ?? 0 })),
  ];

  return (
    <div
      role="group"
      aria-label="Filter gifts by category"
      className="sticky top-[calc(4rem+3rem+1px)] z-20 -mx-4 mt-3 border-b border-[var(--gc-line)] bg-[rgba(252,247,238,0.97)] px-4 py-2 backdrop-blur-sm sm:-mx-8 sm:px-8"
    >
      <div className="flex items-center gap-2">
        {edges.overflow ? (
          <button type="button" aria-label="Show earlier categories" aria-controls="gift-category-chips" disabled={!edges.left} onClick={() => scrollByPage(-1)} className={arrowClass}>
            <Arrow direction="left" />
          </button>
        ) : null}
        <div
          id="gift-category-chips"
          ref={listRef}
          style={{ maskImage: mask, WebkitMaskImage: mask }}
          className="relative flex min-w-0 flex-1 gap-2 overflow-x-auto overscroll-x-contain py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {chips.map((chip) => {
            const on = chip.id === active;
            return (
              <button
                key={chip.id}
                type="button"
                data-gift-chip={chip.id}
                aria-pressed={on}
                onClick={() => onSelect(chip.id)}
                className={
                  "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2C3F] " +
                  (on ? "border-[#1F3D2E] bg-[#1F3D2E] text-[#fcf7ee]" : "border-[var(--gc-gold)] bg-white/80 text-[#1f4d3a] hover:bg-[#f6e8c9]")
                }
              >
                {chip.label}
                <span className={"text-xs font-semibold tabular-nums " + (on ? "text-[#fcf7ee]/80" : "text-[var(--gc-brown-soft)]")}>{chip.count}</span>
              </button>
            );
          })}
        </div>
        {edges.overflow ? (
          <button type="button" aria-label="Show more categories" aria-controls="gift-category-chips" disabled={!edges.right} onClick={() => scrollByPage(1)} className={arrowClass}>
            <Arrow direction="right" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

function GiftCard({
  product,
  chronicleId,
  sample,
  chosen,
  calendarPreviewPhotos,
}: {
  product: GiftProduct;
  chronicleId: string;
  sample: boolean;
  chosen: GiftPickerPhoto;
  calendarPreviewPhotos: string[];
}) {
  const previewImages = product.slots === 13 ? calendarPreviewPhotos : chosen.preview ? [chosen.preview] : [];
  const preview =
    previewImages.length > 0 && previewImages.every((url) => url.length > 0) ? zazzlePreviewUrl(product, previewImages, 512) : null;
  const href = sample
    ? zazzleCreateUrl(product, product.slots === 13 ? calendarPreviewPhotos : chosen.preview ? [chosen.preview] : [])
    : giftOpenPath(chronicleId, product.id, chosen.id);
  return (
    <li className="min-w-0">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--gc-line)] bg-white no-underline transition-colors hover:border-[#C4922A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2C3F]"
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
        <span className="flex flex-1 flex-col gap-0.5 p-2.5 sm:p-3">
          <span className="font-serif text-base leading-5 text-[var(--gc-brown-deep)] sm:text-lg sm:leading-6">{product.name}</span>
          <span className="text-xs leading-[1.125rem] text-[var(--gc-brown-soft)]">{product.note}</span>
          <span className="mt-auto pt-1.5 text-xs font-semibold text-[#1F3D2E] group-hover:text-[#8E2C3F] sm:text-sm">
            Opens on Zazzle <span aria-hidden="true">↗</span>
          </span>
        </span>
      </a>
    </li>
  );
}

/**
 * "Make gifts": pick one Chronicle photograph, then tap a product to open it on Zazzle with that photo.
 * Products are grouped by the category on each entry in giftProducts, so new products slot in by data.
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
  const category = useSyncExternalStore(subscribeCategory, categoryFromLocation, serverCategory);
  const productsRef = useRef<HTMLDivElement>(null);

  const groups = giftCategoryGroups(giftProducts);
  const counts = new Map(groups.map((group) => [group.id, group.products.length]));
  const shown = category === "all" ? groups : groups.filter((group) => group.id === category);

  function selectCategory(next: CategoryFilter) {
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete(categoryParam);
    else url.searchParams.set(categoryParam, next);
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    window.dispatchEvent(new Event(categoryEvent));
    // If the product list has scrolled under the sticky chips, bring its top back into view.
    const top = productsRef.current;
    if (top) {
      const offset = top.getBoundingClientRect().top;
      if (offset < 0 || offset > window.innerHeight * 0.6) {
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        top.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      }
    }
  }

  const calendarPreviewPhotos = chosen ? calendarImageOrder(calendarSlots(photos, chosen.id).map((photo) => photo.preview ?? "")) : [];

  if (photos.length === 0 || !chosen) {
    return (
      <p className="mt-6 rounded-2xl border border-[var(--gc-line)] bg-white/75 px-4 py-3 text-sm leading-6">
        Add a photo to {name}&apos;s Chronicle first, then come back to make gifts.
      </p>
    );
  }

  return (
    <div className="mt-8 grid gap-6">
      <section aria-labelledby="gift-photo-heading" className="min-w-0">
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
          className="mt-3 grid max-h-[18rem] grid-cols-4 gap-1.5 overflow-y-auto rounded-2xl border border-[var(--gc-line)] bg-white/60 p-1.5 sm:max-h-[22rem] sm:grid-cols-5 md:grid-cols-6"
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

      <section aria-labelledby="gift-product-heading" className="min-w-0">
        <h2 id="gift-product-heading" className="text-2xl">
          2. Pick a gift
        </h2>
        <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Each gift opens on Zazzle with your photo in place. Browse by category or see them all.
        </p>
        {groups.length > 1 ? <CategoryChips active={category} onSelect={selectCategory} counts={counts} total={giftProducts.length} /> : null}
        <div ref={productsRef} className="scroll-mt-[calc(4rem+3rem+3.75rem)]">
          {shown.map((group) => (
            <section key={group.id} aria-labelledby={"gift-group-" + group.id} className="mt-4">
              <div className="flex items-baseline justify-between gap-3 border-b border-[var(--gc-line)] pb-1.5">
                <h3 id={"gift-group-" + group.id} className="text-lg leading-6 sm:text-xl">
                  {group.label}
                </h3>
                <span className="text-xs text-[var(--gc-brown-soft)] tabular-nums">
                  {group.products.length} {group.products.length === 1 ? "gift" : "gifts"}
                </span>
              </div>
              <ul className="mt-2.5 grid list-none grid-cols-2 gap-2.5 p-0 sm:gap-3 md:grid-cols-3">
                {group.products.map((product) => (
                  <GiftCard
                    key={product.id}
                    product={product}
                    chronicleId={chronicleId}
                    sample={sample}
                    chosen={chosen}
                    calendarPreviewPhotos={calendarPreviewPhotos}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {category === "all" ? "Showing all " + giftProducts.length + " gifts." : "Showing " + (shown[0]?.label ?? "") + "."}
        </p>
        <div className="mt-5 rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] px-4 py-3 text-sm leading-6 text-[var(--gc-brown-deep)]">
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
