"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { useRouter } from "next/navigation";
import { PhotoGrid } from "@/components/photos/photo-grid";
import { ThumbnailBackfill } from "@/components/photos/thumbnail-backfill";
import { FilmPosterBackfill } from "@/components/photos/film-poster-backfill";
import { MediaUploader } from "@/components/media-uploader";
import { PhotoUploader, type PhotoUploaderHandle } from "@/components/photos/photo-uploader";
import { buttonClass, quietButtonClass } from "@/components/ui";
import type { ChroniclePrivacy } from "@/lib/config";
import type { ChroniclePhoto, LibraryExtra, MilestoneOption } from "@/lib/keepsake/types";
import type { UploadItem } from "@/components/photos/photo-uploader";
import { sortDropped } from "@/lib/keepsake/upload-queue";

function carriesFiles(event: { dataTransfer: DataTransfer | null }) {
  return Boolean(event.dataTransfer && [...event.dataTransfer.types].includes("Files"));
}

export function PhotoDesk({
  chronicleId,
  ownerId,
  privacy,
  shareToken,
  photos,
  photosLeft,
  sample = false,
  initialUploads = [],
  books = [],
  extras = [],
  milestones = [],
  videosLeft,
}: {
  chronicleId: string;
  ownerId?: string;
  privacy?: ChroniclePrivacy;
  shareToken?: string;
  photos: ChroniclePhoto[];
  photosLeft: number;
  sample?: boolean;
  initialUploads?: UploadItem[];
  books?: { id: string; title: string }[];
  /** Films and earlier photographs, shown in the same library grid. */
  extras?: LibraryExtra[];
  milestones?: MilestoneOption[];
  videosLeft: number;
}) {
  const router = useRouter();
  const uploader = useRef<PhotoUploaderHandle>(null);
  const [busy, setBusy] = useState(initialUploads.some((item) => item.phase !== "done" && item.phase !== "error"));
  const [dragging, setDragging] = useState(false);
  const [dropNote, setDropNote] = useState("");
  const dragDepth = useRef(0);

  // A photo dropped just outside the drop area should not make the browser leave the page to open it.
  useEffect(() => {
    function guard(event: globalThis.DragEvent) {
      if (carriesFiles(event)) event.preventDefault();
    }
    window.addEventListener("dragover", guard);
    window.addEventListener("drop", guard);
    return () => {
      window.removeEventListener("dragover", guard);
      window.removeEventListener("drop", guard);
    };
  }, []);

  function onDragEnter(event: DragEvent<HTMLDivElement>) {
    if (!carriesFiles(event)) return;
    event.preventDefault();
    dragDepth.current += 1;
    setDragging(true);
  }

  function onDragLeave(event: DragEvent<HTMLDivElement>) {
    if (!carriesFiles(event)) return;
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) setDragging(false);
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    if (!carriesFiles(event)) return;
    event.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    const { photos, films, other } = sortDropped([...event.dataTransfer.files]);
    const notes: string[] = [];
    if (films.length > 0) notes.push("Films are added with Add short films, just below.");
    if (other.length > 0) notes.push(other.length === 1 ? "1 file wasn't a photo, so it was skipped." : `${other.length} files weren't photos, so they were skipped.`);
    setDropNote(notes.join(" "));
    uploader.current?.addFiles(photos);
  }

  function addToBook(photoIds: string[], bookId: string | null) {
    const add = photoIds.join(",");
    if (sample) {
      router.push(`/keepsake/preview/book?add=${encodeURIComponent(add)}`);
      return;
    }
    const base = `/dashboard/chronicles/${chronicleId}/book`;
    router.push(bookId ? `${base}?book=${bookId}&add=${encodeURIComponent(add)}` : `${base}?new=1&add=${encodeURIComponent(add)}`);
  }

  return (
    <div
      className="relative grid min-w-0 gap-8 pb-28"
      onDragEnter={onDragEnter}
      onDragOver={(event) => {
        if (carriesFiles(event)) event.preventDefault();
      }}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {dragging ? (
        <div className="pointer-events-none absolute inset-0 z-20 grid place-items-start justify-center rounded-2xl border-2 border-dashed border-[var(--gc-gold)] bg-[#fcf7ee]/90 pt-16">
          <p className="text-lg font-semibold text-[var(--gc-brown-deep)]">Drop photos to add them</p>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => uploader.current?.open()}
        className="hidden min-h-28 w-full flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-[var(--gc-line)] bg-white/60 px-6 text-center hover:border-[var(--gc-gold)] md:flex"
      >
        <span className="font-semibold text-[var(--gc-brown-deep)]">Drag photos here</span>
        <span className="text-sm text-[var(--gc-brown-soft)]">or click to choose them. JPEG, PNG, WebP and iPhone HEIC all work.</span>
      </button>
      {dropNote ? (
        <p className="-mt-4 text-sm leading-6 text-[var(--gc-brown-deep)]" role="status">
          {dropNote}
        </p>
      ) : null}
      <PhotoUploader
        ref={uploader}
        chronicleId={chronicleId}
        ownerId={ownerId}
        privacy={privacy}
        shareToken={shareToken}
        photosLeft={photosLeft}
        sample={sample}
        initialItems={initialUploads}
        onBusy={setBusy}
      />
      <ThumbnailBackfill photos={photos} sample={sample} />
      <MediaUploader
        chronicleId={chronicleId}
        ownerId={ownerId}
        privacy={privacy}
        shareToken={shareToken}
        videosLeft={videosLeft}
        sample={sample}
      />
      <FilmPosterBackfill extras={extras} sample={sample} />
      <PhotoGrid
        key={`${photos.map((photo) => `${photo.id}${photo.isCover ? "*" : ""}`).join(",")}|${extras.map((item) => `${item.id}${item.isMain ? "*" : ""}`).join(",")}`}
        photos={photos}
        chronicleId={chronicleId}
        sample={sample}
        books={books}
        extras={extras}
        milestones={milestones}
        onAddToBook={addToBook}
      />
      <div data-sticky-actions className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--gc-line)] bg-[#fcf7ee]/95 px-14 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <button type="button" className={buttonClass} onClick={() => uploader.current?.open()}>
            {busy ? "Add more photos" : "Add photos"}
          </button>
          <button
            type="button"
            className={quietButtonClass}
            onClick={() => {
              uploader.current?.clearFinished();
              document.getElementById("library")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
