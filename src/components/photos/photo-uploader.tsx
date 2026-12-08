"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, inputClass, labelClass } from "@/components/ui";
import { registryConfig, type ChroniclePrivacy } from "@/lib/config";
import { preparePhotograph } from "@/lib/keepsake/compress";
import { readJpegTakenOn } from "@/lib/keepsake/exif";
import { photoMilestones } from "@/lib/keepsake/milestones";
import { storagePath } from "@/lib/media-path";
import { createClient } from "@/lib/supabase/client";
import { registerChroniclePhoto } from "@/server/photo-actions";

export type UploadDraft = {
  id: string;
  previewUrl: string;
  name: string;
  caption: string;
  takenOn: string;
  milestone: string;
  width: number;
  height: number;
  bytes: number;
};

function revokePreview(url: string) {
  if (url.startsWith("blob:")) URL.revokeObjectURL(url);
}

export function PhotoUploader({
  chronicleId,
  ownerId,
  privacy,
  shareToken,
  photosLeft,
  sample = false,
  demoDrafts = [],
}: {
  chronicleId?: string;
  ownerId?: string;
  privacy?: ChroniclePrivacy;
  shareToken?: string;
  photosLeft: number;
  sample?: boolean;
  demoDrafts?: UploadDraft[];
}) {
  const router = useRouter();
  const blobs = useRef(new Map<string, Blob>());
  const [drafts, setDrafts] = useState<UploadDraft[]>(demoDrafts);
  const [added, setAdded] = useState(0);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState(sample ? "Sample queue. These plates are not uploaded." : "");
  const room = Math.max(0, photosLeft - added);

  function updateDraft(id: string, patch: Partial<UploadDraft>) {
    setDrafts((current) => current.map((draft) => (draft.id === id ? { ...draft, ...patch } : draft)));
  }

  function removeDraft(id: string) {
    setDrafts((current) => {
      const found = current.find((draft) => draft.id === id);
      if (found) revokePreview(found.previewUrl);
      blobs.current.delete(id);
      return current.filter((draft) => draft.id !== id);
    });
  }

  async function onFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const list = [...files];
    const accepted = list.slice(0, room);
    if (accepted.length === 0) {
      setMessage("This Chronicle already holds 100 photographs.");
      return;
    }
    setPending(true);
    setMessage("");
    const next: UploadDraft[] = [];
    for (let index = 0; index < accepted.length; index += 1) {
      const file = accepted[index];
      if (!file) continue;
      setMessage(`Preparing ${index + 1} of ${accepted.length}…`);
      try {
        const takenOn = await readJpegTakenOn(file);
        const prepared = await preparePhotograph(file);
        const id = crypto.randomUUID();
        blobs.current.set(id, prepared.blob);
        next.push({
          id,
          previewUrl: URL.createObjectURL(prepared.blob),
          name: file.name,
          caption: "",
          takenOn: takenOn ?? "",
          milestone: "",
          width: prepared.width,
          height: prepared.height,
          bytes: prepared.blob.size,
        });
      } catch (error) {
        setMessage(error instanceof Error ? error.message : "This photograph could not be prepared.");
      }
    }
    setDrafts((current) => [...current, ...next]);
    if (list.length > accepted.length) {
      setMessage(`Only ${accepted.length} more photographs fit in this library.`);
    } else if (next.length > 0) {
      setMessage(sample ? "Prepared. This sample desk does not store photographs." : `${next.length} ready to add.`);
    }
    setPending(false);
  }

  async function submit() {
    if (drafts.length === 0 || pending) return;
    if (sample) {
      setMessage("Sample only. Sign in to a Chronicle to keep photographs.");
      return;
    }
    if (!chronicleId || !ownerId || !privacy || !shareToken) {
      setMessage("The registry is not connected yet.");
      return;
    }
    const supabase = createClient();
    if (!supabase) {
      setMessage("The registry is not connected yet.");
      return;
    }
    setPending(true);
    let stored = 0;
    for (let index = 0; index < drafts.length; index += 1) {
      const draft = drafts[index];
      if (!draft) continue;
      const blob = blobs.current.get(draft.id);
      if (!blob) {
        setMessage("Sample plates in this queue are not files on this phone.");
        continue;
      }
      setMessage(`Adding ${index + 1} of ${drafts.length}…`);
      const photoId = crypto.randomUUID();
      let path: string;
      try {
        path = storagePath({
          ownerId,
          chronicleId,
          privacy,
          shareToken,
          mediaId: photoId,
          ext: "jpg",
        });
      } catch {
        setMessage("That photograph could not be stored.");
        continue;
      }
      const uploaded = await supabase.storage.from(registryConfig.photoBucket).upload(path, blob, {
        contentType: "image/jpeg",
        upsert: false,
      });
      if (uploaded.error) {
        setMessage("The photograph could not be uploaded. Try again.");
        continue;
      }
      const result = await registerChroniclePhoto({
        chronicleId,
        photoId,
        caption: draft.caption,
        takenOn: draft.takenOn,
        milestone: draft.milestone,
        byteSize: blob.size,
        width: draft.width,
        height: draft.height,
      });
      if (!result.ok) {
        await supabase.storage.from(registryConfig.photoBucket).remove([path]);
        setMessage(result.message);
        break;
      }
      stored += 1;
      blobs.current.delete(draft.id);
      revokePreview(draft.previewUrl);
    }
    setDrafts((current) => current.filter((draft) => blobs.current.has(draft.id) || draft.previewUrl.startsWith("/sample/")));
    setAdded((count) => count + stored);
    setPending(false);
    if (stored > 0) {
      setMessage(stored === 1 ? "Photograph added." : `${stored} photographs added.`);
      router.refresh();
    }
  }

  return (
    <div id="upload" className="rounded-3xl border border-[var(--gc-line)] bg-white/75 p-4 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-2xl">Add photographs</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--gc-brown-soft)]">
            Choose several from your camera roll. Each one is reduced to a long edge of about 2,400 pixels and saved as a JPEG
            before it is kept.
          </p>
        </div>
        <p className="text-sm text-[var(--gc-brown-soft)]">{room} of {registryConfig.photoLibraryPerChronicle} open</p>
      </div>
      <label className={`${buttonClass} mt-4 cursor-pointer`}>
        Choose photographs
        <input
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          disabled={pending || room <= 0}
          onChange={(event) => {
            const files = event.target.files;
            event.target.value = "";
            void onFiles(files);
          }}
        />
      </label>
      {drafts.length > 0 ? (
        <ul className="mt-5 grid gap-4">
          {drafts.map((draft) => (
            <li key={draft.id} className="grid gap-3 rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-3 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
              <Image
                src={draft.previewUrl}
                alt=""
                width={draft.width}
                height={draft.height}
                unoptimized
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <div className="grid gap-3">
                <p className="truncate text-sm text-[var(--gc-brown-soft)]">{draft.name}</p>
                <label className={labelClass}>
                  Caption
                  <input
                    className={inputClass}
                    maxLength={registryConfig.maxCaptionChars}
                    value={draft.caption}
                    onChange={(event) => updateDraft(draft.id, { caption: event.target.value })}
                  />
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className={labelClass}>
                    Date taken
                    <input
                      className={inputClass}
                      type="date"
                      value={draft.takenOn}
                      onChange={(event) => updateDraft(draft.id, { takenOn: event.target.value })}
                    />
                  </label>
                  <label className={labelClass}>
                    Milestone
                    <select
                      className={inputClass}
                      value={draft.milestone}
                      onChange={(event) => updateDraft(draft.id, { milestone: event.target.value })}
                    >
                      <option value="">None</option>
                      {photoMilestones.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <button type="button" className="min-h-11 justify-self-start text-sm font-semibold text-[#7a3030]" onClick={() => removeDraft(draft.id)}>
                  Remove from this batch
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className={buttonClass} disabled={pending || drafts.length === 0} onClick={() => void submit()}>
          {pending ? "Working…" : sample ? "Try the sample queue" : "Add to the Chronicle"}
        </button>
        <p className="text-sm text-[var(--gc-brown-soft)]" role="status">
          {message}
        </p>
      </div>
    </div>
  );
}
