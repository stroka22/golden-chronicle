// Pure helpers for film preview pictures (posters). No DOM or server access, so they run under node --test.
//
// A film poster is a JPEG stored in the same bucket and folder as the film, named <film id>_p.jpg.
// Same folder means the same storage rules apply: owner access, public Chronicles, and the
// link-only share-token folder. No column or migration is involved. A film with no poster
// simply has no preview picture yet, and the player falls back to a frame hint.

const filmPathPattern = /\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.(mp4|webm|mov)$/i;
const posterPathPattern = /_p\.jpg$/i;

/** Longest edge of a stored poster, in pixels. */
export const filmPosterLongEdge = 960;
export const filmPosterQuality = 0.82;

/** The poster path for a film path, or null if the path is not a film. */
export function filmPosterPath(filmPath: string): string | null {
  if (!filmPathPattern.test(filmPath)) return null;
  return filmPath.replace(/\.(mp4|webm|mov)$/i, "_p.jpg");
}

export function isFilmPosterPath(path: string) {
  return posterPathPattern.test(path);
}

/** Film paths plus their poster paths, for removing or moving both together. */
export function withFilmPosters(paths: readonly string[]): string[] {
  return paths.flatMap((path) => {
    const poster = filmPosterPath(path);
    return poster ? [path, poster] : [path];
  });
}

/** Size a poster is drawn at: the long edge shrinks to the limit, a smaller frame is never enlarged. */
export function filmPosterSize(width: number, height: number, edge = filmPosterLongEdge) {
  const scale = Math.min(1, edge / Math.max(width, height, 1));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

/** Where to grab the preview frame: a little in, so it is not a black opening frame, but never past the end. */
export function filmPosterTime(duration: number) {
  if (!Number.isFinite(duration) || duration <= 0) return 0.1;
  return Math.max(0, Math.min(0.5, duration / 2, duration - 0.05));
}

/** The player source: unchanged when a poster exists, otherwise a frame hint for browsers that honor it. */
export function filmVideoSrc(url: string, posterUrl?: string | null) {
  if (!url || posterUrl || url.includes("#")) return url;
  return url + "#t=0.001";
}
