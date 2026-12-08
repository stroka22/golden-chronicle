"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PhotoGrid } from "@/components/photos/photo-grid";
import { PhotoUploader, type PhotoUploaderHandle } from "@/components/photos/photo-uploader";
import { buttonClass, quietButtonClass } from "@/components/ui";
import type { ChroniclePrivacy } from "@/lib/config";
import type { ChroniclePhoto } from "@/lib/keepsake/types";
import type { UploadItem } from "@/components/photos/photo-uploader";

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
}) {
  const router = useRouter();
  const uploader = useRef<PhotoUploaderHandle>(null);
  const [busy, setBusy] = useState(initialUploads.some((item) => item.phase !== "done" && item.phase !== "error"));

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
    <div className="grid min-w-0 gap-8 pb-28">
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
      <PhotoGrid photos={photos} chronicleId={chronicleId} sample={sample} books={books} onAddToBook={addToBook} />
      <div data-sticky-actions className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--gc-line)] bg-[#fcf7ee]/95 px-14 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <button type="button" className={buttonClass} disabled={busy} onClick={() => uploader.current?.open()}>
            Add photos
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
