// Pure helpers for the Chronicle photo uploader. No DOM access, so they run under node --test.

const HEIC_TYPES = new Set(["image/heic", "image/heif", "image/heic-sequence", "image/heif-sequence"]);
const IMAGE_EXT = /\.(jpe?g|png|webp|gif|heic|heif|avif)$/i;
const HEIC_EXT = /\.(heic|heif)$/i;
const VIDEO_EXT = /\.(mp4|m4v|mov|webm)$/i;

type NamedFile = { name: string; type: string };

/** iPhone photos arrive as HEIC/HEIF. Some browsers send an empty type, so the extension counts too. */
export function isHeicFile(file: NamedFile) {
  return HEIC_TYPES.has(file.type.toLowerCase()) || HEIC_EXT.test(file.name);
}

export function isPhotoFile(file: NamedFile) {
  return file.type.startsWith("image/") || IMAGE_EXT.test(file.name);
}

export function isFilmFile(file: NamedFile) {
  return file.type.startsWith("video/") || (!file.type && VIDEO_EXT.test(file.name));
}

/** Sorts a drop or a picker selection into photos, films and anything else. */
export function sortDropped<T extends NamedFile>(files: T[]) {
  const photos: T[] = [];
  const films: T[] = [];
  const other: T[] = [];
  for (const file of files) {
    if (isPhotoFile(file)) photos.push(file);
    else if (isFilmFile(file)) films.push(file);
    else other.push(file);
  }
  return { photos, films, other };
}

/** Number of uploads that run at once. A few in parallel is much faster on phones without swamping memory. */
export const PHOTO_UPLOAD_CONCURRENCY = 3;

/**
 * Number of photos decoded and resized at once. A full-size iPhone photo takes about 48 MB once decoded,
 * and iPhone Safari reloads the tab when a page uses too much memory, so decoding stays one at a time
 * while finished photos keep uploading in parallel.
 */
export const PHOTO_PREPARE_CONCURRENCY = 1;

/** A gate that lets at most limit tasks run at once and queues the rest in order of arrival. */
export function createGate(limit: number) {
  let active = 0;
  const queue: (() => void)[] = [];
  const max = Math.max(1, limit);
  return async function run<R>(task: () => Promise<R>): Promise<R> {
    if (active >= max) await new Promise<void>((resolve) => queue.push(resolve));
    else active += 1;
    try {
      return await task();
    } finally {
      const next = queue.shift();
      if (next) next();
      else active -= 1;
    }
  };
}

/**
 * Runs worker over items with at most limit in flight, in order of arrival.
 * Resolves with each item's result in input order. A rejected worker counts as undefined.
 */
export async function runWithConcurrency<T, R>(
  items: readonly T[],
  limit: number,
  worker: (item: T, index: number) => Promise<R>,
): Promise<(R | undefined)[]> {
  const results: (R | undefined)[] = new Array(items.length);
  let next = 0;
  const lanes = Math.max(1, Math.min(limit, items.length));
  async function lane() {
    while (next < items.length) {
      const index = next;
      next += 1;
      try {
        results[index] = await worker(items[index] as T, index);
      } catch {
        results[index] = undefined;
      }
    }
  }
  await Promise.all(Array.from({ length: lanes }, () => lane()));
  return results;
}

export function uploadSummary(stored: number, failed: number) {
  const parts: string[] = [];
  if (stored > 0) parts.push(stored === 1 ? "1 photo added. Tap it in the library to add a caption." : `${stored} photos added. Tap one to add a caption.`);
  if (failed > 0) parts.push(failed === 1 ? "1 photo didn't upload. Tap it to try again." : `${failed} photos didn't upload. Tap each one to try again.`);
  return parts.join(" ");
}
