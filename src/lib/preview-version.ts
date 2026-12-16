import { createHash } from "node:crypto";

/**
 * Short version for a link preview image URL. It changes whenever anything the card shows changes
 * (privacy, name, dates, main photo, dedication), so messengers and the CDN fetch a fresh image
 * instead of a copy cached while the Chronicle was private or had another photo.
 */
export function previewVersion(parts: (string | number | boolean | null | undefined)[]) {
  return createHash("sha1")
    .update(parts.map((part) => (part === null || part === undefined ? "" : String(part))).join("|"))
    .digest("hex")
    .slice(0, 12);
}

/** The storage object path inside a signed or public Supabase URL (stable across re-signings). */
export function storagePathOf(url: string | null | undefined) {
  if (!url) return "";
  try {
    return decodeURIComponent(new URL(url).pathname);
  } catch {
    return url.split("?")[0];
  }
}
