"use client";

import { useState } from "react";
import { PhotoPicker, type PickerPhoto } from "@/components/keepsake/photo-picker";
import { resetEditionPicks, saveEditionPicks } from "@/server/pick-actions";

/** The "Choose your photos" step for the Digital Edition, before or after purchase. */
export function EditionPhotoStep({
  chronicleId,
  photos,
  automaticIds,
  savedIds,
  cap,
  sample = false,
}: {
  chronicleId: string | null;
  photos: PickerPhoto[];
  automaticIds: string[];
  savedIds: string[] | null;
  cap: number;
  sample?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const savedCount = savedIds?.length ?? 0;
  return (
    <section id="choose-photos" aria-labelledby="choose-photos-heading" className="scroll-mt-24 rounded-3xl border border-[var(--gc-line)] bg-white/75 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.24em] text-[var(--gc-brown-soft)] uppercase">Digital Edition</p>
          <h2 id="choose-photos-heading" className="mt-1 text-2xl">
            Choose your photos
          </h2>
          <p className="mt-1 text-sm leading-6 text-[var(--gc-brown-soft)]">
            {photos.length <= cap
              ? "All " + photos.length + " photographs fit in the edition."
              : savedCount > 0
                ? "You chose " + savedCount + " of " + photos.length + " photographs."
                : "We picked " + automaticIds.length + " of " + photos.length + " photographs automatically, milestones first. Change them any time, before or after you buy."}
          </p>
        </div>
        {photos.length > 0 ? (
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="inline-flex min-h-11 items-center rounded-full border border-[#1F3D2E] px-5 text-sm font-semibold text-[#1F3D2E]"
          >
            {open ? "Done" : "Choose photos"}
          </button>
        ) : null}
      </div>
      {open ? (
        <div className="mt-5">
          <PhotoPicker
            photos={photos}
            automaticIds={automaticIds}
            savedIds={savedIds}
            cap={cap}
            limitNote={"Tap a photograph to add or remove it. Up to " + cap + " photographs go in the edition."}
            onSave={sample || !chronicleId ? async () => ({ ok: true, message: "Sample only. Nothing was saved." }) : (ids) => saveEditionPicks(chronicleId, ids)}
            onReset={sample || !chronicleId ? async () => ({ ok: true, message: "Sample only. Nothing was saved." }) : () => resetEditionPicks(chronicleId)}
          />
        </div>
      ) : null}
    </section>
  );
}
