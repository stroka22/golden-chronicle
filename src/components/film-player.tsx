"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { filmVideoSrc } from "@/lib/film-poster";

/**
 * A Chronicle film player that takes the film's own shape. Vertical iPhone clips stand tall instead of
 * sitting in a 16:9 box with navy bars, and horizontal clips stay wide. The shape comes from the poster
 * picture when there is one, otherwise from the film itself once its metadata loads. Until then the
 * player keeps the 16:9 placeholder.
 */
export function FilmPlayer({
  url,
  posterUrl,
  label,
}: {
  url: string;
  posterUrl?: string | null;
  label: string;
}) {
  const [ratio, setRatio] = useState<number | null>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  // A cached poster can finish loading before React attaches onLoad, so check once after mounting.
  useEffect(() => {
    const img = posterRef.current;
    if (img && img.complete && img.naturalWidth && img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight);
  }, []);
  const portrait = ratio !== null && ratio < 1;
  const style: CSSProperties | undefined = ratio
    ? { aspectRatio: String(ratio), maxHeight: "80vh", width: portrait ? "auto" : "100%", maxWidth: "100%" }
    : undefined;
  return (
    <div className={portrait ? "flex justify-center" : undefined}>
      {posterUrl ? (
        // Reads the poster size only; the visible poster is the video's own poster attribute.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={posterRef}
          src={posterUrl}
          alt=""
          aria-hidden="true"
          className="hidden"
          onLoad={(event) => {
            const img = event.currentTarget;
            if (img.naturalWidth && img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight);
          }}
        />
      ) : null}
      <video
        controls
        playsInline
        preload="metadata"
        src={filmVideoSrc(url, posterUrl)}
        poster={posterUrl ?? undefined}
        style={style}
        onLoadedMetadata={(event) => {
          const video = event.currentTarget;
          if (!ratio && video.videoWidth && video.videoHeight) setRatio(video.videoWidth / video.videoHeight);
        }}
        className={(ratio ? "" : "aspect-video w-full ") + "rounded-2xl bg-[var(--gc-accent)] object-contain"}
        aria-label={label}
      />
    </div>
  );
}
