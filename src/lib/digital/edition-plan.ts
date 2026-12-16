import { formatEditionDate, type TimelineChapter, type TimelineEntry } from "@/lib/digital/stages";

export type EditionFormat = "print" | "phone";

export const editionFormats: Record<EditionFormat, { label: string; width: number; height: number; note: string }> = {
  /** US Letter, 8.5 × 11 in, with full-size photographs for printing at home. */
  print: { label: "Print at home (8.5 × 11 in)", width: 612, height: 792, note: "High-resolution, letter size" },
  /** 9:16, sized for reading on a phone and sending to family. */
  phone: { label: "Phone (9:16)", width: 360, height: 640, note: "Smaller file, sized for phones" },
};

export function isEditionFormat(value: string | null | undefined): value is EditionFormat {
  return value === "print" || value === "phone";
}

export type PhotoEntry = Extract<TimelineEntry, { kind: "photo" }>;
export type EventEntry = Extract<TimelineEntry, { kind: "event" }>;

export type EditionPage =
  | { kind: "cover" }
  | { kind: "dedication"; text: string }
  | { kind: "contents"; items: { title: string; page: number }[] }
  | { kind: "chapter"; number: number; title: string; line: string; range: string | null; moments: EventEntry[] }
  | { kind: "feature"; entry: PhotoEntry }
  | { kind: "pair"; entries: PhotoEntry[] }
  | { kind: "moments"; chapter: string; entries: EventEntry[] }
  | { kind: "films"; films: { id: string; title: string; date: string | null; durationSeconds: number | null }[]; watchUrl: string | null }
  | { kind: "closing" };

function chapterRange(chapter: TimelineChapter) {
  const dates = chapter.entries.flatMap((entry) => (entry.date ? [entry.date] : []));
  if (dates.length === 0) return null;
  const first = formatEditionDate(dates[0] ?? null);
  const last = formatEditionDate(dates[dates.length - 1] ?? null);
  return first === last ? first : first + " – " + last;
}

/**
 * Lays the timeline out as pages. Milestones, the main photo, and captioned photographs get a page
 * of their own. Plain photographs share a page two at a time in print (one per page on a phone).
 * Life events are listed on each chapter's opening page, with overflow on "moments" pages.
 */
export function planEdition(input: {
  chapters: TimelineChapter[];
  dedication: string | null;
  format: EditionFormat;
  /** Films listed on their own pages before the closing page, with a link to watch them online. */
  films?: { id: string; title: string; date: string | null; durationSeconds: number | null }[];
  watchUrl?: string | null;
}): EditionPage[] {
  const perMoments = input.format === "print" ? 5 : 3;
  const perOpener = input.format === "print" ? 4 : 2;
  const body: EditionPage[] = [];
  const starts: { title: string; index: number }[] = [];
  input.chapters.forEach((chapter, chapterIndex) => {
    starts.push({ title: chapter.title, index: body.length });
    // The chapter's life events are listed on its opening page; any past the room there follow on
    // "moments" pages right after it. Photographs then run in date order.
    const events = chapter.entries.filter((entry): entry is EventEntry => entry.kind === "event");
    const onOpener = events.slice(0, perOpener);
    body.push({ kind: "chapter", number: chapterIndex + 1, title: chapter.title, line: chapter.line, range: chapterRange(chapter), moments: onOpener });
    for (let index = perOpener; index < events.length; index += perMoments) {
      body.push({ kind: "moments", chapter: chapter.title, entries: events.slice(index, index + perMoments) });
    }
    let pending: PhotoEntry[] = [];
    const flushPhotos = () => {
      if (pending.length === 0) return;
      body.push(pending.length === 2 ? { kind: "pair", entries: pending } : { kind: "feature", entry: pending[0] as PhotoEntry });
      pending = [];
    };
    for (const entry of chapter.entries) {
      if (entry.kind === "event") continue;
      const standalone = entry.feature || Boolean(entry.caption) || input.format === "phone";
      if (standalone) {
        flushPhotos();
        body.push({ kind: "feature", entry });
        continue;
      }
      pending.push(entry);
      if (pending.length === 2) flushPhotos();
    }
    flushPhotos();
  });
  const front: EditionPage[] = [{ kind: "cover" }];
  if (input.dedication?.trim()) front.push({ kind: "dedication", text: input.dedication.trim() });
  const contentsAt = front.length;
  const offset = contentsAt + 2; // pages are numbered from 1; the contents page itself comes first
  front.push({ kind: "contents", items: starts.map((start) => ({ title: start.title, page: start.index + offset })) });
  const films = input.films ?? [];
  const perFilms = input.format === "print" ? 14 : 7;
  for (let index = 0; index < films.length; index += perFilms) {
    body.push({ kind: "films", films: films.slice(index, index + perFilms), watchUrl: input.watchUrl ?? null });
  }
  return [...front, ...body, { kind: "closing" }];
}
