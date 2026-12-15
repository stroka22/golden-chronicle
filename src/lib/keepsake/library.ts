// Pure helpers for the one photo-and-film library. No DOM or server access, so they run under node --test.
import { registryConfig } from "@/lib/config";

export type MoveFit = { ok: true; ext: "jpg" | "jpeg" | "webp"; contentType: "image/jpeg" | "image/webp" } | { ok: false };

/**
 * Whether a photograph stored by the older Plates uploader can move into the library.
 * The library only holds JPEG or WebP up to 8 MB. A photograph tied to a life milestone stays
 * where it is so that link is not lost.
 */
export function photoMoveEligibility(input: { storagePath: string; byteSize: number; eventId: string | null }): MoveFit {
  if (input.eventId) return { ok: false };
  const ext = input.storagePath.split(".").pop()?.toLowerCase() ?? "";
  if (input.byteSize <= 0 || input.byteSize > registryConfig.maxLibraryPhotoBytes) return { ok: false };
  if (ext === "jpg" || ext === "jpeg") return { ok: true, ext, contentType: "image/jpeg" };
  if (ext === "webp") return { ok: true, ext, contentType: "image/webp" };
  return { ok: false };
}

/** Photographs in the one library: library photographs plus earlier photographs not yet moved up. */
export function photosInLibrary(libraryIds: readonly string[], earlierPhotoIds: readonly string[]) {
  const have = new Set(libraryIds);
  return libraryIds.length + earlierPhotoIds.filter((id) => !have.has(id)).length;
}

/** Earlier photographs that still need to show as their own tiles. */
export function earlierPhotosToShow<T extends { id: string }>(earlier: readonly T[], libraryIds: readonly string[]) {
  const have = new Set(libraryIds);
  return earlier.filter((item) => !have.has(item.id));
}

export function filmDuration(seconds: number | null) {
  if (seconds == null || !Number.isFinite(seconds) || seconds <= 0) return "";
  const whole = Math.round(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}
