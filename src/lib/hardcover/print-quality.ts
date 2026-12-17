import type { KeepsakePageDraft } from "@/lib/keepsake/types";

/**
 * Print sharpness check for the keepsake book. It uses the width and height stored with each library
 * photograph (after the browser's resize at upload, so at most 2400px on the long edge).
 *
 * The photo frames follow the book page layouts (book-page-view.tsx / pdf-document.tsx): a full-bleed
 * page is the whole page; a photo-and-caption page has an 8% margin with the caption below the photo;
 * a two-photo page splits the area inside the margin into two tall columns. Photographs fill their frame (cropped to fit), so the sharpness is the
 * smaller of the two pixels-per-inch figures.
 *
 * 300 pixels per inch is ideal for print. Below 150 a photograph can look soft or blurry, so that is
 * where the owner is warned. It is a warning only; ordering is never blocked by it.
 */
export const printQuality = { warnBelowPpi: 150, idealPpi: 300 } as const;

const frames = {
  full_bleed: { width: 1, height: 1 },
  photo_caption: { width: 0.84, height: 0.57 },
  two_up: { width: 0.41, height: 0.84 },
} as const;

/** Inches of each photo frame for a square book of this edge length (8 or 10.75 inches). */
export function photoFrameInches(layout: KeepsakePageDraft["layout"], edgeInches: number) {
  const frame = frames[layout] ?? frames.photo_caption;
  return { width: frame.width * edgeInches, height: frame.height * edgeInches };
}

/** Pixels per inch a photograph gets when it fills a frame (cropped to fit). */
export function effectivePpi(width: number, height: number, frame: { width: number; height: number }) {
  return Math.floor(Math.min(width / frame.width, height / frame.height));
}

export type PrintPhoto = { id: string; width: number | null; height: number | null; caption?: string | null };

export type PrintWarning = { photoId: string; page: number; ppi: number; caption: string | null };

export type PrintCheck = {
  /** Photographs likely to print soft at this size, in page order. Page numbers count the title page as page 1. */
  soft: PrintWarning[];
  /** Photographs with no stored size (older uploads), which could not be checked. */
  unknown: number;
};

export function checkPrintQuality(pages: KeepsakePageDraft[], photos: PrintPhoto[], edgeInches: number): PrintCheck {
  const byId = new Map(photos.map((photo) => [photo.id, photo]));
  const soft: PrintWarning[] = [];
  let unknown = 0;
  pages.forEach((page, index) => {
    const frame = photoFrameInches(page.layout, edgeInches);
    for (const id of page.photoIds) {
      const photo = byId.get(id);
      if (!photo || !photo.width || !photo.height) {
        unknown += 1;
        continue;
      }
      const ppi = effectivePpi(photo.width, photo.height, frame);
      if (ppi < printQuality.warnBelowPpi) soft.push({ photoId: id, page: index + 2, ppi, caption: photo.caption ?? null });
    }
  });
  return { soft, unknown };
}
