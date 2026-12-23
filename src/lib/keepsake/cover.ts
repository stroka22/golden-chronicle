import type { ChroniclePhoto } from "@/lib/keepsake/types";

/** The photograph for the free keepsake book cover: the library cover, otherwise the first photograph. */
export function coverPhotoOf(photos: ChroniclePhoto[]): ChroniclePhoto | null {
  return photos.find((photo) => photo.isCover) ?? photos[0] ?? null;
}

/** Cover photograph URL for the on-screen preview (the smaller copy when there is one). */
export function coverPreviewUrl(photos: ChroniclePhoto[]): string | null {
  const photo = coverPhotoOf(photos);
  return photo ? (photo.thumbUrl ?? photo.url) : null;
}
