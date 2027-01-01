"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { CareGuideTopic } from "@/content/care-guide";
import {
  careGuideUpcomingTopics,
  careGuideVideoAnchor,
  careGuideVideoById,
  careGuideVideoPoster,
  careGuideVideoSrc,
  type CareGuideVideo,
} from "@/data/care-guide-videos";

const pine = "#1f3d2e";
const cranberry = "#8e2c3f";

type OpenRequest = { video: CareGuideVideo; guide?: { href: string; title: string }; autoPlay: boolean };

function PlayBadge({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const box = size === "lg" ? "h-16 w-16" : size === "sm" ? "h-10 w-10" : "h-12 w-12";
  const icon = size === "lg" ? "h-7 w-7" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span
      aria-hidden="true"
      className={`grid ${box} place-items-center rounded-full bg-white/95 shadow-[0_4px_16px_rgba(0,0,0,0.35)] ring-2 ring-[var(--gc-gold)] transition-transform group-hover:scale-105`}
    >
      <svg viewBox="0 0 24 24" className={`${icon} translate-x-[1px]`} fill={pine}>
        <path d="M8 5.5v13l10.5-6.5z" />
      </svg>
    </span>
  );
}

function DurationPill({ children }: { children: ReactNode }) {
  return (
    <span className="absolute right-2 bottom-2 rounded-full bg-black/65 px-2 py-0.5 text-[0.7rem] font-semibold text-white tabular-nums">
      {children}
    </span>
  );
}

/** 3:4 portrait crop of a Claire + Golden cover, with play button and duration. */
function VideoThumb({
  video,
  sizes,
  priority = false,
  playSize = "md",
}: {
  video: CareGuideVideo;
  sizes: string;
  priority?: boolean;
  playSize?: "sm" | "md" | "lg";
}) {
  return (
    <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#143047]">
      <Image
        src={careGuideVideoPoster(video)}
        alt=""
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      <span className="absolute inset-0 grid place-items-center">
        <PlayBadge size={playSize} />
      </span>
      <DurationPill>
        <span className="sr-only">Length </span>
        {video.duration}
      </DurationPill>
    </span>
  );
}

/** Thumbnail for a topic whose Claire short isn't published yet: Claire and her Golden, softened, with a "coming soon" pill. */
function ComingSoonThumb({ title }: { title: string }) {
  return (
    <span className="relative flex aspect-[3/4] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-[#f4e6c8]">
      <Image
        src="/images/golden-care-guide-avatar.jpg"
        alt=""
        fill
        sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw"
        className="object-cover object-[50%_30%] opacity-80 saturate-[0.85]"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1f3d2e]/85 via-[#1f3d2e]/25 to-transparent" />
      <span className="relative flex flex-col items-start gap-2 p-3">
        <span className="font-serif text-base leading-5 text-white drop-shadow sm:text-lg">{title}</span>
        <span
          className="rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-[0.12em] text-white uppercase"
          style={{ background: cranberry }}
        >
          Video coming soon
        </span>
      </span>
    </span>
  );
}

