"use client";

import Image from "next/image";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { registryConfig, type ChroniclePrivacy } from "@/lib/config";
import { preparePhotograph } from "@/lib/keepsake/compress";
import { readJpegTakenOn } from "@/lib/keepsake/exif";
import {
  createGate,
  PHOTO_PREPARE_CONCURRENCY,
  PHOTO_UPLOAD_CONCURRENCY,
  runWithConcurrency,
  uploadSummary,
} from "@/lib/keepsake/upload-queue";
import { storagePath } from "@/lib/media-path";
import { thumbnailPath } from "@/lib/keepsake/thumbnail";
import { createClient } from "@/lib/supabase/client";
import { registerChroniclePhoto } from "@/server/photo-actions";

export type UploadPhase = "waiting" | "preparing" | "uploading" | "done" | "error";

export type UploadItem = {
  id: string;
  previewUrl: string;
  phase: UploadPhase;
  progress: number;
  detail?: string;
};

export type PhotoUploaderHandle = {
  open: () => void;
  addFiles: (files: File[]) => void;
  clearFinished: () => void;
};

function revokePreview(url: string) {
  if (url.startsWith("blob:")) URL.revokeObjectURL(url);
}

const ACTIVE: UploadPhase[] = ["waiting", "preparing", "uploading"];

export const PhotoUploader = forwardRef<
  PhotoUploaderHandle,
  {
    chronicleId?: string;
    ownerId?: string;
    privacy?: ChroniclePrivacy;
    shareToken?: string;
    photosLeft: number;
    sample?: boolean;
    initialItems?: UploadItem[];
    onBusy?: (busy: boolean) => void;
  }
