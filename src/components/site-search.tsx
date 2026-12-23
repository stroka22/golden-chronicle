"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { keepSearchHit, queryTokens, snippetFrom } from "@/lib/search-match";

type PagefindResultData = {
  url: string;
  excerpt: string;
  content?: string;
  meta?: { title?: string };
};

type PagefindHit = {
  score?: number;
  data: () => Promise<PagefindResultData>;
};

type PagefindModule = {
  options?: (options: { bundlePath: string }) => Promise<void>;
  init?: () => Promise<void>;
  search: (query: string) => Promise<{ results: PagefindHit[] }>;
};

type Hit = { url: string; title: string; excerpt: string };

const resultLimit = 8;

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 16.5 20 20.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const popularHubs = [
  { href: "/get-a-golden", label: "Get a Golden" },
  { href: "/knowledge", label: "Life Stages" },
  { href: "/health", label: "Health & Care" },
  { href: "/training", label: "Training & Activities" },
  { href: "/gear", label: "Gear" },
  { href: "/explore", label: "Golden World" },
  { href: "/care-guide", label: "The Golden Care Guide" },
  { href: "/make-gifts", label: "Make gifts" },
  { href: "/library", label: "All guides" },
];

/** Shown before anything is typed, so the newest pages are one tap away. */
const quickLinks = [
  { href: "/care-guide", label: "The Golden Care Guide" },
  { href: "/make-gifts", label: "Make gifts" },
  { href: "/chronicles", label: "What is a Chronicle?" },
  { href: "/library", label: "All guides A–Z" },
];

function QuickLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="px-1 py-1">
      <p className="px-2 text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">Quick links</p>
      <ul aria-label="Quick links" className="mt-1">
        {quickLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className="flex min-h-11 items-center justify-between gap-3 rounded-xl px-2 font-serif text-lg text-[var(--gc-brown-deep)] no-underline hover:bg-white/80"
            >
              {link.label}
              <span aria-hidden="true" className="text-[var(--gc-gold)]">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Excerpt({ excerpt }: { excerpt: string }) {
  const plain = excerpt.replace(/<(?!\/?mark\b)[^>]*>/gi, "");
  const nodes: ReactNode[] = [];
  const pattern = /<mark>(.*?)<\/mark>/gi;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(plain))) {
    if (match.index > last) nodes.push(plain.slice(last, match.index));
    nodes.push(
      <mark key={key} className="bg-[var(--gc-gold-soft)] text-[var(--gc-brown-deep)]">
        {match[1]}
      </mark>,
    );
    key += 1;
    last = match.index + match[0].length;
  }
  if (last < plain.length) nodes.push(plain.slice(last));
  return <>{nodes}</>;
}

let pagefindPromise: Promise<PagefindModule | null> | null = null;

function loadPagefind() {
  if (!pagefindPromise) {
    const importUrl = new Function("specifier", "return import(specifier)") as (specifier: string) => Promise<PagefindModule>;
    pagefindPromise = importUrl("/pagefind/pagefind.js")
      .then(async (mod) => {
        await mod.options?.({ bundlePath: "/pagefind/" });
        await mod.init?.();
        return mod;
      })
      .catch(() => null);
  }
  return pagefindPromise;
}

function useGuideSearch(query: string) {
  const [hits, setHits] = useState<Hit[]>([]);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "missing">("idle");

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      setState("loading");
      void loadPagefind().then(async (pagefind) => {
        if (cancelled) return;
        if (!pagefind) {
          setHits([]);
          setState("missing");
          return;
        }
        const tokens = queryTokens(trimmed);
        if (tokens.length === 0) {
          setHits([]);
          setState("ready");
          return;
        }
        const search = await pagefind.search(trimmed);
        const loaded = await Promise.all(
          search.results.slice(0, 24).map(async (result) => ({ result, data: await result.data() })),
        );
        if (cancelled) return;
        const lexical = loaded.filter((item) =>
          keepSearchHit(
            trimmed,
            item.data.meta?.title || "",
            `${item.data.content ?? ""} ${item.data.excerpt ?? ""}`,
            item.result.score ?? 0,
            0,
          ),
        );
        const best = lexical.reduce((max, item) => Math.max(max, item.result.score ?? 0), 0);
        const kept = lexical.filter((item) =>
          keepSearchHit(
            trimmed,
            item.data.meta?.title || "",
            `${item.data.content ?? ""} ${item.data.excerpt ?? ""}`,
            item.result.score ?? 0,
            best,
          ),
        );
        setHits(
          kept.slice(0, resultLimit).map((item) => ({
            url: item.data.url,
            title: item.data.meta?.title || item.data.url,
            excerpt: snippetFrom(
              item.data.meta?.title || "",
              item.data.content || item.data.excerpt.replace(/<\/?mark>/gi, ""),
              trimmed,
            ),
          })),
        );
        setState("ready");
      });
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query]);

  const trimmed = query.trim();
  if (!trimmed || queryTokens(trimmed).length === 0) return { hits: [] as Hit[], state: "ready" as const };
  return { hits, state };
}

