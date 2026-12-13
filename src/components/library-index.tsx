"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { siteSections } from "@/content/taxonomy";

export type IndexGuide = {
  href: string;
  title: string;
  summary: string;
  section: string;
  sectionLabel: string;
  subgroupLabel: string;
};

const chipBase = "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-semibold";
const chipIdle = `${chipBase} border-[var(--gc-line)] bg-white/70 text-[var(--gc-accent)]`;
const chipOn = `${chipBase} border-[var(--gc-gold)] bg-[var(--gc-gold)] text-[var(--gc-brown-deep)]`;

export function LibraryIndex({ guides }: { guides: IndexGuide[] }) {
  const [section, setSection] = useState("all");
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const visible = useMemo(() => {
    return guides.filter((guide) => {
      if (section !== "all" && guide.section !== section) return false;
      if (!normalized) return true;
      return `${guide.title} ${guide.summary} ${guide.subgroupLabel}`.toLowerCase().includes(normalized);
    });
  }, [guides, normalized, section]);

  const groups = siteSections
    .map((item) => ({
      id: item.id,
      label: item.label,
      guides: visible.filter((guide) => guide.section === item.id).sort((a, b) => a.title.localeCompare(b.title, "en")),
    }))
    .filter((group) => group.guides.length > 0);

  return (
    <div>
      <div className="mt-8">
        <label className="block max-w-xl">
          <span className="sr-only">Search guides</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            placeholder={`Search ${guides.length} guides`}
            className="search-field min-h-11 w-full rounded-full border border-[var(--gc-line)] bg-white/90 px-4 text-base text-[var(--gc-brown-deep)] focus:border-[var(--gc-accent)]"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by section">
        <button
          type="button"
          aria-pressed={section === "all"}
          onClick={() => setSection("all")}
          className={section === "all" ? chipOn : chipIdle}
        >
          All sections
          <span className="ml-2 font-normal">{guides.length}</span>
        </button>
        {siteSections.map((item) => {
          const count = guides.filter((guide) => guide.section === item.id).length;
          if (count === 0) return null;
          const pressed = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setSection(item.id)}
              className={pressed ? chipOn : chipIdle}
            >
              {item.label}
              <span className="ml-2 font-normal">{count}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-[var(--gc-brown-soft)]" aria-live="polite">
        {visible.length} {visible.length === 1 ? "guide" : "guides"}
      </p>

      {groups.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`index-${group.id}`} className="mt-10 scroll-mt-24">
          <h2 id={`index-${group.id}`} className="text-3xl">
            {group.label}
          </h2>
          <ul className="mt-4 divide-y divide-[var(--gc-line)]">
            {group.guides.map((guide) => (
              <li key={guide.href}>
                <Link href={guide.href} className="block min-h-11 py-3 text-inherit no-underline hover:text-[var(--gc-accent)]">
                  <span className="block font-serif text-xl text-[var(--gc-brown-deep)]">{guide.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{guide.summary}</span>
                  <span className="mt-1 block text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                    {guide.subgroupLabel}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {groups.length === 0 ? <p className="mt-8 text-[var(--gc-brown-soft)]">No guides match that filter.</p> : null}
    </div>
  );
}
