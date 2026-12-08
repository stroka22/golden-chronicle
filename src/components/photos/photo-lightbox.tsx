"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { formatIsoDate } from "@/lib/dates";
import { milestoneLabel } from "@/lib/keepsake/milestones";
import type { ChroniclePhoto } from "@/lib/keepsake/types";

export function PhotoLightbox({
  photos,
  index,
  onIndex,
}: {
  photos: ChroniclePhoto[];
  index: number | null;
  onIndex: (index: number | null) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photo = index == null ? null : photos[index] ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index == null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
  }, [index]);

  if (photos.length === 0) return null;

  function step(delta: number) {
    if (index == null) return;
    const next = (index + delta + photos.length) % photos.length;
    onIndex(next);
  }

  return (
    <dialog
      ref={dialogRef}
      className="m-auto w-[min(100vw-1.5rem,56rem)] max-h-[100dvh] border-0 bg-transparent p-3 backdrop:bg-[#143047]/80"
      aria-label="Photograph"
      onClose={() => onIndex(null)}
      onClick={(event) => {
        if (event.target === dialogRef.current) onIndex(null);
      }}
    >
      {photo ? (
        <figure className="overflow-hidden rounded-3xl bg-[#f8f2e7] text-[#3b2a1a]">
          <Image
            src={photo.url}
            alt={photo.caption ?? "Photograph"}
            width={photo.width ?? 1600}
            height={photo.height ?? 1200}
            unoptimized
            className="max-h-[70dvh] w-full bg-[#143047] object-contain"
          />
          <figcaption className="grid gap-3 px-4 py-4 sm:px-5">
            {photo.milestone ? (
              <p className="text-xs font-semibold tracking-[0.22em] text-[var(--gc-accent)] uppercase">
                {milestoneLabel(photo.milestone)}
              </p>
            ) : null}
            {photo.caption ? <p className="font-serif text-xl leading-7">{photo.caption}</p> : null}
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--gc-brown-soft)]">
              {photo.takenOn ? <time dateTime={photo.takenOn}>{formatIsoDate(photo.takenOn)}</time> : <span>Undated</span>}
              <span>
                {index == null ? "" : index + 1} of {photos.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="min-h-11 rounded-full border border-[#143047] px-4 text-sm font-semibold" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" className="min-h-11 rounded-full border border-[#143047] px-4 text-sm font-semibold" onClick={() => step(1)}>
                Next
              </button>
              <button type="button" className="min-h-11 rounded-full bg-[#143047] px-4 text-sm font-semibold text-[#fcf7ee]" onClick={() => onIndex(null)}>
                Close
              </button>
            </div>
          </figcaption>
        </figure>
      ) : null}
    </dialog>
  );
}
