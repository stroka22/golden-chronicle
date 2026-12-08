"use client";

import Image from "next/image";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { registryConfig, type ChroniclePrivacy } from "@/lib/config";
import { preparePhotograph } from "@/lib/keepsake/compress";
import { readJpegTakenOn } from "@/lib/keepsake/exif";
import { storagePath } from "@/lib/media-path";
import { createClient } from "@/lib/supabase/client";
import { registerChroniclePhoto } from "@/server/photo-actions";

export type UploadPhase = "preparing" | "uploading" | "done" | "error";

export type UploadItem = {
  id: string;
  previewUrl: string;
  phase: UploadPhase;
  progress: number;
  detail?: string;
};

export type PhotoUploaderHandle = {
  open: () => void;
  clearFinished: () => void;
};

function revokePreview(url: string) {
  if (url.startsWith("blob:")) URL.revokeObjectURL(url);
}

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
  const [items, setItems] = useState<UploadItem[]>(initialItems);
  const [added, setAdded] = useState(0);
  const [message, setMessage] = useState("");
  const room = Math.max(0, photosLeft - added);
  const busy = items.some((item) => item.phase === "preparing" || item.phase === "uploading");

  useImperativeHandle(ref, () => ({
    open: () => inputRef.current?.click(),
    clearFinished: () => {
      setItems((current) => {
        current.filter((item) => item.phase === "done").forEach((item) => revokePreview(item.previewUrl));
        return current.filter((item) => item.phase !== "done");
      });
      setMessage("");
    },
  }));

  function patch(id: string, next: Partial<UploadItem>) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...next } : item)));
  }

  async function onFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const accepted = [...files].slice(0, room);
    if (accepted.length === 0) {
      setMessage("This Chronicle already holds 100 photographs.");
      return;
    }
    onBusy?.(true);
    setMessage(accepted.length === 1 ? "Adding 1 photo" : `Adding ${accepted.length} photos`);
    let stored = 0;
    for (let index = 0; index < accepted.length; index += 1) {
      const file = accepted[index];
      if (!file) continue;
      const id = crypto.randomUUID();
      const previewUrl = URL.createObjectURL(file);
      setItems((current) => [...current, { id, previewUrl, phase: "preparing", progress: 12 }]);
      try {
        const takenOn = await readJpegTakenOn(file);
        patch(id, { progress: 36 });
        const prepared = await preparePhotograph(file);
        revokePreview(previewUrl);
        const preparedUrl = URL.createObjectURL(prepared.blob);
        patch(id, { previewUrl: preparedUrl, phase: "uploading", progress: 68 });
        if (sample || !chronicleId || !ownerId || !privacy || !shareToken) {
          patch(id, { phase: "done", progress: 100, detail: takenOn ? `Date found: ${takenOn}` : undefined });
          stored += 1;
          continue;
        }
        const supabase = createClient();
        if (!supabase) {
          patch(id, { phase: "error", detail: "The registry is not connected yet." });
          continue;
        }
        const photoId = crypto.randomUUID();
        const path = storagePath({
          ownerId,
          chronicleId,
          privacy,
          shareToken,
          mediaId: photoId,
          ext: "jpg",
        });
        const uploaded = await supabase.storage.from(registryConfig.photoBucket).upload(path, prepared.blob, {
          contentType: "image/jpeg",
          upsert: false,
        });
        if (uploaded.error) {
          patch(id, { phase: "error", detail: "Try that photo again." });
          continue;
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
          await supabase.storage.from(registryConfig.photoBucket).remove([path]);
          patch(id, { phase: "error", detail: result.message });
          continue;
        }
        patch(id, { phase: "done", progress: 100 });
        stored += 1;
      } catch (error) {
        patch(id, {
          phase: "error",
          detail: error instanceof Error ? error.message : "This photograph could not be prepared.",
        });
      }
    }
    setAdded((count) => count + stored);
    onBusy?.(false);
    if (stored > 0 && !sample) {
      setMessage(stored === 1 ? "1 photo added. Tap it in the library to add a caption." : `${stored} photos added. Tap one to add a caption.`);
      router.refresh();
    } else if (sample && stored > 0) {
      setMessage("Sample only. These photos were not stored.");
    } else if (accepted.length > room) {
      setMessage("Only the photos that fit were added.");
    }
  }

  return (
    <div id="upload">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(event) => {
          const files = event.target.files;
          event.target.value = "";
          void onFiles(files);
        }}
      />
      {items.length > 0 ? (
        <ul className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 lg:grid-cols-6">
          {items.map((item) => (
            <li key={item.id} className="relative aspect-square overflow-hidden rounded-xl bg-[#efe4d2]">
              <Image src={item.previewUrl} alt="" fill unoptimized sizes="33vw" className="object-cover" />
              {item.phase !== "done" ? (
                <div className="absolute inset-0 grid place-items-center bg-[#143047]/45 text-[#fcf7ee]">
                  <span className="text-sm font-semibold">{item.phase === "error" ? "Retry" : `${item.progress}%`}</span>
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
          Add photos from your camera roll. Captions and milestones can wait until afterward.
        </p>
      )}
      {message ? (
        <p className="mt-3 text-sm text-[var(--gc-brown-soft)]" role="status">
          {message}
          {busy ? "…" : ""}
        </p>
      ) : null}
    </div>
  );
});
