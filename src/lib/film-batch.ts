import { limitLabel } from "@/lib/media-file";
import { registryConfig } from "@/lib/config";

/** Why one film in a batch was not added. */
export type FilmSkipReason =
  | "too-large"
  | "too-long"
  | "unreadable"
  | "not-film"
  | "limit"
  | "failed";

export type FilmSkip = { name: string; reason: FilmSkipReason; message: string };

const reasonOrder: FilmSkipReason[] = ["too-large", "too-long", "unreadable", "not-film", "failed", "limit"];

function reasonLabel(reason: FilmSkipReason) {
  switch (reason) {
    case "too-large":
      return `over ${limitLabel(registryConfig.maxVideoBytes)}`;
    case "too-long":
      return `over ${registryConfig.maxVideoSeconds} seconds`;
    case "unreadable":
      return "could not be read";
    case "not-film":
      return "not an MP4, WebM or MOV film";
    case "limit":
      return `over the ${registryConfig.videosPerChronicle}-film limit`;
    case "failed":
      return "upload did not finish";
  }
}

/** Maps a validation message from checkMediaMetadata to a skip reason. */
export function skipReasonFor(message: string, kind?: string): FilmSkipReason {
  if (kind && kind !== "video") return "not-film";
  if (message.includes("or smaller") || message.includes("empty")) return "too-large";
  if (message.includes("seconds or shorter")) return "too-long";
  if (message.includes("could not be read")) return "unreadable";
  if (message.startsWith("Use a ")) return "not-film";
  return "failed";
}

/**
 * End-of-batch message.
 * One film keeps the old single-film wording. Several films read like
 * "Added 3 films. Skipped 1 (over 200 MB)." Skipped films are listed by name with their reason.
 */
export function summarizeFilmBatch(added: number, skipped: FilmSkip[], selected: number) {
  if (selected === 1) {
    if (added === 1) return "Film added to the library. Tap it to add a caption.";
    return skipped[0]?.message ?? "The film could not be added.";
  }
  const parts = [added === 1 ? "Added 1 film." : `Added ${added} films.`];
  if (skipped.length > 0) {
    const counts = reasonOrder
      .map((reason) => ({ reason, n: skipped.filter((s) => s.reason === reason).length }))
      .filter((entry) => entry.n > 0)
      .map((entry) => reasonLabel(entry.reason));
    parts.push(`Skipped ${skipped.length} (${counts.join(", ")}).`);
  }
  if (added > 0) parts.push(added === 1 ? "Tap it to add a caption." : "Tap a film to add a caption.");
  return parts.join(" ");
}

/** One line per skipped film, for the list under the summary. */
export function skippedFilmLines(skipped: FilmSkip[]) {
  return skipped.map((skip) => `${skip.name}: ${skip.message}`);
}

/** Progress line while a batch uploads, e.g. "Adding film 2 of 4…". */
export function filmProgressLabel(index: number, total: number) {
  return total === 1 ? "Adding film…" : `Adding film ${index + 1} of ${total}…`;
}

/** How many of the selected films fit in the remaining slots. */
export function filmsThatFit(selected: number, videosLeft: number) {
  return Math.max(0, Math.min(selected, videosLeft));
}
