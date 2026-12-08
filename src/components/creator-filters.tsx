"use client";

import { useEffect, useRef, type ReactNode } from "react";

const FILTERS = ["all", "youtube", "tiktok", "instagram", "facebook", "x"] as const;

function filterFromLocation() {
  const hash = window.location.hash.replace(/^#/, "");
  const fromHash = hash.startsWith("filter-") ? hash.slice("filter-".length) : "";
  if ((FILTERS as readonly string[]).includes(fromHash)) return fromHash;
  const param = new URLSearchParams(window.location.search).get("platform");
  if (param && (FILTERS as readonly string[]).includes(param)) return param;
  return "all";
}

function countFor(card: HTMLElement, filter: string) {
  const value = card.dataset[filter === "all" ? "countAll" : `count${filter.charAt(0).toUpperCase()}${filter.slice(1)}`];
  return Number(value ?? 0);
}

function applyFilter(filter: string) {
  const grid = document.getElementById("creator-grid");
  if (!grid) return;
  const cards = [...grid.querySelectorAll<HTMLElement>("[data-creator-card]")];
  const visible = cards.filter((card) => filter === "all" || card.dataset.platforms?.split(" ").includes(filter));
  const hidden = cards.filter((card) => !visible.includes(card));
  visible.sort((a, b) => {
    const difference = countFor(b, filter) - countFor(a, filter);
    if (difference !== 0) return difference;
    return (a.dataset.name ?? "").localeCompare(b.dataset.name ?? "", "en");
  });
  let previous: number | null = null;
  let previousRank = 0;
  visible.forEach((card, index) => {
    const count = countFor(card, filter);
    const rank = count === previous ? previousRank : index + 1;
    previous = count;
    previousRank = rank;
    card.hidden = false;
    const rankNode = card.querySelector("[data-rank]");
    if (rankNode) rankNode.textContent = String(rank);
    grid.append(card);
  });
  for (const card of hidden) {
    card.hidden = true;
    grid.append(card);
  }
  for (const chip of document.querySelectorAll<HTMLAnchorElement>("[data-creator-filter]")) {
    chip.setAttribute("aria-pressed", chip.dataset.creatorFilter === filter ? "true" : "false");
  }
}

export function CreatorFilters({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function sync() {
      const filter = filterFromLocation();
      const param = new URLSearchParams(window.location.search).get("platform");
      const hash = window.location.hash.replace(/^#/, "");
      if (param && (FILTERS as readonly string[]).includes(param) && hash !== `filter-${filter}`) {
        const url = new URL(window.location.href);
        url.searchParams.delete("platform");
        url.hash = `filter-${filter}`;
        window.history.replaceState(null, "", url);
      }
      applyFilter(filter);
    }

    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
