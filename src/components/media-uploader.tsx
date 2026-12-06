"use client";

import { useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { registryConfig, type ChroniclePrivacy } from "@/lib/config";
import { checkMediaMetadata, readVideoDuration } from "@/lib/media-file";
import { storagePath } from "@/lib/media-path";
import { createClient } from "@/lib/supabase/client";
import { registerMedia } from "@/server/actions";

export function MediaUploader({
  chronicleId,
  ownerId,
  privacy,
  shareToken,
  photosLeft,
  videosLeft,
  events,
}: {
  chronicleId: string;
  ownerId: string;
  privacy: ChroniclePrivacy;
  shareToken: string;
  photosLeft: number;
  videosLeft: number;
  events: { id: string; title: string }[];
}) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const disabled = photosLeft <= 0 && videosLeft <= 0;

  async function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setPending(true);
    setMessage("");
    let uploadedPath: string | null = null;
    try {
      let duration: number | null = null;
      if (file.type.startsWith("video/")) {
        duration = await readVideoDuration(file);
      }
      const checked = checkMediaMetadata({
        contentType: file.type,
        byteSize: file.size,
        durationSeconds: duration,
      });
      if (!checked.ok) {
        setMessage(checked.message);
        return;
      }
      if (checked.kind === "photo" && photosLeft <= 0) {
        setMessage("This Chronicle already holds 100 photographs.");
        return;
      }
      if (checked.kind === "video" && videosLeft <= 0) {
        setMessage("This Chronicle already holds 10 films.");
        return;
      }

      const supabase = createClient();
      if (!supabase) {
        setMessage("The registry is not connected yet.");
        return;
      }

      const mediaId = crypto.randomUUID();
      const path = storagePath({
        ownerId,
        chronicleId,
        privacy,
        shareToken,
        mediaId,
        ext: checked.ext,
      });
      uploadedPath = path;
      const uploaded = await supabase.storage.from(registryConfig.bucket).upload(path, file, {
        contentType: file.type,
        upsert: false,
      });
      if (uploaded.error) {
        uploadedPath = null;
        setMessage("The file could not be uploaded. Check its size and type, then try again.");
        return;
      }

      const captionInput = document.getElementById("new-caption") as HTMLInputElement | null;
      const eventInput = document.getElementById("new-event") as HTMLSelectElement | null;
      const result = await registerMedia({
        chronicleId,
        mediaId,
        kind: checked.kind,
        ext: checked.ext,
        caption: captionInput?.value ?? "",
        byteSize: checked.byteSize,
        durationSeconds: checked.durationSeconds,
        eventId: eventInput?.value || null,
      });
      if (!result.ok) {
        await supabase.storage.from(registryConfig.bucket).remove([path]);
        setMessage(result.message);
        return;
      }
      if (captionInput) captionInput.value = "";
      setMessage(checked.kind === "photo" ? "Photograph added." : "Film added.");
      router.refresh();
    } catch (error) {
      if (uploadedPath) {
        const supabase = createClient();
        await supabase?.storage.from(registryConfig.bucket).remove([uploadedPath]);
      }
      setMessage(error instanceof Error && error.message.includes("film") ? error.message : "The upload stopped. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--gc-line)] bg-white/70 p-4">
      <div className="grid gap-4">
        <label className="grid gap-1 text-sm font-semibold" htmlFor="new-caption">
          Caption
          <input
            id="new-caption"
            maxLength={registryConfig.maxCaptionChars}
            className="min-h-11 rounded-lg border border-[#e4d3b0] bg-white px-3 font-normal"
            placeholder="A short line for the plate"
          />
        </label>
        <label className="grid gap-1 text-sm font-semibold" htmlFor="new-event">
          Attach to a milestone
          <select id="new-event" className="min-h-11 rounded-lg border border-[#e4d3b0] bg-white px-3 font-normal" defaultValue="">
            <option value="">None</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.title}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold" htmlFor="plate-file">
          Photograph or short film
          <input
            id="plate-file"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
            disabled={disabled || pending}
            onChange={onFile}
            className="font-normal text-[var(--gc-brown-soft)] file:mr-3 file:min-h-11 file:rounded-full file:border-0 file:bg-[var(--gc-accent)] file:px-4 file:text-sm file:font-semibold file:text-[var(--gc-surface)]"
          />
        </label>
      </div>
      <p className="mt-3 text-sm text-[var(--gc-brown-soft)]" role="status">
        {pending ? "Placing the plate…" : message}
      </p>
    </div>
  );
}
