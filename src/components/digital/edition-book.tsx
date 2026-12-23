"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EditionShare } from "@/components/digital/edition-share";
import { EditionSeal } from "@/components/digital/edition-seal";
import { bookPages, romanNumeral, type BookPage, type BookPhoto } from "@/lib/digital/book-pages";
import { filmLength } from "@/lib/digital/films";
import { formatEditionDate } from "@/lib/digital/stages";
import type { DigitalSource } from "@/lib/digital/source";
import "./edition-book.css";

/**
 * The Digital Edition as a bound book: a linen-and-leather look pine cover with gold-foil title and
 * seal, cream paper, chapter openers, full-bleed and matted photographs, film pages, and a closing
 * dedication. One page on phones, a two-page spread on wide screens. Swipe, tap the page edges,
 * arrow keys, or the buttons turn pages. Honors prefers-reduced-motion.
 */
export function EditionBook({
  source,
  downloadHref,
  sample = false,
  share = null,
  preview = false,
}: {
  source: DigitalSource;
  /** PDF download for this edition; null hides the button. */
  downloadHref: string | null;
  share?: { url: string; qrSrc: string; cardHref: string } | null;
  sample?: boolean;
  /**
   * Embedded preview (the gift page): fits inside the page instead of filling the screen, and leaves
   * the arrow keys to the page so scrolling still works.
   */
  preview?: boolean;
}) {
  const pages = useMemo(() => bookPages(source, sample), [source, sample]);
  const [spread, setSpread] = useState(false);
  const [index, setIndex] = useState(0); // index of the left-most visible page; 0 is the closed cover
  const [turn, setTurn] = useState<{ dir: 1 | -1; from: number } | null>(null);
  const [thumbs, setThumbs] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px)");
    const update = () => setSpread(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Positions: closed cover (0), then spreads. In single mode every page is its own position.
  const positions = useMemo(() => {
    if (!spread) return pages.map((_, i) => i);
    const list = [0];
    for (let i = 1; i < pages.length; i += 2) list.push(i);
    return list;
  }, [pages, spread]);
  const positionIndex = Math.max(0, positions.findIndex((start, i) => index >= start && (i === positions.length - 1 || index < positions[i + 1]!)));

  const go = useCallback(
    (dir: 1 | -1) => {
      if (turn) return;
      const next = positionIndex + dir;
      if (next < 0 || next >= positions.length) return;
      setTurn({ dir, from: index });
      setIndex(positions[next]!);
      window.setTimeout(() => setTurn(null), 720);
    },
    [turn, positionIndex, positions, index],
  );

  // #page=N opens the book at that page (links and previews).
  useEffect(() => {
    const match = /^#page=(\d+)$/.exec(window.location.hash);
    if (!match) return;
    const page = Math.min(pages.length - 1, Number(match[1]));
    const target = [...positions].reverse().find((start) => start <= page) ?? 0;
    setIndex(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run when the layout mode is known
  }, [spread]);

  const jump = (page: number) => {
    setTurn(null);
    const target = [...positions].reverse().find((start) => start <= page) ?? 0;
    setIndex(target);
    setThumbs(false);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "VIDEO" || target.tagName === "INPUT")) return;
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    if (preview) return;
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, preview]);

  const visible = spread && index > 0 ? [index, index + 1].filter((i) => i < pages.length) : [index];
  const closed = index === 0;
  const atEnd = positionIndex >= positions.length - 1;
  const label = closed
    ? "Cover"
    : visible.length === 2
      ? "Pages " + visible[0] + "–" + visible[visible.length - 1]
      : "Page " + index + " of " + (pages.length - 1);

  return (
    <div className={"eb-stage" + (preview ? " eb-preview" : "")}>
      {sample && !preview ? <p className="eb-sample">Sample edition. Barley is not a registered dog. Sample photos: Pexels.</p> : null}
      <div
        className={"eb-scene" + (spread ? " eb-spread" : "") + (closed ? " eb-closed" : "")}
        onTouchStart={(event) => {
          const t = event.touches[0];
          if (t) touch.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(event) => {
          const start = touch.current;
          const t = event.changedTouches[0];
          touch.current = null;
          if (!start || !t) return;
          const dx = t.clientX - start.x;
          const dy = t.clientY - start.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1);
        }}
      >
        <div className={"eb-book" + (spread && !closed ? " eb-open" : "")} aria-live="polite">
          {spread && !closed ? <div className="eb-stack eb-stack-left" aria-hidden="true" /> : null}
          {!atEnd || closed ? <div className="eb-stack eb-stack-right" aria-hidden="true" /> : null}
          {visible.map((pageIndex, side) => {
            const page = pages[pageIndex];
            if (!page) return null;
            return (
              <div
                key={pageIndex + "-" + (turn ? "t" : "s")}
                className={
                  "eb-page" +
                  (spread && !closed ? (side === 0 ? " eb-left" : " eb-right") : "") +
                  (page.kind === "cover" || page.kind === "back" ? " eb-board" : "") +
                  (turn ? (turn.dir === 1 ? " eb-turn-next" : " eb-turn-prev") : "")
                }
              >
                <PageContent page={page} number={pageIndex} />
                {spread && !closed ? <span className={"eb-gutter " + (side === 0 ? "eb-gutter-left" : "eb-gutter-right")} aria-hidden="true" /> : null}
              </div>
            );
          })}
          {turn && spread && !closed ? <span className={"eb-curl " + (turn.dir === 1 ? "eb-curl-next" : "eb-curl-prev")} aria-hidden="true" /> : null}
          {!closed ? (
            <>
              <button type="button" className="eb-edge eb-edge-left" onClick={() => go(-1)} aria-label="Previous page" tabIndex={-1} disabled={positionIndex === 0} />
              <button type="button" className="eb-edge eb-edge-right" onClick={() => go(1)} aria-label="Next page" tabIndex={-1} disabled={atEnd} />
            </>
          ) : (
            <button type="button" className="eb-edge eb-edge-open" onClick={() => go(1)} aria-label="Open the book" />
          )}
        </div>
      </div>

      <div className="eb-controls">
        <button type="button" className="eb-btn" onClick={() => go(-1)} disabled={positionIndex === 0} aria-label="Previous page">
          ‹
        </button>
        <button type="button" className="eb-indicator" onClick={() => setThumbs((value) => !value)} aria-expanded={thumbs}>
          {closed ? "Tap the cover to open" : label}
        </button>
        <button type="button" className="eb-btn" onClick={() => go(1)} disabled={atEnd} aria-label="Next page">
          ›
        </button>
        {downloadHref ? (
          <a className="eb-download" href={downloadHref} download>
            Download PDF
          </a>
        ) : null}
        {share ? (
          <button type="button" className="eb-download eb-share-btn" onClick={() => setShareOpen((value) => !value)} aria-expanded={shareOpen}>
            Share
          </button>
        ) : null}
      </div>

      {share && shareOpen ? (
        <div className="eb-share-panel">
          <p className="eb-share-title">Share {source.name}&apos;s book</p>
          <p className="eb-share-note">Anyone with the private link can open the book. It is not listed or searchable.</p>
          <EditionShare url={share.url} name={source.name} qrSrc={share.qrSrc} cardHref={share.cardHref} />
        </div>
      ) : null}

      {thumbs ? (
        <nav className="eb-thumbs" aria-label="Pages">
          {pages.map((page, pageIndex) => (
            <button
              key={pageIndex}
              type="button"
              onClick={() => jump(pageIndex)}
              aria-current={visible.includes(pageIndex) ? "page" : undefined}
              className={"eb-thumb" + (visible.includes(pageIndex) ? " eb-thumb-on" : "")}
            >
              <Thumb page={page} />
              <span>{pageIndex === 0 ? "Cover" : pageIndex}</span>
            </button>
          ))}
        </nav>
      ) : null}
    </div>
  );
}

