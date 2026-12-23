import { digitalEdition } from "@/lib/digital/products";
import { planEdition, type EditionPage } from "@/lib/digital/edition-plan";
import type { DigitalSource } from "@/lib/digital/source";
import { buildTimeline, yearsLine } from "@/lib/digital/stages";
import type { EditionFilm } from "@/lib/digital/films";

export type BookPhoto = { src: string; full: string; caption: string | null; date: string | null; label: string | null; alt: string; portrait: boolean };

export type BookPage =
  | { kind: "cover"; name: string; years: string | null; photo: BookPhoto | null }
  | { kind: "endpaper" }
  | { kind: "title"; name: string; years: string | null; dedication: string | null; memorial: boolean }
  | { kind: "chapter"; number: number; title: string; line: string; range: string | null; moments: { id: string; date: string; title: string; body: string | null }[] }
  | { kind: "moments"; chapter: string; moments: { id: string; date: string; title: string; body: string | null }[] }
  | { kind: "hero"; photo: BookPhoto }
  | { kind: "matted"; photo: BookPhoto }
  | { kind: "pair"; photos: BookPhoto[] }
  | { kind: "film"; film: EditionFilm; still: string | null }
  | { kind: "films"; films: EditionFilm[] }
  | { kind: "dedication"; name: string; dedication: string | null; memorial: boolean }
  | { kind: "back" };

const roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function romanNumeral(value: number) {
  return roman[value] ?? String(value);
}

/** Lays the Digital Edition out as the pages of a bound book: cover, endpapers, title, chapters, photographs, films, dedication, back. */
export function bookPages(source: DigitalSource, sample = false): BookPage[] {
  const timeline = buildTimeline(source, digitalEdition.photoCap);
  const planned: EditionPage[] = planEdition({ chapters: timeline.chapters, dedication: null, format: "phone" });
  const byId = new Map(source.photos.map((photo) => [photo.id, photo]));
  const toPhoto = (photoId: string, caption: string | null, date: string | null, label: string | null): BookPhoto | null => {
    const photo = byId.get(photoId);
    if (!photo) return null;
    return {
      src: photo.thumbUrl ?? photo.url,
      full: photo.url,
      caption,
      date,
      label,
      alt: caption ?? "Photograph of " + source.name,
      portrait: Boolean(photo.width && photo.height && photo.height > photo.width),
    };
  };
  const coverPhoto = source.photos.find((photo) => photo.isCover) ?? source.photos[0] ?? null;
  const cover = coverPhoto ? toPhoto(coverPhoto.id, null, null, null) : null;
  const years = yearsLine(source);
  const memorial = source.status === "in_loving_memory";
  const dedication = source.dedication?.trim() || null;

  const pages: BookPage[] = [
    { kind: "cover", name: source.name, years, photo: cover },
    { kind: "endpaper" },
    { kind: "title", name: source.name, years, dedication, memorial },
  ];

  let plainCount = 0;
  for (const page of planned) {
    if (page.kind === "chapter") {
      pages.push({ kind: "chapter", number: page.number, title: page.title, line: page.line, range: page.range, moments: page.moments });
    } else if (page.kind === "moments") {
      pages.push({ kind: "moments", chapter: page.chapter, moments: page.entries });
    } else if (page.kind === "feature" || page.kind === "pair") {
      const entries = page.kind === "feature" ? [page.entry] : page.entries;
      const photos = entries.flatMap((entry) => {
        const photo = toPhoto(entry.photoId, entry.caption, entry.date, entry.label);
        return photo ? [photo] : [];
      });
      if (photos.length === 0) continue;
      if (photos.length === 2) {
        pages.push({ kind: "pair", photos });
        continue;
      }
      const photo = photos[0]!;
      // Milestones, the cover and captioned photographs get a full-bleed hero page; plain ones are matted.
      if (page.kind === "feature" && (page.entry.feature || photo.caption)) {
        pages.push({ kind: "hero", photo });
      } else {
        plainCount += 1;
        pages.push(plainCount % 3 === 0 ? { kind: "hero", photo } : { kind: "matted", photo });
      }
    }
  }

  const films = source.films ?? [];
  if (films.length > 0) {
    pages.push({ kind: "films", films });
    for (const film of films) pages.push({ kind: "film", film, still: cover?.src ?? null });
  }
  pages.push({ kind: "dedication", name: source.name, dedication, memorial });
  pages.push({ kind: "endpaper" });
  pages.push({ kind: "back" });
  void sample;
  return pages;
}
