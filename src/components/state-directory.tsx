"use client";

import { useMemo, useState } from "react";
import type { DirectoryCard, DirectorySection } from "@/content/directory-types";

export type { DirectoryCard, DirectorySection };

const jumpLinkClass =
  "inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] bg-white/70 px-3 text-sm font-semibold text-[var(--gc-accent)] no-underline hover:border-[var(--gc-gold)]";

const textLinkClass =
  "inline-flex min-h-11 items-center font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const visitButtonClass =
  "mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--gc-accent)] px-5 text-sm font-semibold text-[var(--gc-surface)] no-underline";

function cardBlob(sectionLabel: string, card: DirectoryCard) {
  return [sectionLabel, card.name, card.area, card.base, card.note, card.linkLabel, card.placementLabel, card.sourceTag]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export function DirectoryCardList({
  cards,
  listId,
  heading = "h3",
}: {
  cards: DirectoryCard[];
  listId: string;
  heading?: "h3" | "h4";
}) {
  const Title = heading;
  return (
    <ul className="mt-4 grid gap-4">
      {cards.map((card) => (
        <li key={`${listId}-${card.id}`} className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-4 sm:p-5">
          <Title className="font-serif text-2xl text-[var(--gc-brown-deep)]">{card.name}</Title>
          {card.placement === "also-serves" ? (
            <p className="mt-2 text-sm font-semibold text-[var(--gc-brown-deep)]">
              {card.placementLabel ?? "Also serves this state"}
            </p>
          ) : null}
          <p className="mt-2 text-base leading-7 text-[var(--gc-brown-soft)]">{card.area}</p>
          {card.base ? <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-deep)]">Based in {card.base}</p> : null}
          {card.sourceTag ? <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[var(--gc-brown-soft)]">{card.sourceTag}</p> : null}
          {card.note ? <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">{card.note}</p> : null}
          {card.href ? (
            <p className="mt-1">
              <a
                href={card.href}
                target="_blank"
                rel="noopener"
                className={card.linkLabel === "Visit site" ? visitButtonClass : textLinkClass}
              >
                {card.linkLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function StateDirectory({
  sections,
  searchLabel,
  emptyStates,
  hideJumpNav = false,
}: {
  sections: DirectorySection[];
  searchLabel: string;
  emptyStates: string;
  hideJumpNav?: boolean;
}) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const visible = useMemo(() => {
    if (!normalized) return sections;
    return sections
      .map((section) => ({
        ...section,
        cards: section.cards.filter((card) => cardBlob(section.label, card).includes(normalized)),
      }))
      .filter((section) => section.cards.length > 0);
  }, [normalized, sections]);

  const matchCount = visible.reduce((sum, section) => sum + section.cards.length, 0);

  return (
    <div className="mt-10">
      <div className="max-w-xl">
        <label htmlFor="directory-search" className="text-sm font-semibold text-[var(--gc-brown-deep)]">
          {searchLabel}
        </label>
        <input
          id="directory-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Name, state, or city"
          className="mt-2 min-h-11 w-full rounded-xl border border-[var(--gc-line)] bg-white/80 px-3 text-base text-[var(--gc-brown-deep)]"
        />
      </div>

      {normalized ? (
        <p className="mt-3 text-sm text-[var(--gc-brown-soft)]" role="status">
          {matchCount === 0 ? "No listings match that search." : `${matchCount} matching ${matchCount === 1 ? "card" : "cards"}.`}
        </p>
      ) : hideJumpNav ? null : (
        <nav aria-label="States" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={jumpLinkClass}>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {visible.length === 0 ? null : (
        <div className="mt-8 space-y-12">
          {visible.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-24">
              <h2 id={`${section.id}-heading`} className="text-3xl text-[var(--gc-brown-deep)]">
                {section.label}
              </h2>
              <DirectoryCardList cards={section.cards} listId={section.id} />
            </section>
          ))}
        </div>
      )}

      {emptyStates ? <p className="mt-10 max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">{emptyStates}</p> : null}
    </div>
  );
}
