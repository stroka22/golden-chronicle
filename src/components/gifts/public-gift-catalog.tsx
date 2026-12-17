"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { scrollEdges, scrollTarget, type ScrollEdges } from "@/lib/chip-scroll";
import { giftCategories, giftCategory, giftCategoryGroups, visibleGiftProducts, type GiftCategoryId } from "@/lib/gifts/zazzle";

type CategoryFilter = "all" | GiftCategoryId;

const categoryParam = "category";
const categoryEvent = "makegiftscategorychange";

function subscribeCategory(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(categoryEvent, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(categoryEvent, onChange);
  };
}

function categoryFromLocation(): CategoryFilter {
  if (typeof window === "undefined") return "all";
  return giftCategory(new URLSearchParams(window.location.search).get(categoryParam)) ?? "all";
}

function serverCategory(): CategoryFilter {
  return "all";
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
 * Public Make gifts catalog (/make-gifts): the same category chips and grouped All view as the owner's
 * Make gifts page, read from visibleGiftProducts. Cards are previews only; choosing a photo happens in the Chronicle.
 */
export function PublicGiftCatalog() {
  const category = useSyncExternalStore(subscribeCategory, categoryFromLocation, serverCategory);
  const productsRef = useRef<HTMLDivElement>(null);
  const groups = giftCategoryGroups(visibleGiftProducts);
  const counts = new Map(groups.map((group) => [group.id, group.products.length]));
  const shown = category === "all" ? groups : groups.filter((group) => group.id === category);
  const total = visibleGiftProducts.length;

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

  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>('[data-gift-chip="' + category + '"]');
    if (!list || !chip) return;
    const left = chip.offsetLeft - list.offsetLeft;
    const right = left + chip.offsetWidth;
    if (left < list.scrollLeft + 8) list.scrollTo({ left: Math.max(0, left - 16) });
    else if (right > list.scrollLeft + list.clientWidth - 8) list.scrollTo({ left: right - list.clientWidth + 16 });
  }, [category]);

  function scrollByPage(direction: -1 | 1) {
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: scrollTarget(list.scrollLeft, list.clientWidth, list.scrollWidth, direction), behavior: reduce ? "auto" : "smooth" });
  }

  function selectCategory(next: CategoryFilter) {
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete(categoryParam);
    else url.searchParams.set(categoryParam, next);
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    window.dispatchEvent(new Event(categoryEvent));
    const top = productsRef.current;
    if (top) {
      const offset = top.getBoundingClientRect().top;
      if (offset < 0 || offset > window.innerHeight * 0.6) {
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        top.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      }
    }
  }

  const fadeLeft = edges.left ? "transparent 0, black 2rem" : "black 0";
  const fadeRight = edges.right ? "black calc(100% - 2rem), transparent 100%" : "black 100%";
  const mask = "linear-gradient(to right, " + fadeLeft + ", " + fadeRight + ")";

  const chips: { id: CategoryFilter; label: string; count: number }[] = [
    { id: "all", label: "All", count: total },
    ...giftCategories
      .filter((item) => counts.has(item.id))
      .map((item) => ({ id: item.id as CategoryFilter, label: item.label, count: counts.get(item.id) ?? 0 })),
  ];

  return (
    <div className="min-w-0">
      <div
        role="group"
        aria-label="Filter gifts by category"
        className="sticky top-16 z-20 -mx-4 mt-4 border-b border-[var(--gc-line)] bg-[rgba(252,247,238,0.97)] px-4 py-2 backdrop-blur-sm sm:-mx-8 sm:px-8"
      >
        <div className="flex items-center gap-2">
          {edges.overflow ? (
            <button type="button" aria-label="Show earlier categories" aria-controls="make-gifts-category-chips" disabled={!edges.left} onClick={() => scrollByPage(-1)} className={arrowClass}>
              <Arrow direction="left" />
            </button>
          ) : null}
          <div
            id="make-gifts-category-chips"
            ref={listRef}
            style={{ maskImage: mask, WebkitMaskImage: mask }}
            className="relative flex min-w-0 flex-1 gap-2 overflow-x-auto overscroll-x-contain py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {chips.map((chip) => {
              const on = chip.id === category;
              return (
                <button
                  key={chip.id}
                  type="button"
                  data-gift-chip={chip.id}
                  aria-pressed={on}
                  onClick={() => selectCategory(chip.id)}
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
            <button type="button" aria-label="Show more categories" aria-controls="make-gifts-category-chips" disabled={!edges.right} onClick={() => scrollByPage(1)} className={arrowClass}>
              <Arrow direction="right" />
            </button>
          ) : null}
        </div>
      </div>

      <div ref={productsRef} className="scroll-mt-[calc(4rem+3.75rem)]">
        {shown.map((group) => (
          <section key={group.id} aria-labelledby={"make-gifts-group-" + group.id} className="mt-5">
            <div className="flex items-baseline justify-between gap-3 border-b border-[var(--gc-line)] pb-1.5">
              <h3 id={"make-gifts-group-" + group.id} className="text-lg leading-6 sm:text-xl">
                {group.label}
              </h3>
              <span className="text-xs text-[var(--gc-brown-soft)] tabular-nums">
                {group.products.length} {group.products.length === 1 ? "gift" : "gifts"}
              </span>
            </div>
            <ul className="mt-2.5 grid list-none grid-cols-2 gap-2.5 p-0 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
              {group.products.map((product) => (
                <li key={product.id} className="min-w-0">
                  <figure className="m-0 flex h-full flex-col overflow-hidden rounded-xl border border-[var(--gc-line)] bg-white">
                    <span className="relative block aspect-square w-full bg-[#F8F2E7]">
                      <Image
                        src={"/images/make-gifts/" + product.id + ".webp"}
                        alt={product.name + " shown with a sample Golden Retriever photo"}
                        fill
                        sizes="(min-width: 1024px) 260px, (min-width: 768px) 30vw, 45vw"
                        className="object-contain"
                      />
                    </span>
                    <figcaption className="flex flex-1 flex-col gap-0.5 p-2.5 sm:p-3">
                      <span className="font-serif text-base leading-5 text-[var(--gc-brown-deep)] sm:text-lg sm:leading-6">{product.name}</span>
                      <span className="text-xs leading-[1.125rem] text-[var(--gc-brown-soft)]">{product.note}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {category === "all" ? "Showing all " + total + " gifts." : "Showing " + (shown[0]?.label ?? "") + "."}
      </p>
    </div>
  );
}
