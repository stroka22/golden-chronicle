"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { quietButtonClass } from "@/components/ui";
import type { GalleryPhoto } from "@/data/leo-photos";

export function PhotoGallery({
  photos,
  emptyState,
}: {
  photos: readonly GalleryPhoto[];
  emptyState?: ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const dialogId = useId();
  const titleId = useId();
  const captionId = useId();
  const helpId = useId();
  const photo = activeIndex === null ? null : photos[activeIndex] ?? null;
  const open = photo !== null;

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (openerRef.current?.isConnected) openerRef.current.focus();
    };
  }, [open]);

  function move(direction: number) {
    setActiveIndex((index) => index === null ? null : (index + direction + photos.length) % photos.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (photos.length > 1 && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }

    if (event.key === "Tab") {
      const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"));
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      const focused = document.activeElement;
      if (event.shiftKey && (focused === first || focused === event.currentTarget)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (focused === last || focused === event.currentTarget)) {
        event.preventDefault();
        first?.focus();
      }
    }
  }

  if (photos.length === 0) {
    return emptyState ?? <p className="leading-7">No photos have been added yet.</p>;
  }

  return (
    <>
      <ul aria-label="Photo gallery" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((item, index) => (
          <li key={item.src}>
            <figure>
              <button
                type="button"
                aria-label={`Open photo: ${item.alt}`}
                aria-haspopup="dialog"
                aria-controls={dialogId}
                onClick={(event) => {
                  openerRef.current = event.currentTarget;
                  setActiveIndex(index);
                }}
                className="block min-h-11 w-full rounded-xl"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </button>
              <figcaption className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{item.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        aria-describedby={`${captionId} ${helpId}`}
        onCancel={(event) => {
          event.preventDefault();
          setActiveIndex(null);
        }}
        onClose={() => setActiveIndex(null)}
        onKeyDown={handleKeyDown}
        className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-4xl overflow-auto rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee] p-4 text-[#3b2a1a] backdrop:bg-[#143047]/80 sm:p-6"
      >
        {photo ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id={titleId} className="font-serif text-2xl">Photo viewer</h2>
              <button ref={closeRef} type="button" className={quietButtonClass} onClick={() => setActiveIndex(null)}>
                Close photo viewer
              </button>
            </div>
            <figure className="mt-4">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 800px, 95vw"
                className="mx-auto h-auto max-h-[60dvh] w-auto max-w-full object-contain"
              />
              <figcaption id={captionId} className="mt-4 text-center leading-7">{photo.caption}</figcaption>
            </figure>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button type="button" className={quietButtonClass} disabled={photos.length < 2} onClick={() => move(-1)}>
                Previous photo
              </button>
              <p role="status" aria-live="polite" aria-atomic="true" className="text-sm">
                Photo {(activeIndex ?? 0) + 1} of {photos.length}
              </p>
              <button type="button" className={quietButtonClass} disabled={photos.length < 2} onClick={() => move(1)}>
                Next photo
              </button>
            </div>
            <p id={helpId} className="mt-4 text-center text-sm leading-6 text-[var(--gc-brown-soft)]">
              {photos.length > 1 ? "Use the left and right arrow keys to browse. " : ""}Press Escape to close.
            </p>
          </>
        ) : null}
      </dialog>
    </>
  );
}