function NoMatch({ query, onNavigate }: { query: string; onNavigate?: () => void }) {
  return (
    <div className="px-3 py-2">
      <p className="text-sm leading-6 text-[var(--gc-brown-soft)]">No guides match &quot;{query.trim()}&quot;</p>
      <ul className="mt-2">
        {popularHubs.map((hub) => (
          <li key={hub.href}>
            <Link href={hub.href} onClick={onNavigate} className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--gc-accent)] underline-offset-4 hover:underline">
              {hub.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ResultList({
  hits,
  state,
  query,
  onNavigate,
  variant,
}: {
  hits: Hit[];
  state: string;
  query: string;
  onNavigate?: () => void;
  variant: "dialog" | "inline";
}) {
  const trimmed = query.trim();
  if (!trimmed) return variant === "dialog" ? <QuickLinks onNavigate={onNavigate} /> : null;
  if (queryTokens(trimmed).length === 0) return <NoMatch query={trimmed} onNavigate={onNavigate} />;
  if (state === "loading" || state === "idle") {
    return <p className="px-3 py-2 text-sm text-[var(--gc-brown-soft)]">Searching guides…</p>;
  }
  if (state === "missing") {
    return (
      <p className="px-3 py-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
        The search index is built with the site. Until then, browse the{" "}
        <Link href="/library" onClick={onNavigate} className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          A–Z index
        </Link>
        .
      </p>
    );
  }
  if (hits.length === 0) return <NoMatch query={trimmed} onNavigate={onNavigate} />;
  return (
    <ul aria-label="Search results">
      {hits.map((hit) => (
        <li key={hit.url}>
          <Link
            href={hit.url}
            onClick={onNavigate}
            className="block min-h-11 rounded-xl px-3 py-2 text-inherit no-underline hover:bg-white/80"
          >
            <span className="block font-serif text-lg text-[var(--gc-brown-deep)]">{hit.title}</span>
            <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">
              <Excerpt excerpt={hit.excerpt} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteSearch({
  variant,
  guideCount,
  open = false,
  onClose,
}: {
  variant: "dialog" | "inline";
  guideCount: number;
  open?: boolean;
  onClose?: () => void;
}) {
  const [query, setQuery] = useState("");
  const { hits, state } = useGuideSearch(variant === "dialog" && !open ? "" : query);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const listId = useId();

  useEffect(() => {
    if (variant !== "dialog" || !open) return;
    inputRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose?.();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = [...dialogRef.current.querySelectorAll<HTMLElement>("a[href], button, input")];
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, variant]);

  const field = (
    <label className="block">
      <span className="sr-only">Search guides</span>
      <span className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--gc-line)] bg-white/90 px-3 focus-within:border-[var(--gc-accent)]">
        <SearchIcon />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          type="search"
          enterKeyHint="search"
          placeholder={`Search ${guideCount} guides`}
          aria-controls={listId}
          className="search-field min-h-11 w-full bg-transparent text-base text-[var(--gc-brown-deep)]"
        />
      </span>
    </label>
  );

  const results = (
    <div id={listId} aria-live="polite" className="mt-3 min-h-0 flex-1 overflow-y-auto pb-2 xl:max-h-[50vh] xl:flex-none">
      <ResultList hits={hits} state={state} query={query} onNavigate={onClose} variant={variant} />
    </div>
  );

  if (variant === "inline") {
    return (
      <div>
        {field}
        {results}
      </div>
    );
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex overflow-x-hidden bg-[var(--gc-surface)] xl:items-start xl:justify-center xl:bg-[rgba(20,48,71,0.45)] xl:px-4 xl:py-24">
      <button type="button" aria-label="Close search" className="absolute inset-0 hidden cursor-default xl:block" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex h-dvh w-full flex-col overflow-x-hidden bg-[var(--gc-surface)] px-4 py-3 xl:h-auto xl:max-h-[80vh] xl:max-w-xl xl:rounded-2xl xl:border xl:border-[var(--gc-line)] xl:p-4 xl:shadow-[0_18px_40px_rgba(59,42,26,0.18)]"
      >
        <div className="flex h-16 shrink-0 items-center justify-between gap-3 xl:h-auto">
          <h2 id={titleId} className="font-serif text-2xl text-[var(--gc-brown-deep)]">
            Search
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold text-[var(--gc-accent)]"
          >
            Close
          </button>
        </div>
        {field}
        {results}
      </div>
    </div>
  );
}

export function SearchButton({ open, controls, onClick }: { open: boolean; controls: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label="Search guides"
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
      className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--gc-accent)] hover:bg-white/75"
    >
      <SearchIcon />
    </button>
  );
}
