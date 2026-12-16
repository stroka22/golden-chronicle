"use client";

import { useMemo, useState, useTransition } from "react";

export type PickerPhoto = {
  id: string;
  thumb: string;
  caption: string | null;
  date: string | null;
  isCover: boolean;
  milestone: boolean;
};

export type PickerResult = { ok: boolean; message: string };

/**
 * "Choose your photos": a photo-library style grid (Google Photos / Apple Photos pattern).
 * Tap a photograph to add or remove it, with a check badge and a dimmed look when it is left out.
 * A sticky bar shows the live count against the limit, Reset to automatic, and Save.
 */
export function PhotoPicker({
  photos,
  automaticIds,
  savedIds,
  cap,
  limitNote,
  onSave,
  onReset,
  onChange,
  saveLabel = "Save selection",
}: {
  photos: PickerPhoto[];
  /** The automatic selection, preselected when nothing is saved. */
  automaticIds: string[];
  /** The owner's saved selection, or null when automatic. */
  savedIds: string[] | null;
  cap: number;
  limitNote?: string;
  /** Saves the selection. Omit when the parent handles saving (the keepsake book saves with the book). */
  onSave?: (ids: string[]) => Promise<PickerResult>;
  /** Clears the saved selection so the automatic one is used again. */
  onReset?: () => Promise<PickerResult>;
  /** Called whenever the selection changes (used by the keepsake book to rearrange its pages). */
  onChange?: (ids: string[]) => void;
  saveLabel?: string;
}) {
  const libraryIds = useMemo(() => photos.map((photo) => photo.id), [photos]);
  const initial = savedIds && savedIds.length > 0 ? savedIds.filter((id) => libraryIds.includes(id)) : automaticIds;
  const [selected, setSelected] = useState<string[]>(initial);
  const [saved, setSaved] = useState<string[] | null>(savedIds);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  const chosen = new Set(selected);
  const full = selected.length >= cap;
  const automatic = sameSet(selected, automaticIds);

  function update(next: string[]) {
    const ordered = libraryIds.filter((id) => next.includes(id));
    setSelected(ordered);
    onChange?.(ordered);
  }

  function toggle(id: string) {
    if (chosen.has(id)) {
      update(selected.filter((item) => item !== id));
      setMessage("");
      return;
    }
    if (full) {
      setMessage("That is " + cap + " photographs. Remove one to add another.");
      return;
    }
    update([...selected, id]);
    setMessage("");
  }

  function reset() {
    update(automaticIds);
    if (!onReset) {
      setSaved(null);
      setMessage("Back to the automatic selection.");
      return;
    }
    startTransition(async () => {
      const result = await onReset();
      if (result.ok) setSaved(null);
      setMessage(result.message);
    });
  }

  function save() {
    if (!onSave) return;
    if (selected.length === 0) {
      setMessage("Choose at least one photograph.");
      return;
    }
    startTransition(async () => {
      const result = await onSave(selected);
      if (result.ok) setSaved(selected);
      setMessage(result.message);
    });
  }

  const dirty = onSave ? (saved ? !sameSet(saved, selected) : !automatic) : false;

  return (
    <div>
      <div className="sticky top-[var(--gc-header-h,64px)] z-20 -mx-1 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--gc-line)] bg-[#fcf7ee]/95 px-3 py-2 shadow-sm backdrop-blur">
        <p className="text-sm font-semibold text-[var(--gc-brown-deep)]" aria-live="polite">
          <span className="font-serif text-xl">{selected.length}</span> of {cap}
          <span className="ml-2 font-normal text-[var(--gc-brown-soft)]">{saved && saved.length > 0 ? "Your selection" : automatic ? "Automatic selection" : "Not saved yet"}</span>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reset}
            disabled={pending || (automatic && !(saved && saved.length > 0))}
            className="inline-flex min-h-11 items-center rounded-full border border-[#1F3D2E] px-4 text-sm font-semibold text-[#1F3D2E] disabled:opacity-50"
          >
            Reset to automatic
          </button>
          {onSave ? (
            <button
              type="button"
              onClick={save}
              disabled={pending || !dirty}
              className="inline-flex min-h-11 items-center rounded-full bg-[#1F3D2E] px-4 text-sm font-semibold text-[#F8F2E7] disabled:opacity-50"
            >
              {pending ? "Saving…" : saveLabel}
            </button>
          ) : null}
        </div>
      </div>
      {limitNote ? <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">{limitNote}</p> : null}
      {message ? (
        <p role="status" className="mt-2 text-sm font-semibold text-[#8E2C3F]">
          {message}
        </p>
      ) : null}
      <ul className="mt-4 grid list-none grid-cols-3 gap-1.5 p-0 sm:grid-cols-4 md:grid-cols-5" aria-label="Photographs">
        {photos.map((photo) => {
          const on = chosen.has(photo.id);
          return (
            <li key={photo.id}>
              <button
                type="button"
                onClick={() => toggle(photo.id)}
                aria-pressed={on}
                aria-label={(on ? "Selected: " : "Not selected: ") + (photo.caption || photo.date || "Photograph")}
                className="relative block aspect-square w-full overflow-hidden rounded-lg bg-[#EFE4D2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2C3F]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- signed storage URL */}
                <img
                  src={photo.thumb}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={"h-full w-full object-cover transition duration-200 " + (on ? "scale-100" : "scale-100 opacity-45 saturate-50")}
                />
                <span
                  aria-hidden="true"
                  className={
                    "absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full border-2 text-xs font-bold " +
                    (on ? "border-[#F8F2E7] bg-[#1F3D2E] text-[#F8F2E7]" : "border-[#F8F2E7] bg-black/20 text-transparent")
                  }
                >
                  ✓
                </span>
                {photo.isCover ? (
                  <span className="absolute bottom-1 left-1 rounded-full bg-[#fcf7ee]/90 px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-wide text-[#1F3D2E] uppercase">
                    Cover
                  </span>
                ) : photo.milestone ? (
                  <span aria-hidden="true" className="absolute bottom-1 left-1 size-2 rotate-45 bg-[#E3BD6B]" />
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function sameSet(a: string[], b: string[]) {
  if (a.length !== b.length) return false;
  const set = new Set(b);
  return a.every((id) => set.has(id));
}
