"use client";

import { useEffect, useRef, useState } from "react";
import { chronicleJumps, type ChronicleJump } from "@/lib/chronicle-jumps";

// Sticky "Jump to" row of section chips for the owner's Chronicle editor, so the owner can reach
// Vet schedule, Grooming notes, and the other sections without scrolling through the whole page.
// Plain anchor links, so it works before hydration; script adds the current-section highlight.

export function ChronicleSectionMenu({ items = chronicleJumps }: { items?: readonly ChronicleJump[] }) {
  const [active, setActive] = useState("");
  const listRef = useRef<HTMLUListElement>(null);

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
        <ul
          ref={listRef}
          className="relative flex min-w-0 flex-1 gap-2 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
    </nav>
  );
}
