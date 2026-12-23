"use client";

import { useEffect, useState } from "react";

export type AmazonJump = { id: string; title: string };

const pillClass =
  "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold whitespace-nowrap no-underline";

export function AmazonPicksNav({ categories }: { categories: readonly AmazonJump[] }) {
  const [active, setActive] = useState(categories[0] ? `amazon-${categories[0].id}` : "");

  useEffect(() => {
    const headings = categories
      .map((category) => document.getElementById(`amazon-${category.id}`))
      .filter((heading): heading is HTMLElement => heading !== null);
    if (headings.length === 0) return;

    function update() {
      const nav = document.querySelector("[data-amazon-jumps]");
      const line = (nav?.getBoundingClientRect().bottom ?? 72) + 64;
      let current = headings[0].id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) current = heading.id;
      }
      setActive(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, [categories]);

  function jump(id: string) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  }

  return (
    <nav
      aria-label="Product categories"
      data-amazon-jumps
      className="sticky top-0 z-20 -mx-4 mt-4 border-y border-[var(--gc-line)] bg-[var(--gc-background)]/95 px-4 py-2 backdrop-blur-sm sm:-mx-8 sm:mt-8 sm:px-8 sm:py-3"
    >
      <label className="flex min-h-11 items-center gap-3 lg:hidden">
        <span className="shrink-0 text-sm font-semibold text-[var(--gc-brown-deep)]">Jump to:</span>
        <select
          className="min-h-11 min-w-0 flex-1 rounded-full border border-[var(--gc-line)] bg-white px-3 text-base text-[var(--gc-accent)]"
          value={active}
          onChange={(event) => jump(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category.id} value={`amazon-${category.id}`}>
              {category.title}
            </option>
          ))}
        </select>
      </label>
      <ul className="hidden gap-2 overflow-x-auto lg:flex">
        {categories.map((category) => {
          const id = `amazon-${category.id}`;
          const current = active === id;
          return (
            <li key={category.id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                className={`${pillClass} ${
                  current
                    ? "border-[var(--gc-gold)] bg-[var(--gc-gold)] text-[var(--gc-brown-deep)]"
                    : "border-[var(--gc-line)] bg-white/80 text-[var(--gc-accent)] hover:border-[var(--gc-gold)]"
                }`}
              >
                {category.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
