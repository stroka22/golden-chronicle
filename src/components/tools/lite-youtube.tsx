"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { leoThumbnailPath, type LeoVideo } from "@/data/leo-videos";
import { textLinkClass } from "@/components/tools/tool-page";

type Playable = Pick<LeoVideo, "id" | "title">;

/** Click-to-play 9:16 player: only a thumbnail loads until the visitor presses play. */
export function LitePlayer({
  video,
  onPlay,
  compact = false,
}: {
  video: Playable;
  onPlay?: () => void;
  compact?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) playerRef.current?.focus();
  }, [playing]);

  return (
    <div className="relative aspect-[9/16] bg-[#143047]">
      {playing ? (
        <iframe
          ref={playerRef}
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          aria-label={`Play: ${video.title}`}
          onClick={() => {
            setPlaying(true);
            onPlay?.();
          }}
          className="absolute inset-0 h-full w-full focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Static vertical covers are already optimized; no player loads before activation. */}
          <img
            src={leoThumbnailPath(video.id)}
            alt=""
            width={540}
            height={960}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/15">
            <span
              className={`flex items-center gap-1.5 rounded-full bg-[#fcf7ee] font-semibold text-[#143047] shadow-lg ${
                compact ? "min-h-11 px-3.5 text-sm" : "min-h-14 gap-2 px-5"
              }`}
            >
              <svg viewBox="0 0 24 24" width={compact ? 20 : 24} height={compact ? 20 : 24} fill="currentColor">
                <path d="m8 4 13 8-13 8Z" />
              </svg>
              Play
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export function LiteYouTube({
  video,
  compact = false,
  children,
}: {
  video: LeoVideo;
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <article className="h-full overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-white/75">
      <LitePlayer video={video} compact={compact} />
      <div className={compact ? "p-3" : "p-4"}>
        <h3 className={`font-serif text-[#143047] ${compact ? "text-base leading-6" : "text-xl leading-7"}`}>
          {video.title}
        </h3>
        <a href={video.url} className={`${textLinkClass} mt-2 text-sm`}>
          Open on YouTube
          <span className="sr-only">: {video.title}</span>
        </a>
        {children}
      </div>
    </article>
  );
}
