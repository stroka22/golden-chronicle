"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { chronicleJumps, type ChronicleJump } from "@/lib/chronicle-jumps";
import { scrollEdges, scrollTarget, type ScrollEdges } from "@/lib/chip-scroll";

// Sticky "Jump to" row of section chips for the owner's Chronicle editor, so the owner can reach
// Vet, Grooming, and the other sections without scrolling through the whole page.
// Plain anchor links, so it works before hydration; script adds the current-section highlight.
// When the chips run past the edge, left/right arrow buttons scroll the row and a fade on that
// edge hints that more sections are there. Swiping and trackpad scrolling keep working, and the
// arrows only appear once script runs (without script the row still scrolls by swipe).

const arrowClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[var(--gc-gold)] bg-white text-[#1f4d3a] shadow-sm hover:bg-[#f6e8c9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a1f2b] disabled:cursor-default disabled:border-[var(--gc-line)] disabled:text-[#1f4d3a]/30 disabled:shadow-none disabled:hover:bg-white";

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {direction === "left" ? <path d="M12.5 4.5 7 10l5.5 5.5" /> : <path d="M7.5 4.5 13 10l-5.5 5.5" />}
    </svg>
  );
}

export function ChronicleSectionMenu({ items = chronicleJumps }: { items?: readonly ChronicleJump[] }) {
  const [active, setActive] = useState("");
  const [edges, setEdges] = useState<ScrollEdges>({ left: false, right: false, overflow: false });
  const listRef = useRef<HTMLUListElement>(null);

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
    // Fonts can change chip widths after first paint.
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("scroll", measure);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, items]);

  function scrollByPage(direction: -1 | 1) {
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: scrollTarget(list.scrollLeft, list.clientWidth, list.scrollWidth, direction), behavior: reduce ? "auto" : "smooth" });
  }

  useEffect(() => {
    const targets = items
      .map((item) => ({ id: item.id, el: document.getElementById(item.id) }))
      .filter((target): target is { id: string; el: HTMLElement } => target.el !== null);
    if (targets.length === 0) return;

    function update() {
      const nav = document.querySelector("[data-chronicle-jumps]");
      const line = (nav?.getBoundingClientRect().bottom ?? 120) + 48;
      let current = targets[0].id;
      for (const target of targets) {
        if (target.el.getBoundingClientRect().top <= line) current = target.id;
      }
      // At the very bottom of the page the last section may never reach the line.
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) current = targets[targets.length - 1].id;
      setActive(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [items]);

  // Keep the current chip in view inside the sideways-scrolling row.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !active) return;
    const chip = list.querySelector<HTMLElement>(`[data-jump="${active}"]`);
    if (!chip) return;
    const left = chip.offsetLeft - list.offsetLeft;
    const right = left + chip.offsetWidth;
    if (left < list.scrollLeft + 8) list.scrollTo({ left: Math.max(0, left - 16) });
    else if (right > list.scrollLeft + list.clientWidth - 8) list.scrollTo({ left: right - list.clientWidth + 16 });
  }, [active]);

  const showArrows = edges.overflow;
  const fadeLeft = edges.left ? "transparent 0, black 2.5rem" : "black 0";
  const fadeRight = edges.right ? "black calc(100% - 2.5rem), transparent 100%" : "black 100%";
  const mask = `linear-gradient(to right, ${fadeLeft}, ${fadeRight})`;

  return (
    <nav
      aria-label="Jump to a section of this Chronicle"
      data-chronicle-jumps
      className="sticky top-16 z-30 -mx-4 mt-6 border-y border-[var(--gc-line)] bg-[rgba(252,247,238,0.96)] px-4 py-2 backdrop-blur-sm sm:-mx-8 sm:px-8"
    >
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className="hidden shrink-0 text-xs font-semibold tracking-[0.18em] text-[#1f4d3a] uppercase sm:inline">
          Jump to
        </span>
        {showArrows ? (
          <button
            type="button"
            aria-label="Show earlier sections"
            aria-controls="chronicle-section-chips"
            disabled={!edges.left}
            onClick={() => scrollByPage(-1)}
            className={arrowClass}
          >
            <Arrow direction="left" />
          </button>
        ) : null}
        <div className="relative min-w-0 flex-1">
          <ul
            id="chronicle-section-chips"
            ref={listRef}
            style={{ maskImage: mask, WebkitMaskImage: mask }}
            className="relative flex gap-2 overflow-x-auto overscroll-x-contain py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item) => {
              const current = active === item.id;
              return (
                <li key={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    data-jump={item.id}
                    aria-current={current ? "location" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full border px-3.5 text-sm font-semibold whitespace-nowrap no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a1f2b] ${
                      current
                        ? "border-[#1f4d3a] bg-[#1f4d3a] text-[#fcf7ee]"
                        : "border-[var(--gc-gold)] bg-white/80 text-[#1f4d3a] hover:bg-[#f6e8c9]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        {showArrows ? (
          <button
            type="button"
            aria-label="Show more sections"
            aria-controls="chronicle-section-chips"
            disabled={!edges.right}
            onClick={() => scrollByPage(1)}
            className={arrowClass}
          >
            <Arrow direction="right" />
          </button>
        ) : null}
      </div>
    </nav>
  );
}
