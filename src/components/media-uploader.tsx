"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { registryConfig, type ChroniclePrivacy } from "@/lib/config";
import {
  filmProgressLabel,
  skipReasonFor,
  skippedFilmLines,
  summarizeFilmBatch,
  type FilmSkip,
} from "@/lib/film-batch";
import { checkMediaMetadata, contentTypeFor, limitLabel, readVideoDuration } from "@/lib/media-file";
import { filmPosterPath } from "@/lib/film-poster";
import { captureFilmPoster } from "@/lib/film-poster-capture";
import { storagePath } from "@/lib/media-path";
import { createClient } from "@/lib/supabase/client";
import { registerMedia } from "@/server/actions";
import { quietButtonClass } from "@/components/ui";

type SupabaseBrowserClient = NonNullable<ReturnType<typeof createClient>>;

/** Saves a JPEG preview frame next to the film. Never throws: a missing poster only means no preview yet. */
async function storeFilmPoster(supabase: SupabaseBrowserClient, file: File, filmPath: string) {
  const posterPath = filmPosterPath(filmPath);
  if (!posterPath) return;
  try {
    const poster = await captureFilmPoster(file);
    if (!poster) return;
    await supabase.storage.from(registryConfig.bucket).upload(posterPath, poster, {
      contentType: "image/jpeg",
      upsert: false,
    });
  } catch {
    // The film itself is stored; the dashboard backfill can make the poster later.
  }
}

/**
 * Adds short films to the one library. Photos have their own path, the sticky Add photos button,
 * so this uploader only takes films. Several films can be picked at once; they upload one after
 * another, and a film that fails is skipped without stopping the rest. The caption and milestone
 * are set afterward by tapping the film.
 */
export function MediaUploader({
  chronicleId,
  ownerId,
  privacy,
  shareToken,
  videosLeft,
  sample = false,
}: {
  chronicleId: string;
  ownerId?: string;
  privacy?: ChroniclePrivacy;
  shareToken?: string;
  videosLeft: number;
  sample?: boolean;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [skippedLines, setSkippedLines] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const disabled = videosLeft <= 0;

  /** Uploads one film. Returns null when it was added, or why it was skipped. */
  async function uploadOne(
    supabase: SupabaseBrowserClient,
    file: File,
    owner: { ownerId: string; privacy: ChroniclePrivacy; shareToken: string },
  ): Promise<FilmSkip | null> {
    const skip = (reason: FilmSkip["reason"], text: string): FilmSkip => ({ name: file.name, reason, message: text });
    const contentType = contentTypeFor(file);

    // Check the size and type before reading the film, so an oversized file is reported by its size.
    if (file.size > registryConfig.maxVideoBytes) {
      const checked = checkMediaMetadata({ contentType, byteSize: file.size, durationSeconds: 1 });
      if (!checked.ok) {
        return checked.message.startsWith("Photographs")
          ? skip("not-film", "Add photos with the Add photos button in Photographs above. This button is for films.")
          : skip(skipReasonFor(checked.message), checked.message);
      }
    }

    let duration: number | null = null;
    if (contentType.startsWith("video/")) {
      try {
        duration = await readVideoDuration(file);
      } catch {
        duration = null;
      }
    }
    const checked = checkMediaMetadata({ contentType, byteSize: file.size, durationSeconds: duration });
    if (!checked.ok) return skip(skipReasonFor(checked.message), checked.message);
    if (checked.kind !== "video") {
      return skip("not-film", "Add photos with the Add photos button in Photographs above. This button is for films.");
    }

    const mediaId = crypto.randomUUID();
    const path = storagePath({
      ownerId: owner.ownerId,
      chronicleId,
      privacy: owner.privacy,
      shareToken: owner.shareToken,
      mediaId,
      ext: checked.ext,
    });
    try {
      const uploaded = await supabase.storage.from(registryConfig.bucket).upload(path, file, {
        contentType,
        upsert: false,
      });
      if (uploaded.error) {
        return skip("failed", "The film could not be uploaded. Check its size and type, then try again.");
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
        return skip("failed", result.message);
      }
      // A preview picture is a bonus: if the browser cannot grab a frame, the film is still added.
      await storeFilmPoster(supabase, file, path);
      return null;
    } catch {
      const poster = filmPosterPath(path);
      await supabase.storage.from(registryConfig.bucket).remove(poster ? [path, poster] : [path]).catch(() => undefined);
      return skip("failed", "The upload stopped. Try again.");
    }
  }

  async function onFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = event.target.files ? [...event.target.files] : [];
    event.target.value = "";
    if (files.length === 0) return;

    setSkippedLines([]);
    if (!ownerId || !privacy || !shareToken) {
      setMessage("The registry is not connected yet.");
      return;
    }
    const supabase = createClient();
    if (!supabase) {
      setMessage("The registry is not connected yet.");
      return;
    }

    setPending(true);
    setMessage(filmProgressLabel(0, files.length));
    let slots = Math.max(0, videosLeft);
    let added = 0;
    const skipped: FilmSkip[] = [];
    try {
      for (let index = 0; index < files.length; index += 1) {
        const file = files[index];
        setMessage(filmProgressLabel(index, files.length));
        if (slots <= 0) {
          skipped.push({
            name: file.name,
            reason: "limit",
            message: `This Chronicle already holds ${registryConfig.videosPerChronicle} films.`,
          });
          continue;
        }
        const problem = await uploadOne(supabase, file, { ownerId, privacy, shareToken });
        if (problem) {
          skipped.push(problem);
        } else {
          added += 1;
          slots -= 1;
        }
      }
      setMessage(summarizeFilmBatch(added, skipped, files.length));
      setSkippedLines(files.length > 1 ? skippedFilmLines(skipped) : []);
      if (added > 0) router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid gap-2">
      <input
        ref={inputRef}
        id="film-file"
        type="file"
        accept="video/mp4,video/webm,video/quicktime,.mov,.mp4,.m4v,.webm"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled || pending}
        onChange={onFiles}
      />
      <button
        type="button"
        className={quietButtonClass}
        disabled={(disabled && !sample) || pending}
        onClick={() => {
          if (sample) {
            setMessage("Sample only. Films aren't stored on this page.");
            return;
          }
          inputRef.current?.click();
        }}
      >
        {pending ? "Adding films…" : disabled ? "Film limit reached" : "Add short films"}
      </button>
      <p className="text-xs leading-5 text-[var(--gc-brown-soft)]">
        Pick one or more. MP4, WebM or MOV, each up to 60 seconds and {limitLabel(registryConfig.maxVideoBytes).replace(" ", "\u00a0")}.{" "}
        {Math.max(0, videosLeft)} of {registryConfig.videosPerChronicle} left.
      </p>
      <div className="text-sm leading-6 text-[var(--gc-brown-deep)]" role="status" aria-live="polite">
        <p>{message}</p>
        {!pending && skippedLines.length > 0 ? (
          <ul className="mt-1 grid gap-0.5 text-xs leading-5 text-[var(--gc-brown-soft)]">
            {skippedLines.map((line, index) => (
              <li key={index} className="break-words">
                {line}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
