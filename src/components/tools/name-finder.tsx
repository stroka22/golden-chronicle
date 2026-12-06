"use client";

import { useState } from "react";
import { buttonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { goldenNames, nameCategories, type GoldenName } from "@/data/golden-names";
import { createBrowserStore, useBrowserStore } from "@/lib/tools/browser-store";
import { filterNames, initialNameFilters, parseNameFavorites, pickRandomName, type NameFilters } from "@/lib/tools/names";
import { BrowserDataNote } from "./browser-data-note";
import { CopyText } from "./copy-text";
import { panelClass } from "./tool-page";

const favoritesStore = createBrowserStore<string[]>("gc:names:favs", [], (value) => parseNameFavorites(value, goldenNames));

export function NameFinder() {
  const { value: favorites, ready, error, setValue, clear } = useBrowserStore(favoritesStore);
  const [filters, setFilters] = useState(initialNameFilters);
  const [picked, setPicked] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const matches = filterNames(goldenNames, filters, favorites);
  const chosen = matches.find((item) => item.name === picked);

  function updateFilters(patch: Partial<NameFilters>) {
    setFilters((current) => ({ ...current, ...patch }));
    setPicked(null);
  }

  function toggleFavorite(name: string) {
    const removing = favorites.includes(name);
    setValue((current) => current.includes(name) ? current.filter((value) => value !== name) : [...current, name]);
    setStatus(removing ? `Removed ${name} from favorites.` : `Saved ${name} to favorites in this browser.`);
  }

  function nameCard(item: GoldenName) {
    const saved = favorites.includes(item.name);
    return <li key={item.name} className="flex flex-col rounded-xl border border-[#e4d3b0] bg-white/80 p-4">
      <h3 className="font-serif text-2xl text-[#143047]">{item.name}</h3>
      <p className="mt-2 text-sm leading-7">{nameCategories.find((category) => category.id === item.category)!.label}<br />{item.gender === "any" ? "Any-gender tag" : `${item.gender === "male" ? "Male" : "Female"} tag`} · {item.syllables} {item.syllables === 1 ? "syllable" : "syllables"}</p>
      <div className="mt-4 flex flex-1 flex-col items-start justify-end gap-3">
        <button type="button" className={saved ? buttonClass : quietButtonClass} disabled={!ready} aria-pressed={saved} aria-label={`${saved ? "Remove" : "Save"} ${item.name}${saved ? " from favorites" : " to favorites"}`} onClick={() => toggleFavorite(item.name)}>{saved ? "Saved to favorites" : "Save favorite"}</button>
        <CopyText text={item.name} label={`Copy ${item.name}`} />
      </div>
    </li>;
  }

  return <div className="space-y-6">
    <BrowserDataNote ready={ready} error={error} onDelete={() => { clear(); updateFilters({ favoritesOnly: false }); setStatus("Saved name favorites have been cleared."); }} />
    <section className={panelClass} aria-labelledby="name-filters">
      <h2 id="name-filters" className="text-2xl">Find a name that feels like them</h2>
      <label className={`${labelClass} mt-5`}>Search names
        <input className={inputClass} type="search" value={filters.search} onChange={(event) => updateFilters({ search: event.target.value })} autoComplete="off" />
      </label>
      <fieldset className="mt-5">
        <legend className="text-sm font-semibold">Category</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={filters.category === "all" ? buttonClass : quietButtonClass} aria-pressed={filters.category === "all"} onClick={() => updateFilters({ category: "all" })}>All categories</button>
          {nameCategories.map((category) => <button key={category.id} type="button" className={filters.category === category.id ? buttonClass : quietButtonClass} aria-pressed={filters.category === category.id} onClick={() => updateFilters({ category: category.id })}>{category.label}</button>)}
        </div>
      </fieldset>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className={labelClass}>Gender tag
          <select className={inputClass} value={filters.gender} onChange={(event) => updateFilters({ gender: event.target.value as NameFilters["gender"] })}>
            <option value="all">All tags</option><option value="male">Male tag</option><option value="female">Female tag</option><option value="any">Any-gender tag</option>
          </select>
        </label>
        <label className={labelClass}>Starts with
          <select className={inputClass} value={filters.letter} onChange={(event) => updateFilters({ letter: event.target.value })}>
            <option value="">Any letter</option>{Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ").map((letter) => <option key={letter}>{letter}</option>)}
          </select>
        </label>
        <label className={labelClass}>Syllable count
          <select className={inputClass} value={filters.syllables} onChange={(event) => updateFilters({ syllables: event.target.value })}>
            <option value="">Any count</option><option value="1">1 syllable</option><option value="2">2 syllables</option><option value="3">3 syllables</option><option value="4+">4+ syllables</option>
          </select>
        </label>
        <label className={labelClass}>Name length
          <select className={inputClass} value={filters.length} onChange={(event) => updateFilters({ length: event.target.value as NameFilters["length"] })}>
            <option value="all">Any length</option><option value="short">Short: 1–4 letters</option><option value="medium">Medium: 5–7 letters</option><option value="long">Long: 8+ letters</option>
          </select>
        </label>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" className={buttonClass} disabled={matches.length === 0} onClick={() => setPicked(pickRandomName(matches)?.name ?? null)}>Pick one for me</button>
        <button type="button" className={filters.favoritesOnly ? buttonClass : quietButtonClass} disabled={!ready} aria-pressed={filters.favoritesOnly} onClick={() => updateFilters({ favoritesOnly: !filters.favoritesOnly })}>Favorites only ({favorites.length})</button>
        <button type="button" className={quietButtonClass} onClick={() => { setFilters(initialNameFilters); setPicked(null); }}>Clear filters</button>
      </div>
      <p className="mt-4 text-sm leading-7">Gender tags and categories are editorial browsing aids, not rules. Any name can suit any dog. Syllable counts use a common English pronunciation; your pronunciation may differ.</p>
      <p role="status" className="mt-3 text-sm">{status}</p>
    </section>

    <div aria-live="polite" aria-atomic="true">
      {chosen ? <section className="rounded-2xl bg-[#143047] p-6 text-[#fcf7ee]" aria-labelledby="picked-name">
        <p className="text-sm">A random pick from your current matches</p>
        <h2 id="picked-name" className="mt-2 font-serif text-4xl">{chosen.name}</h2>
        <p className="mt-3 text-sm">Find {chosen.name} in the list below to save or copy it.</p>
      </section> : null}
    </div>
    <section aria-labelledby="name-results">
      <h2 id="name-results" className="text-3xl">{filters.favoritesOnly ? "Your matching favorites" : "The name collection"}</h2>
      <p className="mt-3 text-sm" role="status">{matches.length} {matches.length === 1 ? "name matches" : "names match"} · alphabetical, not popularity-ranked.</p>
      {matches.length ? <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{matches.map(nameCard)}</ul> : <p className={`${panelClass} mt-5 leading-7`}>{filters.favoritesOnly && favorites.length === 0 ? "No favorites saved yet. Turn off Favorites only, then save a name you like." : "No names match all these filters. Clear a filter or try a different search."}</p>}
    </section>
  </div>;
}
