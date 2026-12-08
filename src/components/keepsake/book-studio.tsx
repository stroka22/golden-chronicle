"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { BookPageView, type PreviewSheet } from "@/components/keepsake/book-page-view";
import { buttonClass, inputClass, labelClass, quietButtonClass } from "@/components/ui";
import { formatIsoDate } from "@/lib/dates";
import { applyPageLayout, arrangeKeepsakePages, orderForBook } from "@/lib/keepsake/arrange";
import { milestoneLabel } from "@/lib/keepsake/milestones";
import { layoutLabels, trimLabels, type KeepsakeLayout, type KeepsakePageDraft, type TrimSize } from "@/lib/keepsake/types";
import type { ChroniclePhoto } from "@/lib/keepsake/types";
import { saveKeepsakeBook } from "@/server/photo-actions";

type BookInitial = {
  title: string;
  yearsLabel: string;
  dedication: string;
  trimSize: TrimSize;
  notifyEmail: string;
  pages: KeepsakePageDraft[];
};

function stampOf(value: {
  title: string;
  yearsLabel: string;
  dedication: string;
  trimSize: TrimSize;
  notifyEmail: string;
  pages: KeepsakePageDraft[];
}) {
  return JSON.stringify(value);
}

export function BookStudio({
  chronicleId,
  chronicleName,
  photos,
  initial,
  defaults,
  libraryHref,
  sample = false,
}: {
  chronicleId?: string;
  chronicleName: string;
  photos: ChroniclePhoto[];
  initial: BookInitial | null;
  defaults?: { title?: string; yearsLabel?: string; dedication?: string };
  libraryHref: string;
  sample?: boolean;
}) {
  const ordered = useMemo(() => orderForBook(photos), [photos]);
  const startingPages = initial?.pages?.length ? initial.pages : arrangeKeepsakePages(ordered);
  const [title, setTitle] = useState(initial?.title || defaults?.title || chronicleName);
  const [yearsLabel, setYearsLabel] = useState(initial?.yearsLabel || defaults?.yearsLabel || "");
  const [dedication, setDedication] = useState(initial?.dedication || defaults?.dedication || "");
  const [trimSize, setTrimSize] = useState<TrimSize>(initial?.trimSize ?? "square_8");
  const [notifyEmail, setNotifyEmail] = useState(initial?.notifyEmail ?? "");
  const [included, setIncluded] = useState<string[]>(() => {
    const fromBook = (initial?.pages ?? []).flatMap((page) => page.photoIds);
    const known = fromBook.filter((id) => ordered.some((photo) => photo.id === id));
    return known.length > 0 ? known : ordered.map((photo) => photo.id);
  });
  const [pages, setPages] = useState<KeepsakePageDraft[]>(startingPages);
  const [cursor, setCursor] = useState(0);
  const [notice, setNotice] = useState(sample ? "Sample book. Nothing is stored." : "");
  const [pending, setPending] = useState(false);
  const [savedStamp, setSavedStamp] = useState(() =>
    initial
      ? stampOf({
          title: initial.title || chronicleName,
          yearsLabel: initial.yearsLabel,
          dedication: initial.dedication,
          trimSize: initial.trimSize,
          notifyEmail: initial.notifyEmail,
          pages: startingPages,
        })
      : "",
  );
  const scroller = useRef<HTMLDivElement>(null);
  const dirty =
    stampOf({ title, yearsLabel, dedication, trimSize, notifyEmail, pages }) !== savedStamp;

  const preview: PreviewSheet[] = [
    { kind: "title", title: title || chronicleName, years: yearsLabel, dedication },
    ...pages.map((page) => ({
      kind: "photos" as const,
      layout: page.layout,
      photos: page.photoIds.map((id) => {
        const photo = ordered.find((item) => item.id === id);
        return {
          id,
          url: photo?.url ?? "",
          caption: photo?.caption ?? null,
          milestone: photo?.milestone ?? null,
        };
      }),
    })),
  ];
  const safeCursor = Math.min(cursor, Math.max(0, preview.length - 1));
  const spreadStart = safeCursor % 2 === 0 ? safeCursor : safeCursor - 1;
  const photoIndex = safeCursor > 0 ? safeCursor - 1 : pages.length > 0 ? 0 : null;
  const activePage = photoIndex == null ? null : pages[photoIndex] ?? null;
  const editingSheet = photoIndex == null ? -1 : photoIndex + 1;

  function go(next: number) {
    const clamped = Math.max(0, Math.min(preview.length - 1, next));
    setCursor(clamped);
    const node = scroller.current;
    if (!node) return;
    node.scrollTo({ left: clamped * node.clientWidth, behavior: "smooth" });
  }

  function reflow(ids: string[]) {
    const chosen = ordered.filter((photo) => ids.includes(photo.id));
    setIncluded(ids);
    setPages(arrangeKeepsakePages(chosen));
    setCursor(0);
  }

  function togglePhoto(id: string) {
    const next = included.includes(id) ? included.filter((item) => item !== id) : [...included, id];
    reflow(ordered.map((photo) => photo.id).filter((photoId) => next.includes(photoId)));
  }

  async function save(emailOverride?: string) {
    const email = emailOverride ?? notifyEmail;
    if (sample || !chronicleId) {
      setNotifyEmail(email);
      setSavedStamp(stampOf({ title, yearsLabel, dedication, trimSize, notifyEmail: email, pages }));
      setNotice(email && email !== notifyEmail ? "Sample only. That address was not stored." : "Sample book. Nothing was stored.");
      return;
    }
    setPending(true);
    const result = await saveKeepsakeBook({
      chronicleId,
      title,
      yearsLabel,
      dedication,
      trimSize,
      notifyEmail: email,
      pages,
    });
    setPending(false);
    if (!result.ok) {
      setNotice(result.message);
      return;
    }
    setNotifyEmail(email);
    setSavedStamp(stampOf({ title, yearsLabel, dedication, trimSize, notifyEmail: email, pages }));
    setNotice(email ? "Book saved. The hardcover note is kept here and is not sent." : "Book saved.");
  }

  const downloadHref = sample ? "/keepsake/preview/pdf" : chronicleId ? `/api/keepsake/${chronicleId}/pdf` : "";

  return (
    <div className="grid w-full min-w-0 gap-8 [&>*]:min-w-0 [&>*]:max-w-full">
      <div className="flex w-full min-w-0 flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 max-w-full">
          <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">Keepsake book</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">{chronicleName}</h1>
          <p className="mt-2 max-w-full text-sm leading-6 text-[var(--gc-brown-soft)] sm:max-w-xl">
            The digital edition is free. Pages are composed at a photo-book trim with a 0.125 inch bleed, so the same file can go to a hardcover press later.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={`${buttonClass} disabled:opacity-50`} disabled={pending} onClick={() => void save()}>
            {pending ? "Saving…" : "Save book"}
          </button>
          {downloadHref && !dirty ? (
            <a className={`${quietButtonClass} no-underline`} href={downloadHref}>
              Download free PDF
            </a>
          ) : (
            <button type="button" className={`${quietButtonClass} opacity-50`} disabled>
              Download free PDF
            </button>
          )}
        </div>
      </div>
      {notice ? (
        <p role="status" className="rounded-2xl border border-[var(--gc-line)] bg-white/80 px-4 py-3 text-sm leading-6">
          {notice}
          {dirty && downloadHref ? " Save the book before downloading." : ""}
        </p>
      ) : null}

      {ordered.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-[var(--gc-line)] px-4 py-6 text-sm leading-6 text-[var(--gc-brown-soft)]">
          Add photographs to this Chronicle before composing the book.{" "}
          <a className="font-semibold text-[var(--gc-accent)]" href={libraryHref}>
            Open the library
          </a>
        </p>
      ) : (
        <section aria-labelledby="preview-heading">
          <div className="flex items-end justify-between gap-3">
            <h2 id="preview-heading" className="text-3xl">
              Preview
            </h2>
            <p className="text-sm text-[var(--gc-brown-soft)]">
              <span className="md:hidden">Page {safeCursor + 1} of {preview.length}</span>
              <span className="hidden md:inline">Spread {Math.floor(spreadStart / 2) + 1} of {Math.ceil(preview.length / 2)}</span>
            </p>
          </div>
          <p className="mt-2 text-sm text-[var(--gc-brown-soft)] md:hidden">Swipe the page.</p>

          <div
            ref={scroller}
            className="mt-4 flex w-full min-w-0 max-w-full snap-x snap-mandatory overflow-x-auto md:hidden"
            onScroll={(event) => {
              const width = event.currentTarget.clientWidth || 1;
              const index = Math.round(event.currentTarget.scrollLeft / width);
              setCursor(Math.max(0, Math.min(preview.length - 1, index)));
            }}
          >
            {preview.map((sheet, index) => (
              <div key={index} className="w-full min-w-0 shrink-0 basis-full snap-center px-1">
                <div className="mx-auto w-full max-w-md overflow-hidden rounded-sm shadow-[0_16px_40px_rgba(20,48,71,0.16)]">
                  <BookPageView sheet={sheet} trim={trimSize} pageNumber={index + 1} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 hidden justify-center rounded-3xl bg-[var(--gc-accent)] px-6 py-8 md:flex">
            <div className="grid w-full max-w-4xl grid-cols-2 gap-px bg-[#d9a441]/50 shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
              {[spreadStart, spreadStart + 1].map((index) => {
                const sheet = preview[index] ?? ({ kind: "blank" } as PreviewSheet);
                const active = index === editingSheet;
                return (
                  <div key={index} className={`relative bg-[#f8f2e7] ${active ? "outline outline-2 outline-[var(--gc-gold)]" : ""}`}>
                    <BookPageView sheet={sheet} trim={trimSize} pageNumber={index + 1} />
                    <button
                      type="button"
                      className="absolute inset-0"
                      aria-label={index === 0 ? "Title page" : `Page ${index + 1}`}
                      onClick={() => setCursor(Math.max(0, Math.min(preview.length - 1, index)))}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex justify-between gap-3 md:hidden">
            <button type="button" className={quietButtonClass} onClick={() => go(safeCursor - 1)} disabled={safeCursor <= 0}>
              Previous
            </button>
            <button type="button" className={quietButtonClass} onClick={() => go(safeCursor + 1)} disabled={safeCursor >= preview.length - 1}>
              Next
            </button>
          </div>
          <div className="mt-4 hidden justify-between gap-3 md:flex">
            <button type="button" className={quietButtonClass} onClick={() => go(spreadStart - 2)} disabled={spreadStart <= 0}>
              Previous spread
            </button>
            <button type="button" className={quietButtonClass} onClick={() => go(spreadStart + 2)} disabled={spreadStart + 2 >= preview.length}>
              Next spread
            </button>
          </div>

          <div className="mt-5">
            <p className="text-sm font-semibold">{safeCursor === 0 ? "Layout for the first photograph" : "Layout for this page"}</p>
            {activePage ? (
              <div className="mt-2 flex max-w-full flex-wrap gap-2">
                {(Object.keys(layoutLabels) as KeepsakeLayout[]).map((layout) => {
                  const before = photoIndex == null ? 0 : pages.slice(0, photoIndex).reduce((sum, page) => sum + page.photoIds.length, 0);
                  const total = pages.reduce((sum, page) => sum + page.photoIds.length, 0);
                  const disabled = layout === "two_up" && before + 1 >= total;
                  return (
                    <button
                      key={layout}
                      type="button"
                      aria-pressed={activePage.layout === layout}
                      disabled={disabled}
                      className={`${activePage.layout === layout ? buttonClass : quietButtonClass} disabled:opacity-40`}
                      onClick={() => {
                        if (photoIndex == null || disabled) return;
                        setPages((current) => applyPageLayout(current, photoIndex, layout));
                      }}
                    >
                      {layoutLabels[layout]}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">The title page carries the name, the years, and one dedication line.</p>
            )}
          </div>
        </section>
      )}

      <section className="rounded-3xl border border-[var(--gc-line)] bg-white/70 p-4 sm:p-5" aria-labelledby="title-page-heading">
        <h2 id="title-page-heading" className="text-3xl">
          Title page
        </h2>
        <div className="mt-4 grid gap-4">
          <label className={labelClass}>
            Name
            <input className={inputClass} maxLength={80} value={title} onChange={(event) => setTitle(event.target.value)} />
          </label>
          <label className={labelClass}>
            Years
            <input className={inputClass} maxLength={40} value={yearsLabel} onChange={(event) => setYearsLabel(event.target.value)} placeholder="2016 – 2024" />
          </label>
          <label className={labelClass}>
            Dedication
            <textarea className={`${inputClass} min-h-24`} maxLength={280} value={dedication} onChange={(event) => setDedication(event.target.value)} />
          </label>
          <fieldset className="grid gap-2">
            <legend className="text-sm font-semibold">Trim</legend>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(trimLabels) as TrimSize[]).map((size) => (
                <label key={size} className={`${trimSize === size ? buttonClass : quietButtonClass} cursor-pointer`}>
                  <input
                    className="sr-only"
                    type="radio"
                    name="trim_size"
                    value={size}
                    checked={trimSize === size}
                    onChange={() => setTrimSize(size)}
                  />
                  {trimLabels[size]}
                </label>
              ))}
            </div>
            <p className="text-sm text-[var(--gc-brown-soft)]">Both sizes include a 0.125 inch bleed on every edge.</p>
          </fieldset>
        </div>
      </section>

      {ordered.length > 0 ? (
        <section aria-labelledby="choose-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="choose-heading" className="text-3xl">
              Photographs
            </h2>
            <button type="button" className={quietButtonClass} onClick={() => reflow(ordered.map((photo) => photo.id))}>
              Use all, by date
            </button>
          </div>
          <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
            Everything is included at first, in date order, with the cover photograph opening the book. Changing the set rearranges the pages.
          </p>
          <ul className="mt-4 grid gap-2">
            {ordered.map((photo) => (
              <li key={photo.id}>
                <label className="flex min-h-11 items-center gap-3 rounded-2xl border border-[var(--gc-line)] bg-white/70 px-3 py-2">
                  <input
                    type="checkbox"
                    className="size-5"
                    checked={included.includes(photo.id)}
                    onChange={() => togglePhoto(photo.id)}
                  />
                  <Image src={photo.url} alt="" width={64} height={64} unoptimized className="size-12 rounded-lg object-cover" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{photo.caption || milestoneLabel(photo.milestone) || "Untitled plate"}</span>
                    <span className="block text-xs text-[var(--gc-brown-soft)]">
                      {photo.takenOn ? formatIsoDate(photo.takenOn) : "Undated"}
                      {photo.isCover ? " · Cover" : ""}
                    </span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="rounded-3xl border border-[var(--gc-gold)] bg-white/75 p-5" aria-labelledby="hardcover-heading">
        <p className="text-xs font-semibold tracking-[0.22em] text-[var(--gc-accent)] uppercase">Hardcover edition</p>
        <h2 id="hardcover-heading" className="mt-2 text-3xl">
          Coming soon
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">
          A printed hardcover is not open yet. Leave an email if you want a note when it is. Nothing is sent today, and nothing is charged.
        </p>
        <form
          className="mt-4 flex flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const email = String(data.get("notify_email") ?? "");
            void save(email);
          }}
        >
          <label className="sr-only" htmlFor="notify_email">
            Email for the hardcover note
          </label>
          <input
            id="notify_email"
            name="notify_email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={notifyEmail}
            onChange={(event) => setNotifyEmail(event.target.value)}
            className={inputClass}
          />
          <button type="submit" className={quietButtonClass}>
            Note my interest
          </button>
        </form>
      </section>
    </div>
  );
}
