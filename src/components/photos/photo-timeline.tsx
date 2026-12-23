"use client";

import { useState } from "react";
import { PhotoLightbox } from "@/components/photos/photo-lightbox";
import { PhotoThumb } from "@/components/photos/photo-thumb";
import { formatIsoDate } from "@/lib/dates";
import { groupPhotosByYear } from "@/lib/keepsake/group";
import { milestoneLabel } from "@/lib/keepsake/milestones";
import type { ChroniclePhoto } from "@/lib/keepsake/types";

export function PhotoTimeline({ name, photos }: { name: string; photos: ChroniclePhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const groups = groupPhotosByYear(photos);
  const ordered = groups.flatMap((group) => group.photos);
  if (ordered.length === 0) return null;

  return (
    <section className="mt-16" aria-labelledby="photographs-heading">
      <h2 id="photographs-heading" className="text-3xl">
        Photographs
      </h2>
      <p className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">A timeline of {name}, gathered by year.</p>
      <div className="mt-8 grid gap-12">
        {groups.map((group) => (
          <section key={group.year} aria-labelledby={`year-${group.year}`}>
            <div className="flex items-center gap-4">
              <h3 id={`year-${group.year}`} className="text-2xl">
                {group.year}
              </h3>
              <span className="h-px flex-1 bg-[var(--gc-gold)]" />
            </div>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {group.photos.map((photo) => {
                const index = ordered.findIndex((item) => item.id === photo.id);
                const label = milestoneLabel(photo.milestone);
                return (
                  <li key={photo.id} className={label ? "sm:col-span-2" : undefined}>
                    <figure className={label ? "rounded-3xl border border-[var(--gc-gold)] bg-white/70 p-3" : ""}>
                      {label ? (
                        <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-[var(--gc-accent)] uppercase">{label}</p>
                      ) : null}
                      <button type="button" className="block w-full text-left" onClick={() => setOpen(index)}>
                        <PhotoThumb
                          photo={photo}
                          alt={photo.caption || `${name} photograph`}
                          width={photo.width ?? 1600}
                          height={photo.height ?? 1066}
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="aspect-[4/3] w-full rounded-2xl object-cover"
                        />
                      </button>
                      {photo.caption || photo.takenOn || photo.isCover ? (
                        <figcaption className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
                          {photo.isCover ? <span className="font-semibold text-[var(--gc-accent)]">Cover · </span> : null}
                          {photo.takenOn ? <time dateTime={photo.takenOn}>{formatIsoDate(photo.takenOn)}</time> : null}
                          {photo.caption ? <span>{photo.takenOn ? " · " : ""}{photo.caption}</span> : null}
                        </figcaption>
                      ) : null}
                    </figure>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <PhotoLightbox photos={ordered} index={open} onIndex={setOpen} />
    </section>
  );
}