function Thumb({ page }: { page: BookPage }) {
  const src =
    page.kind === "hero" || page.kind === "matted" ? page.photo.src : page.kind === "pair" ? page.photos[0]?.src : page.kind === "cover" ? page.photo?.src : null;
  if (page.kind === "film") return <span className="eb-thumb-film" aria-hidden="true" />;
  if (!src) return <span className={"eb-thumb-blank" + (page.kind === "cover" || page.kind === "back" ? " eb-thumb-cover" : "")} aria-hidden="true" />;
  // eslint-disable-next-line @next/next/no-img-element -- signed storage URL
  return <img src={src} alt="" loading="lazy" decoding="async" />;
}

function Photo({ photo, className }: { photo: BookPhoto; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- signed storage URL
  return <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className={className} draggable={false} />;
}

function Caption({ photo, light = false }: { photo: BookPhoto; light?: boolean }) {
  const date = formatEditionDate(photo.date);
  if (!photo.caption && !date && !photo.label) return null;
  return (
    <figcaption className={"eb-caption" + (light ? " eb-caption-light" : "")}>
      {photo.label ? <span className="eb-kicker">{photo.label}</span> : null}
      {photo.caption ? <span className="eb-caption-text">{photo.caption}</span> : null}
      {date ? <span className="eb-caption-date">{date}</span> : null}
    </figcaption>
  );
}

function Moments({ moments }: { moments: { id: string; date: string; title: string; body: string | null }[] }) {
  if (moments.length === 0) return null;
  return (
    <ol className="eb-moments">
      {moments.map((moment) => (
        <li key={moment.id}>
          <span className="eb-caption-date">{formatEditionDate(moment.date)}</span>
          <span className="eb-moment-title">{moment.title}</span>
          {moment.body ? <span className="eb-moment-body">{moment.body}</span> : null}
        </li>
      ))}
    </ol>
  );
}

function PageContent({ page, number }: { page: BookPage; number: number }) {
  switch (page.kind) {
    case "cover":
      return (
        <div className="eb-cover">
          <div className="eb-cover-frame">
            <EditionSeal size={76} onDark />
            <p className="eb-foil-small">The Digital Edition</p>
            {page.photo ? (
              <div className="eb-cover-photo">
                <Photo photo={page.photo} className="eb-img" />
              </div>
            ) : null}
            <h1 className="eb-foil-title">{page.name}</h1>
            {page.years ? <p className="eb-foil-small">{page.years}</p> : null}
            <p className="eb-foil-small eb-cover-foot">Golden Chronicle</p>
          </div>
          <span className="eb-spine" aria-hidden="true" />
        </div>
      );
    case "endpaper":
      return (
        <div className="eb-endpaper" aria-hidden="true">
          <EditionSeal size={64} />
        </div>
      );
    case "title":
      return (
        <div className="eb-paper eb-center">
          <p className="eb-kicker">The Chronicle of</p>
          <h2 className="eb-display">{page.name}</h2>
          <span className="eb-rule" />
          {page.years ? <p className="eb-sub">{page.years}</p> : null}
          {page.memorial ? <p className="eb-sub eb-italic">In loving memory</p> : null}
          {page.dedication ? <p className="eb-dedication">{page.dedication}</p> : null}
        </div>
      );
    case "chapter":
      return (
        <div className="eb-paper eb-center">
          <p className="eb-chapter-numeral">{romanNumeral(page.number)}</p>
          <span className="eb-rule" />
          <h2 className="eb-chapter-title">{page.title}</h2>
          <p className="eb-sub eb-italic">{page.line}</p>
          {page.range ? <p className="eb-caption-date">{page.range}</p> : null}
          <Moments moments={page.moments} />
        </div>
      );
    case "moments":
      return (
        <div className="eb-paper eb-center">
          <p className="eb-kicker">{page.chapter}</p>
          <span className="eb-rule" />
          <Moments moments={page.moments} />
        </div>
      );
    case "hero":
      return (
        <figure className="eb-hero">
          <Photo photo={page.photo} className="eb-img" />
          <Caption photo={page.photo} light />
        </figure>
      );
    case "matted":
      return (
        <figure className={"eb-paper eb-matted" + (page.photo.portrait ? " eb-portrait" : "")}>
          <div className="eb-mat">
            <Photo photo={page.photo} className="eb-img-contain" />
          </div>
          <Caption photo={page.photo} />
        </figure>
      );
    case "pair":
      return (
        <div className="eb-paper eb-pair">
          {page.photos.map((photo, i) => (
            <figure key={i} className="eb-pair-item">
              <div className="eb-mat">
                <Photo photo={photo} className="eb-img" />
              </div>
              <Caption photo={photo} />
            </figure>
          ))}
        </div>
      );
    case "films":
      return (
        <div className="eb-paper eb-center" id={number === 0 ? undefined : "films"}>
          <p className="eb-kicker">Films</p>
          <span className="eb-rule" />
          <h2 className="eb-chapter-title">In motion</h2>
          <ol className="eb-film-list">
            {page.films.map((film) => (
              <li key={film.id}>
                <span className="eb-moment-title">{film.title}</span>
                <span className="eb-caption-date">{[formatEditionDate(film.date), filmLength(film.durationSeconds)].filter(Boolean).join(" · ")}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case "film":
      return (
        <figure className="eb-paper eb-film">
          <p className="eb-kicker">Film</p>
          <div className="eb-film-frame">
            <video
              src={page.film.url}
              poster={page.still ?? undefined}
              controls
              playsInline
              preload="metadata"
              aria-label={page.film.title}
              onTouchStart={(event) => event.stopPropagation()}
              onTouchEnd={(event) => event.stopPropagation()}
            />
          </div>
          <figcaption className="eb-caption">
            <span className="eb-caption-text">{page.film.title}</span>
            {page.film.date ? <span className="eb-caption-date">{formatEditionDate(page.film.date)}</span> : null}
          </figcaption>
        </figure>
      );
    case "dedication":
      return (
        <div className="eb-paper eb-center">
          <EditionSeal size={70} />
          <span className="eb-rule" />
          <p className="eb-dedication">{page.dedication ?? (page.memorial ? "In loving memory of " + page.name + "." : "For " + page.name + ", and every chapter still to come.")}</p>
          <p className="eb-sub eb-italic">And the story goes on.</p>
        </div>
      );
    case "back":
      return (
        <div className="eb-cover eb-back">
          <div className="eb-cover-frame eb-center">
            <EditionSeal size={110} onDark />
            <p className="eb-foil-small eb-cover-foot">Made with Golden Chronicle</p>
          </div>
        </div>
      );
  }
}
