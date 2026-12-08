"use client";

import { useId, useMemo, useState } from "react";
import { stateName, US_STATES } from "@/content/us-states";

export type DirectoryCard = {
  id: string;
  name: string;
  homeState: string;
  states: readonly string[];
  area: string;
  place: string | null;
  website: string | null;
  referralUrl: string | null;
  referralLabel: string | null;
  statusLabel: string;
  note: string | null;
};

const extraStates = [{ code: "CAN", name: "Canada" }] as const;

const linkClass =
  "inline-flex min-h-11 items-center font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const chipClass =
  "inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] bg-white/70 px-3 text-sm font-semibold text-[var(--gc-accent)] no-underline hover:border-[var(--gc-gold)]";

function placeName(code: string) {
  if (code === "CAN") return "Canada";
  return stateName(code);
}

function matchesQuery(card: DirectoryCard, query: string) {
  if (!query) return true;
  const haystack = [card.name, card.area, card.place, card.note, card.statusLabel, placeName(card.homeState), ...card.states.map(placeName)]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

export function OrgDirectory({
  cards,
  checked,
  checkedLabel,
  emptyLabel,
  visitLabel,
}: {
  cards: readonly DirectoryCard[];
  checked: string;
  checkedLabel: string;
  emptyLabel: string;
  visitLabel: string;
}) {
  const searchId = useId();
  const stateId = useId();
  const [query, setQuery] = useState("");
  const [state, setState] = useState("all");
  const normalized = query.trim().toLowerCase();

  const visible = useMemo(
    () => cards.filter((card) => matchesQuery(card, normalized)),
    [cards, normalized],
  );

  const stateOptions = useMemo(() => {
    const extras = extraStates.filter((item) => cards.some((card) => card.states.includes(item.code)));
    return [...US_STATES, ...extras];
  }, [cards]);

  const groups = useMemo(() => {
    const codes =
      state === "all" ? stateOptions.map((item) => item.code) : stateOptions.filter((item) => item.code === state).map((item) => item.code);
    return codes
      .map((code) => {
        const inState = visible.filter((card) => card.states.includes(code));
        const ordered = [...inState].sort((a, b) => {
          const aHome = a.homeState === code ? 0 : 1;
          const bHome = b.homeState === code ? 0 : 1;
          if (aHome !== bHome) return aHome - bHome;
          return a.name.localeCompare(b.name, "en");
        });
        return { code, name: placeName(code), cards: ordered };
      })
      .filter((group) => (state === "all" ? group.cards.length > 0 : true));
  }, [state, stateOptions, visible]);

  const shown = state === "all" ? visible.length : visible.filter((card) => card.states.includes(state)).length;
  const shownNoun = shown === 1 ? "group" : "groups";
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const firstByLetter = new Map<string, string>();
  for (const group of groups) {
    const letter = group.name[0]?.toUpperCase();
    if (letter && !firstByLetter.has(letter)) firstByLetter.set(letter, group.code);
  }

  return (
    <div className="mt-12">
      <form
        className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-4 sm:p-6"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_16rem]">
          <div>
            <label htmlFor={searchId} className="text-sm font-semibold text-[var(--gc-brown-deep)]">
              Search this list
            </label>
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, state, or city"
              className="mt-2 min-h-11 w-full rounded-xl border border-[var(--gc-line)] bg-[var(--gc-surface)] px-3 text-base text-[var(--gc-brown-deep)]"
            />
          </div>
          <div>
            <label htmlFor={stateId} className="text-sm font-semibold text-[var(--gc-brown-deep)]">
              Jump to a state
            </label>
            <select
              id={stateId}
              value={state}
              onChange={(event) => {
                const next = event.target.value;
                setState(next);
                if (next !== "all") {
                  document.getElementById(`state-${next}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              className="mt-2 min-h-11 w-full rounded-xl border border-[var(--gc-line)] bg-[var(--gc-surface)] px-3 text-base text-[var(--gc-brown-deep)]"
            >
              <option value="all">All states</option>
              {stateOptions.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <nav aria-label="States A to Z" className="mt-4">
          <ul className="flex flex-wrap gap-1">
            {letters.map((letter) => {
              const code = firstByLetter.get(letter);
              return (
                <li key={letter}>
                  {code ? (
                    <a href={`#state-${code}`} className="inline-flex size-11 items-center justify-center rounded-full text-sm font-semibold text-[var(--gc-accent)] no-underline hover:bg-white">
                      {letter}
                    </a>
                  ) : (
                    <span className="inline-flex size-11 items-center justify-center rounded-full text-sm text-[var(--gc-brown-soft)]/50">
                      {letter}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <p className="mt-3 text-sm text-[var(--gc-brown-soft)]" aria-live="polite">
          {state === "all" ? `Showing ${shown} ${shownNoun}.` : `Showing ${shown} ${shownNoun} in ${placeName(state)}.`}
        </p>
      </form>

      {state === "all" ? (
        <nav aria-label="States in this directory" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <li key={group.code}>
                <a href={`#state-${group.code}`} className={chipClass}>
                  {group.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div className="mt-8 space-y-12">
        {groups.map((group) => (
          <section key={group.code} id={`state-${group.code}`} aria-labelledby={`state-${group.code}-heading`} className="scroll-mt-6">
            <h2 id={`state-${group.code}-heading`} className="text-3xl text-[var(--gc-brown-deep)]">
              {group.name}
            </h2>
            {group.cards.length === 0 ? (
              <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">{emptyLabel}</p>
            ) : (
              <ul className="mt-4 grid gap-4">
                {group.cards.map((card) => {
                  const alsoServes = card.homeState !== group.code;
                  return (
                    <li key={`${group.code}-${card.id}`}>
                      <article className="rounded-2xl border border-[var(--gc-line)] bg-white/75 p-5 sm:p-6">
                        <h3 className="font-serif text-2xl text-[var(--gc-brown-deep)]">{card.name}</h3>
                        {alsoServes ? (
                          <p className="mt-2 text-sm font-semibold tracking-wide text-[var(--gc-brown-soft)] uppercase">
                            Also serves {group.name}
                          </p>
                        ) : null}
                        <p className="mt-3 leading-7 text-[var(--gc-brown-deep)]">{card.area}</p>
                        {card.place ? (
                          <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">Based in {card.place}.</p>
                        ) : null}
                        {card.note ? <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{card.note}</p> : null}
                        <p className="mt-3 text-sm text-[var(--gc-brown-soft)]">
                          {card.statusLabel}. As of <time dateTime={checked}>{checkedLabel}</time>.
                        </p>
                        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                          {card.website ? (
                            <a href={card.website} target="_blank" rel="noopener" className={linkClass}>
                              {visitLabel}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ) : null}
                          {card.referralUrl ? (
                            <a href={card.referralUrl} target="_blank" rel="noopener" className={linkClass}>
                              {card.referralLabel ?? "Breeder referral"}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ) : null}
                        </p>
                      </article>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
