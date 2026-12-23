"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { textLinkClass } from "@/components/tools/tool-page";
import type { LeoInstagramReel } from "@/content/leo-instagram";
import { leoTopics, type LeoTopic } from "@/data/leo-videos";

type Filter = "All" | LeoTopic;

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const EMBED_SRC = "https://www.instagram.com/embed.js";

/** Loads Instagram's official embed script once, on demand. */
function loadInstagramEmbed(): Promise<void> {
  if (window.instgrm) return Promise.resolve();
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = EMBED_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error("Instagram embed failed to load")), { once: true });
  });
}

const gearLabel = (path: string) => (path.startsWith("/gear") ? "Shop the gear" : "Shop");

function ReelIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 drop-shadow sm:h-5 sm:w-5" fill="none" stroke="white" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M3 8.5h18M8.5 3l3 5.5M14.5 3l3 5.5" />
      <path d="M10.5 11.5v5l4-2.5z" fill="white" stroke="none" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 drop-shadow sm:h-5 sm:w-5" fill="white">
      <path d="M14.5 2.5 21.5 9.5l-1.4 1.4-.9-.3-3.4 3.4.3 3.3-1.4 1.4-3.6-3.6-4.6 4.6-.7-.7 4.6-4.6-3.6-3.6 1.4-1.4 3.3.3 3.4-3.4-.3-.9z" />
    </svg>
  );
}

export function LeoInstagramGrid({ reels }: { reels: readonly LeoInstagramReel[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const embedRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const shown = filter === "All" ? reels : reels.filter((reel) => reel.topic === filter);
  const usedTopics = leoTopics.filter((topic) => reels.some((reel) => reel.topic === topic));
  const tabs: { id: Filter; label: string }[] = [
    { id: "All", label: `All (${reels.length})` },
    ...usedTopics.map((topic) => ({ id: topic, label: topic })),
  ];
  const current = openIndex === null ? null : shown[openIndex];

  const open = (index: number, target: HTMLElement) => {
    openerRef.current = target;
    setOpenIndex(index);
  };
  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((index) => (index === null ? index : (index + delta + shown.length) % shown.length)),
    [shown.length],
  );

  // Open/close the native modal dialog and restore focus to the tile.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
      closeRef.current?.focus();
    } else if (!current && dialog.open) {
      dialog.close();
    }
    if (!current) {
      document.documentElement.style.overflow = "";
      openerRef.current?.focus();
      openerRef.current = null;
    }
  }, [current]);

  // Build the Instagram blockquote for the current reel and ask embed.js to render it.
  useEffect(() => {
    const host = embedRef.current;
    if (!current || !host) return;
    let cancelled = false;
    host.replaceChildren();
    const quote = document.createElement("blockquote");
    quote.className = "instagram-media";
    quote.setAttribute("data-instgrm-permalink", current.url);
    quote.setAttribute("data-instgrm-version", "14");
    quote.style.margin = "0";
    quote.style.width = "100%";
    const fallback = document.createElement("a");
    fallback.href = current.url;
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    const img = document.createElement("img");
    img.src = current.cover;
    img.alt = `${current.title} (watch on Instagram)`;
    img.style.width = "100%";
    img.style.aspectRatio = "9 / 16";
    img.style.objectFit = "cover";
    img.style.borderRadius = "12px";
    fallback.appendChild(img);
    quote.appendChild(fallback);
    host.appendChild(quote);
    loadInstagramEmbed()
      .then(() => {
        if (!cancelled) window.instgrm?.Embeds.process();
      })
      .catch(() => {
        /* The cover and the "Watch on Instagram" link still work. */
      });
    return () => {
      cancelled = true;
    };
  }, [current]);

  return (
    <div>
      <div role="group" aria-label="Filter videos by topic" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = tab.id === filter;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(tab.id);
                setOpenIndex(null);
              }}
              className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${
                active
                  ? "border-[var(--gc-brown-deep)] bg-[var(--gc-brown-deep)] text-[var(--gc-surface)]"
                  : "border-[var(--gc-line)] bg-white/70 text-[var(--gc-brown-deep)] hover:border-[var(--gc-gold)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "video" : "videos"}
      </p>

      <ul className="mt-6 grid max-w-3xl grid-cols-3 gap-1">
        {shown.map((reel, index) => (
          <li key={reel.code}>
            <button
              type="button"
              onClick={(event) => open(index, event.currentTarget)}
              className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden bg-[#f3e9d6] focus-visible:outline-3 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--gc-gold)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={reel.cover}
                alt=""
                width={540}
                height={960}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition-opacity group-hover:opacity-90"
              />
              <span className="absolute top-1.5 right-1.5 flex gap-1 sm:top-2 sm:right-2">
                {reel.pinned ? <PinIcon /> : null}
                <ReelIcon />
              </span>
              <span className="sr-only">
                {reel.pinned ? "Pinned reel: " : "Play reel: "}
                {reel.title}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="leo-reel-title"
        onClose={close}
        onCancel={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
        }}
        className="m-auto max-h-[100dvh] w-full max-w-md overflow-y-auto rounded-none bg-[var(--gc-surface,#fffaf0)] p-0 text-[var(--gc-brown-deep)] backdrop:bg-black/80 sm:rounded-2xl"
      >
        {current ? (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-3 px-4 py-2">
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--gc-brown-soft)] uppercase">
                {(openIndex ?? 0) + 1} of {shown.length}
                {current.pinned ? " · Pinned" : ""}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close video"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-2xl leading-none hover:bg-black/5"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div ref={embedRef} className="mx-auto w-full max-w-[400px] px-2" />
            <div className="px-4 pt-3 pb-4">
              <h3 id="leo-reel-title" className="font-serif text-xl leading-snug">
                {current.title}
              </h3>
              {current.topic ? (
                <p className="mt-1 text-sm text-[var(--gc-brown-soft)]">Topic: {current.topic}</p>
              ) : null}
              {current.relatedGuide || current.relatedGear ? (
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {current.relatedGuide ? (
                    <Link href={current.relatedGuide} className={textLinkClass}>
                      Read the guide
                    </Link>
                  ) : null}
                  {current.relatedGear ? (
                    <Link href={current.relatedGear} className={textLinkClass}>
                      {gearLabel(current.relatedGear)}
                    </Link>
                  ) : null}
                </p>
              ) : null}
              <p className="mt-3">
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--gc-gold)] px-5 text-sm font-semibold text-[var(--gc-brown-deep)] no-underline hover:bg-[var(--gc-gold-soft)]"
                >
                  Watch on Instagram<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] px-4 text-sm font-semibold hover:border-[var(--gc-gold)]"
                >
                  <span aria-hidden="true">←&nbsp;</span>Previous<span className="sr-only"> video</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] px-4 text-sm font-semibold hover:border-[var(--gc-gold)]"
                >
                  Next<span className="sr-only"> video</span>
                  <span aria-hidden="true">&nbsp;→</span>
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
