// Pure helpers for photograph thumbnails. No DOM or server access, so they run under node --test.
//
// A thumbnail is a small JPEG stored in the same bucket and folder as its photograph, named
// <photo id>_t.jpg. Same folder means the same storage rules apply: owner access, public
// Chronicles, and the link-only share-token folder. No column or path constraint is involved.

const photoPathPattern = /\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.(jpg|jpeg|webp)$/i;
const thumbPathPattern = /_t\.jpg$/i;

/** The thumbnail path for a library photograph path, or null if the path is not a library photograph. */
export function thumbnailPath(photoPath: string): string | null {
  if (!photoPathPattern.test(photoPath)) return null;
  return photoPath.replace(/\.(jpg|jpeg|webp)$/i, "_t.jpg");
}

export function isThumbnailPath(path: string) {
  return thumbPathPattern.test(path);
}

/** Photograph paths plus their thumbnail paths, for removing or moving both together. */
export function withThumbnails(photoPaths: readonly string[]): string[] {
  return photoPaths.flatMap((path) => {
    const thumb = thumbnailPath(path);
    return thumb ? [path, thumb] : [path];
  });
}

/** Splits a list into chunks, for storage and database calls that take a bounded list. */
export function chunk<T>(items: readonly T[], size: number): T[][] {
  const out: T[][] = [];
  for (let index = 0; index < items.length; index += size) out.push(items.slice(index, index + size));
  return out;
}

/** The size a thumbnail is drawn at: the long edge shrinks to `edge`, a smaller photograph is never enlarged. */
export function thumbnailSize(width: number, height: number, edge: number) {
  const scale = Math.min(1, edge / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}
