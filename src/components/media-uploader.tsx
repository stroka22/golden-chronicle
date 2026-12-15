"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { registryConfig, type ChroniclePrivacy } from "@/lib/config";
import { checkMediaMetadata, readVideoDuration } from "@/lib/media-file";
import { storagePath } from "@/lib/media-path";
import { createClient } from "@/lib/supabase/client";
import { registerMedia } from "@/server/actions";
import { quietButtonClass } from "@/components/ui";

/**
 * Adds a short film to the Plates. Photos have one path, the sticky Add photos button in the
 * photo library, so this uploader only takes films. Caption and milestone are set on the plate afterward.
 */
export function MediaUploader({
  chronicleId,
  ownerId,
  privacy,
  shareToken,
  videosLeft,
}: {
  chronicleId: string;
  ownerId: string;
  privacy: ChroniclePrivacy;
  shareToken: string;
  videosLeft: number;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const disabled = videosLeft <= 0;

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
      if (checked.kind !== "video") {
        setMessage("Add photos with the Add photos button in Photographs above. This button is for films.");
        return;
      }
      if (videosLeft <= 0) {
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

      const result = await registerMedia({
        chronicleId,
        mediaId,
        kind: checked.kind,
        ext: checked.ext,
        caption: "",
        byteSize: checked.byteSize,
        durationSeconds: checked.durationSeconds,
        eventId: null,
      });
      if (!result.ok) {
        await supabase.storage.from(registryConfig.bucket).remove([path]);
        setMessage(result.message);
        return;
      }
      setMessage("Film added. Give it a caption below.");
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
    <div className="grid gap-2">
      <input
        ref={inputRef}
        id="plate-file"
        type="file"
        accept="video/mp4,video/webm,video/quicktime,.mov,.mp4,.m4v,.webm"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled || pending}
        onChange={onFile}
      />
      <button type="button" className={quietButtonClass} disabled={disabled || pending} onClick={() => inputRef.current?.click()}>
        {pending ? "Adding film…" : disabled ? "Film limit reached" : "Add a short film"}
      </button>
      <p className="text-sm leading-6 text-[var(--gc-brown-deep)]" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
