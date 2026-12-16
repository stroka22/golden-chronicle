import { mapPool } from "@/lib/keepsake/photo-source";
import { renderEditionPdf, type EditionPhotoSource } from "@/lib/digital/edition-document";
import { planEdition, type EditionFormat } from "@/lib/digital/edition-plan";
import { posterPhotos } from "@/lib/digital/picks";
import { renderPosterPdf, type PosterSize } from "@/lib/digital/poster-document";
import { digitalEdition, milestonePoster } from "@/lib/digital/products";
import type { DigitalSource } from "@/lib/digital/source";
import { buildTimeline, yearsLine } from "@/lib/digital/stages";

/** Turns a photograph URL into a data URI (signed fetch in production, a file read for the sample). */
export type PhotoLoader = (url: string) => Promise<string | null>;

export async function buildEditionPdf(source: DigitalSource, format: EditionFormat, load: PhotoLoader, sample = false) {
  const timeline = buildTimeline(source, digitalEdition.photoCap);
  const pages = planEdition({
    chapters: timeline.chapters,
    dedication: source.dedication,
    format,
    films: source.films ?? [],
    watchUrl: source.editionUrl ?? null,
  });
  const used = new Set(timeline.chapters.flatMap((chapter) => chapter.entries.flatMap((entry) => (entry.kind === "photo" ? [entry.photoId] : []))));
  const cover = source.photos.find((photo) => photo.isCover) ?? source.photos[0] ?? null;
  if (cover) used.add(cover.id);
  const wanted = source.photos.filter((photo) => used.has(photo.id));
  // Print uses the full photograph. The phone version uses the 640px copy when there is one.
  const loaded = await mapPool(wanted, 4, async (photo) => {
    const url = format === "phone" ? (photo.thumbUrl ?? photo.url) : photo.url;
    const src = await load(url);
    return [photo.id, { src, width: photo.width, height: photo.height } satisfies EditionPhotoSource] as const;
  });
  const byId = new Map(loaded);
  const buffer = await renderEditionPdf({
    format,
    name: source.name,
    years: yearsLine(source),
    memorial: source.status === "in_loving_memory",
    coverPhoto: cover ? (byId.get(cover.id) ?? null) : null,
    pages,
    photo: (id) => byId.get(id) ?? null,
    sample,
  });
  return { buffer, pages: pages.length, photos: timeline.photoCount, leftOut: timeline.leftOut };
}

export async function buildPosterPdf(source: DigitalSource, size: PosterSize, load: PhotoLoader, sample = false) {
  const picks = posterPhotos(source.photos, milestonePoster.tiles);
  if (!picks.hero) return null;
  const tiles = await mapPool(picks.tiles, 4, async ({ photo, label }) => ({
    src: await load(size === "letter" ? (photo.thumbUrl ?? photo.url) : photo.url),
    label,
    date: photo.takenOn,
    caption: photo.caption,
  }));
  return renderPosterPdf({
    size,
    name: source.name,
    years: yearsLine(source),
    memorial: source.status === "in_loving_memory",
    hero: { src: await load(picks.hero.url) },
    tiles,
    sample,
  });
}
