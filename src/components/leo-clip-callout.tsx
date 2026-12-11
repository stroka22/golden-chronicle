"use client";

import Link from "next/link";
import { useState } from "react";
import { LitePlayer } from "@/components/tools/lite-youtube";
import type { LeoVideo } from "@/data/leo-videos";

/** Compact "Leo on camera" callout: one click-to-play Short that matches the guide. */
export function LeoClipCallout({ video }: { video: LeoVideo }) {
  const [playing, setPlaying] = useState(false);

  return (
    <aside
      aria-label="Leo on camera"
      className={`mt-8 flex gap-4 rounded-2xl border border-[var(--gc-gold)] bg-[#fbf3e1] p-3 sm:mt-10 sm:p-4 ${
        playing ? "flex-col items-center" : "items-center"
      }`}
    >
      <div
        className={`shrink-0 overflow-hidden rounded-xl border border-[var(--gc-line)] ${
          playing ? "w-full max-w-[17rem]" : "w-28 sm:w-36"
        }`}
      >
        <LitePlayer video={video} compact onPlay={() => setPlaying(true)} />
      </div>
      <div className={`min-w-0 ${playing ? "w-full max-w-[17rem] text-center" : ""}`}>
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
          Leo on camera
        </p>
        <p className="mt-1 font-serif text-lg leading-6 text-[var(--gc-brown-deep)]">{video.title}</p>
        <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
          From Leo’s <span className="font-semibold">Leo Says No</span> Shorts.{" "}
          <Link href="/leo" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            More in Leo’s Corner
          </Link>
          <span aria-hidden="true">.</span>
        </p>
      </div>
    </aside>
  );
}