export function CareGuideGallery({
  intro,
  topics,
  seasonal,
}: {
  intro: CareGuideVideo;
  topics: CareGuideTopic[];
  seasonal: CareGuideVideo[];
}) {
  const [request, setRequest] = useState<OpenRequest | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openVideo = useCallback(
    (video: CareGuideVideo, opener: HTMLElement | null, guide?: { href: string; title: string }, autoPlay = true) => {
      openerRef.current = opener;
      setRequest({ video, guide, autoPlay });
    },
    [],
  );
  const close = useCallback(() => setRequest(null), []);

  // Open and close the native modal dialog, and restore focus to the thumbnail that opened it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (request && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
      closeRef.current?.focus();
      if (request.autoPlay) videoRef.current?.play().catch(() => undefined);
    } else if (!request && dialog.open) {
      dialog.close();
    }
    if (!request) {
      document.documentElement.style.overflow = "";
      openerRef.current?.focus({ preventScroll: true });
      openerRef.current = null;
    }
  }, [request]);

  // Deep links such as /care-guide#video-feel-the-ribs (from the Watch cards on guide pages):
  // scroll to that video's card and open its player.
  useEffect(() => {
    const fromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash.startsWith("video-")) return;
      const video = careGuideVideoById(hash.slice("video-".length));
      if (!video) return;
      const target = document.getElementById(hash);
      target?.scrollIntoView({ block: "center" });
      const opener = target?.querySelector<HTMLElement>("button[data-video-open]") ?? null;
      openVideo(video, opener, undefined, false);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [openVideo]);

  // Each published video gets its #video-<id> anchor exactly once: on the intro card, the first topic
  // card that uses it, or its seasonal card.
  const anchored = new Set<string>([intro.id]);
  const topicAnchors = topics.map((topic) =>
    topic.links.map((link) => {
      const video = careGuideVideoById(link.videoId);
      if (!video || anchored.has(video.id)) return undefined;
      anchored.add(video.id);
      return careGuideVideoAnchor(video);
    }),
  );

  const current = request?.video ?? null;
  const guideLinks = current
    ? request?.guide
      ? [request.guide, ...current.guides.filter((g) => g.href !== request.guide?.href)]
      : current.guides
    : [];

  return (
    <>
      {/* Compact visual hero */}
      <section
        aria-labelledby="care-guide-title"
        className="mt-3 overflow-hidden rounded-3xl border border-[var(--gc-line)] bg-gradient-to-br from-[#fbf3e1] via-[var(--gc-surface)] to-white/70 p-4 shadow-[0_6px_28px_rgba(59,42,26,0.08)] sm:p-6 md:p-8"
      >
        <div className="grid grid-cols-[7.25rem_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-10">
          <button
            type="button"
            id={careGuideVideoAnchor(intro)}
            data-video-open=""
            onClick={(event) => openVideo(intro, event.currentTarget)}
            aria-label={`Play ${intro.label}: ${intro.title} (${intro.duration})`}
            aria-haspopup="dialog"
            className="group block w-full scroll-mt-24 rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gc-gold)]"
          >
            <VideoThumb video={intro} priority sizes="(min-width: 768px) 240px, (min-width: 640px) 160px, 116px" playSize="md" />
          </button>
          <div className="min-w-0">
            <p className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase sm:text-xs" style={{ color: cranberry }}>
              Watch with Claire
            </p>
            <h1 id="care-guide-title" className="mt-1.5 text-[1.75rem] leading-[1.1] sm:text-4xl md:text-5xl" style={{ color: pine }}>
              The Golden Care Guide
            </h1>
            <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)] sm:text-lg sm:leading-7">
              Short videos from Claire for every part of caring for your Golden.
            </p>
            <p className="mt-3 hidden sm:block">
              <button
                type="button"
                onClick={(event) => openVideo(intro, event.currentTarget)}
                aria-haspopup="dialog"
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: pine }}
              >
                <span aria-hidden="true">▶</span> Watch Claire&rsquo;s intro · {intro.duration}
              </button>
            </p>
          </div>
        </div>

        <nav aria-label="Jump to a care topic" className="mt-4 md:mt-6">
          <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {topics.map((topic) => (
              <li key={topic.id}>
                <a
                  href={`#${topic.id}`}
                  className="flex min-h-11 items-center justify-center rounded-full border border-[var(--gc-line)] bg-white/80 px-3 text-center text-sm font-semibold no-underline transition-colors hover:border-[var(--gc-gold)] hover:bg-white sm:px-4"
                  style={{ color: pine }}
                >
                  {topic.shortLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <p className="mt-3 flex items-center gap-2 px-1 text-xs leading-5 text-[var(--gc-brown-soft)] sm:text-sm">
        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: cranberry }} />
        Educational only, not veterinary advice. Talk any change over with your vet.
      </p>

      {/* Topic sections */}
      <div id="topics" className="mt-8 grid scroll-mt-24 gap-10 sm:mt-10">
        {topics.map((topic, topicIndex) => (
          <section key={topic.id} id={topic.id} aria-labelledby={`${topic.id}-heading`} className="scroll-mt-24">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase" style={{ color: cranberry }}>
              {topic.kicker}
            </p>
            <h2 id={`${topic.id}-heading`} className="mt-1 text-2xl text-[var(--gc-brown-deep)] sm:text-3xl">
              {topic.title}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
              {topic.links.map((link, linkIndex) => {
                const video = careGuideVideoById(link.videoId);
                const anchor = topicAnchors[topicIndex]?.[linkIndex];
                const guide = { href: link.href, title: link.title };
                return (
                  <li key={link.href} id={anchor} className="flex scroll-mt-24 flex-col">
                    {video ? (
                      <button
                        type="button"
                        data-video-open=""
                        onClick={(event) => openVideo(video, event.currentTarget, guide)}
                        aria-label={`Play video: ${link.displayTitle ?? link.title} (${video.duration})`}
                        aria-haspopup="dialog"
                        className="group block w-full rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gc-gold)]"
                      >
                        <VideoThumb video={video} sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw" />
                      </button>
                    ) : (
                      <Link
                        href={link.href}
                        aria-label={`${link.title}: video coming soon, read the guide`}
                        className="group block w-full rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gc-gold)]"
                      >
                        <ComingSoonThumb title={careGuideUpcomingTopics[link.videoId] ?? link.title} />
                      </Link>
                    )}
                    <h3 className="mt-2.5 font-serif text-base leading-5 text-[var(--gc-brown-deep)] sm:text-lg sm:leading-6">
                      {link.displayTitle ?? link.title}
                    </h3>
                    <p className="mt-1 hidden text-sm leading-6 text-[var(--gc-brown-soft)] sm:block">{link.note}</p>
                    <p className="mt-auto pt-1.5 text-sm">
                      <Link
                        href={link.href}
                        className="inline-flex min-h-9 items-center font-semibold underline underline-offset-4"
                        style={{ color: pine }}
                      >
                        Read guide <span aria-hidden="true">&nbsp;→</span>
                        <span className="sr-only">: {link.title}</span>
                      </Link>
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* Seasonal & bonus shorts */}
      {seasonal.length > 0 ? (
        <section id="videos" aria-labelledby="videos-heading" className="mt-12 scroll-mt-24">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase" style={{ color: cranberry }}>
            Watch
          </p>
          <h2 id="videos-heading" className="mt-1 text-2xl sm:text-3xl" style={{ color: pine }}>
            Seasonal &amp; bonus shorts
          </h2>
          <ul className="-mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:px-0">
            {seasonal.map((video) => (
              <li
                key={video.id}
                id={anchored.has(video.id) ? undefined : careGuideVideoAnchor(video)}
                className="w-[42%] shrink-0 snap-start scroll-mt-24 sm:w-auto"
              >
                <button
                  type="button"
                  data-video-open=""
                  onClick={(event) => openVideo(video, event.currentTarget)}
                  aria-label={`Play video: ${video.title} (${video.duration})`}
                  aria-haspopup="dialog"
                  className="group block w-full rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gc-gold)]"
                >
                  <VideoThumb video={video} sizes="(min-width: 640px) 260px, 42vw" />
                </button>
                <h3 className="mt-2.5 font-serif text-base leading-5 text-[var(--gc-brown-deep)] sm:text-lg sm:leading-6">
                  {video.title}
                </h3>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Player */}
      <dialog
        ref={dialogRef}
        aria-labelledby="care-guide-player-title"
        onClose={close}
        onCancel={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-[100dvh] w-full max-w-3xl overflow-y-auto rounded-none bg-[var(--gc-surface)] p-0 text-[var(--gc-brown-deep)] backdrop:bg-black/80 sm:rounded-3xl"
      >
        {current ? (
          <div className="grid sm:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
            <div className="relative mx-auto aspect-[9/16] w-full max-w-[min(100%,calc(62dvh*9/16))] bg-black sm:max-w-none">
              <video
                key={current.id}
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-contain"
                controls
                playsInline
                preload="metadata"
                poster={careGuideVideoPoster(current)}
                aria-label={`${current.label}: ${current.title}`}
              >
                <source src={careGuideVideoSrc(current)} type="video/mp4" />
                Your browser can&rsquo;t play this video.
              </video>
            </div>
            <div className="flex flex-col px-5 pt-4 pb-5 sm:px-6 sm:py-6">
              <div className="flex items-start justify-between gap-3">
                <p className="pt-2 text-xs font-semibold tracking-[0.14em] uppercase" style={{ color: cranberry }}>
                  {current.label} · <span className="sr-only">Length </span>
                  {current.duration}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close video"
                  className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-3xl leading-none hover:bg-black/5"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>
              <h2 id="care-guide-player-title" className="mt-1 font-serif text-2xl leading-tight">
                {current.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)] sm:text-base sm:leading-7">{current.summary}</p>
              {guideLinks.length > 0 ? (
                <div className="mt-4 flex flex-col items-start gap-2">
                  <Link
                    href={guideLinks[0]!.href}
                    onClick={close}
                    className="inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90"
                    style={{ background: pine }}
                  >
                    Read the full guide <span aria-hidden="true">&nbsp;→</span>
                  </Link>
                  {guideLinks.slice(1).map((guide) => (
                    <Link
                      key={guide.href}
                      href={guide.href}
                      onClick={close}
                      className="inline-flex min-h-9 items-center text-sm font-semibold underline underline-offset-4"
                      style={{ color: pine }}
                    >
                      {guide.title} <span aria-hidden="true">&nbsp;→</span>
                    </Link>
                  ))}
                </div>
              ) : null}
              <p className="mt-auto pt-4 text-xs leading-5 text-[var(--gc-brown-soft)]">Educational only, not veterinary advice.</p>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
