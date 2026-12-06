"use client";

import { useEffect, useRef, useState } from "react";
import type { LeoVideo } from "@/data/leo-videos";
import { textLinkClass } from "@/components/tools/tool-page";

export function LiteYouTube({ video }: { video: LeoVideo }) {
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) playerRef.current?.focus();
  }, [playing]);

  return (
    <article className="h-full overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-white/75">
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
            onClick={() => setPlaying(true)}
            className="absolute inset-0 h-full w-full focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnails load directly; no player loads before activation. */}
            <img
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt=""
              width={480}
              height={360}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/15">
              <span className="flex min-h-14 items-center gap-2 rounded-full bg-[#fcf7ee] px-5 font-semibold text-[#143047] shadow-lg">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="m8 4 13 8-13 8Z" />
                </svg>
                Play
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-serif text-xl leading-7 text-[#143047]">{video.title}</h3>
        <a href={video.url} className={`${textLinkClass} mt-2 text-sm`}>
          Open this Short on YouTube
          <span className="sr-only">: {video.title}</span>
        </a>
      </div>
    </article>
  );
}