>(function PhotoUploader({ chronicleId, ownerId, privacy, shareToken, photosLeft, sample = false, initialItems = [], onBusy }, ref) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const filesRef = useRef(new Map<string, File>());
  // Photos stored or in flight, tracked synchronously so overlapping batches never exceed the limit.
  const claimedRef = useRef(0);
  // Decoding full-size photos is the memory-heavy step, so it runs one at a time even while uploads overlap.
  const prepareGateRef = useRef(createGate(PHOTO_PREPARE_CONCURRENCY));
  const [items, setItems] = useState<UploadItem[]>(initialItems);
  const [message, setMessage] = useState("");
  const busy = items.some((item) => ACTIVE.includes(item.phase));

  useEffect(() => {
    onBusy?.(busy);
  }, [busy, onBusy]);

  // Leaving or reloading mid-batch stops the remaining photos, so ask first.
  useEffect(() => {
    if (!busy) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [busy]);

  function patch(id: string, next: Partial<UploadItem>) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...next } : item)));
  }

  /** Prepares and stores one photo. Resolves true when it is safely in the library. */
  async function processOne(id: string, file: File): Promise<boolean> {
    patch(id, { phase: "preparing", progress: 12, detail: undefined });
    try {
      const { takenOn, prepared } = await prepareGateRef.current(async () => {
        const date = await readJpegTakenOn(file);
        patch(id, { progress: 36 });
        return { takenOn: date, prepared: await preparePhotograph(file) };
      });
      // The tile shows the small grid copy. Full-size previews of a large batch are what ran iPhone Safari out of memory.
      const preparedUrl = prepared.thumb ? URL.createObjectURL(prepared.thumb) : "";
      setItems((current) =>
        current.map((item) => {
          if (item.id !== id) return item;
          revokePreview(item.previewUrl);
          return { ...item, previewUrl: preparedUrl, phase: "uploading", progress: 68 };
        }),
      );
      if (sample || !chronicleId || !ownerId || !privacy || !shareToken) {
        patch(id, { phase: "done", progress: 100, detail: takenOn ? `Date found: ${takenOn}` : undefined });
        return true;
      }
      const supabase = createClient();
      if (!supabase) {
        patch(id, { phase: "error", detail: "The registry is not connected yet." });
        return false;
      }
      const photoId = crypto.randomUUID();
      const path = storagePath({ ownerId, chronicleId, privacy, shareToken, mediaId: photoId, ext: "jpg" });
      const uploaded = await supabase.storage.from(registryConfig.photoBucket).upload(path, prepared.blob, {
        contentType: "image/jpeg",
        upsert: false,
      });
      if (uploaded.error) {
        patch(id, { phase: "error", detail: "Upload stopped. Check the connection." });
        return false;
      }
      // The small copy for grids sits next to the photograph. If it fails the photo is still kept,
      // and the dashboard makes the missing thumbnail the next time it opens.
      const thumbPath = thumbnailPath(path);
      let thumbStored = false;
      if (prepared.thumb && thumbPath) {
        const thumbUploaded = await supabase.storage.from(registryConfig.photoBucket).upload(thumbPath, prepared.thumb, {
          contentType: "image/jpeg",
          upsert: false,
        });
        thumbStored = !thumbUploaded.error;
      }
      patch(id, { progress: 88 });
      const result = await registerChroniclePhoto({
        chronicleId,
        photoId,
        caption: "",
        takenOn: takenOn ?? "",
        milestone: "",
        byteSize: prepared.blob.size,
        width: prepared.width,
        height: prepared.height,
      });
      if (!result.ok) {
        await supabase.storage.from(registryConfig.photoBucket).remove(thumbStored && thumbPath ? [path, thumbPath] : [path]);
        patch(id, { phase: "error", detail: result.message });
        return false;
      }
      patch(id, { phase: "done", progress: 100 });
      return true;
    } catch (error) {
      patch(id, {
        phase: "error",
        detail: error instanceof Error ? error.message : "This photo couldn't be prepared.",
      });
      return false;
    }
  }

  async function runBatch(jobs: { id: string; file: File }[]) {
    const results = await runWithConcurrency(jobs, PHOTO_UPLOAD_CONCURRENCY, async (job) => {
      const ok = await processOne(job.id, job.file);
      if (ok) filesRef.current.delete(job.id);
      else claimedRef.current -= 1;
      return ok;
    });
    const stored = results.filter(Boolean).length;
    const failed = results.length - stored;
    if (sample && stored > 0) {
      setMessage(`Sample only. These photos were not stored.${failed ? " " + uploadSummary(0, failed) : ""}`);
    } else {
      setMessage(uploadSummary(stored, failed));
    }
    if (stored > 0 && !sample) router.refresh();
  }

  function addFiles(files: File[]) {
    if (files.length === 0) return;
    const room = Math.max(0, photosLeft - claimedRef.current);
    const accepted = files.slice(0, room);
    if (accepted.length === 0) {
      setMessage(`This Chronicle already holds ${registryConfig.photoLibraryPerChronicle} photographs.`);
      return;
    }
    claimedRef.current += accepted.length;
    const jobs = accepted.map((file) => ({ id: crypto.randomUUID(), file }));
    jobs.forEach((job) => filesRef.current.set(job.id, job.file));
    setItems((current) => [
      ...current,
      ...jobs.map((job) => ({
        id: job.id,
        // No preview of the original file: decoding dozens of full-size camera photos at once makes
        // iPhone Safari reload the page. The tile shows a plain card until its small copy is ready.
        previewUrl: "",
        phase: "waiting" as const,
        progress: 4,
      })),
    ]);
    const skipped = files.length - accepted.length;
    setMessage(
      (accepted.length === 1 ? "Adding 1 photo" : `Adding ${accepted.length} photos`) +
        (skipped > 0 ? `. ${skipped} didn't fit in this Chronicle's ${registryConfig.photoLibraryPerChronicle}.` : ""),
    );
    void runBatch(jobs);
  }

  function retry(id: string) {
    const file = filesRef.current.get(id);
    if (!file) return;
    if (photosLeft - claimedRef.current <= 0) {
      setMessage(`This Chronicle already holds ${registryConfig.photoLibraryPerChronicle} photographs.`);
      return;
    }
    claimedRef.current += 1;
    setMessage("Trying that photo again");
    void runBatch([{ id, file }]);
  }

  function dismiss(id: string) {
    filesRef.current.delete(id);
    setItems((current) => {
      current.filter((item) => item.id === id).forEach((item) => revokePreview(item.previewUrl));
      return current.filter((item) => item.id !== id);
    });
  }

  useImperativeHandle(ref, () => ({
    open: () => inputRef.current?.click(),
    addFiles,
    clearFinished: () => {
      setItems((current) => {
        current.filter((item) => item.phase === "done").forEach((item) => revokePreview(item.previewUrl));
        return current.filter((item) => item.phase !== "done");
      });
      setMessage("");
    },
  }));

  return (
    <div id="upload">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const files = event.target.files ? [...event.target.files] : [];
          event.target.value = "";
          addFiles(files);
        }}
      />
      {items.length > 0 ? (
        <ul className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 lg:grid-cols-6">
          {items.map((item) => (
            <li key={item.id} className="relative aspect-square overflow-hidden rounded-xl bg-[#efe4d2]">
              {item.previewUrl && item.phase !== "error" ? (
                <Image src={item.previewUrl} alt="" fill unoptimized sizes="33vw" className="object-cover" />
              ) : item.phase !== "error" ? (
                <span className="absolute inset-0 grid place-items-center text-xs font-semibold text-[var(--gc-brown-soft)]">Photo</span>
              ) : null}
              {item.phase === "error" ? (
                <div className="absolute inset-0 flex flex-col bg-[#7a1f2b] text-[#fcf7ee]">
                  <div className="flex shrink-0 justify-end">
                    <button
                      type="button"
                      onClick={() => dismiss(item.id)}
                      className="grid h-11 w-11 place-items-center rounded-bl-xl text-xl leading-none font-semibold hover:bg-white/10"
                      aria-label="Remove this photo from the upload list"
                    >
                      <span aria-hidden="true">×</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => retry(item.id)}
                    className="flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 px-1.5 pb-1.5 text-center"
                    aria-label={`Retry this photo. ${item.detail ?? ""}`}
                  >
                    <span className="text-sm leading-tight font-semibold underline">Tap to retry</span>
                    {item.detail ? <span className="line-clamp-3 text-[11px] leading-[14px]">{item.detail}</span> : null}
                  </button>
                </div>
              ) : item.phase !== "done" ? (
                <div className="absolute inset-0 grid place-items-center bg-[#143047]/45 text-[#fcf7ee]">
                  <span className="text-sm font-semibold">{item.phase === "waiting" ? "Waiting" : `${item.progress}%`}</span>
                </div>
              ) : null}
              <span className="absolute inset-x-0 bottom-0 h-1 bg-white/40">
                <span className="block h-full bg-[var(--gc-gold)]" style={{ width: `${item.progress}%` }} />
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm leading-6 text-[var(--gc-brown-soft)]">
          Add photos from your camera roll. iPhone photos are fine. Captions and milestones can wait until afterward.
        </p>
      )}
      {message ? (
        <p className="mt-3 text-sm leading-6 text-[var(--gc-brown-deep)]" role="status" aria-live="polite">
          {message}
          {busy && /^(Adding|Trying)/.test(message) ? "…" : ""}
        </p>
      ) : null}
    </div>
  );
});
