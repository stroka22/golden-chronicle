import { milestoneLabel } from "@/lib/keepsake/milestones";
import { chosenPhotos } from "@/lib/digital/selection";

/**
 * Chapters of the Digital Edition timeline. These are editorial chapters for a keepsake, not health
 * guidance. When the Chronicle has a birth date, photographs and events are grouped by age; otherwise
 * (no date, or the date is an adoption day) they are grouped by calendar year.
 */
export const lifeStages = [
  { id: "puppyhood", title: "Puppyhood", line: "The first year.", fromMonths: 0, toMonths: 12 },
  { id: "young", title: "The young years", line: "One to three.", fromMonths: 12, toMonths: 36 },
  { id: "prime", title: "The golden years", line: "Three to eight.", fromMonths: 36, toMonths: 96 },
  { id: "senior", title: "The senior years", line: "Eight and beyond.", fromMonths: 96, toMonths: Number.POSITIVE_INFINITY },
] as const;

export type TimelineSource = {
  name: string;
  dateKind: "birth" | "adoption";
  birthDate: string | null;
  passingDate: string | null;
  status: "living" | "in_loving_memory";
  photos: {
    id: string;
    takenOn: string | null;
    caption: string | null;
    milestone: string | null;
    isCover: boolean;
    position: number;
  }[];
  events: { id: string; title: string; body: string | null; eventDate: string }[];
  /** Photographs the owner chose for the Digital Edition. Null or missing: the automatic selection. */
  editionPhotoIds?: string[] | null;
};

export type TimelineEntry =
  | { kind: "photo"; id: string; photoId: string; date: string | null; label: string | null; caption: string | null; feature: boolean }
  | { kind: "event"; id: string; date: string; title: string; body: string | null };

export type TimelineChapter = {
  id: string;
  title: string;
  line: string;
  entries: TimelineEntry[];
};

const isoDate = /^\d{4}-\d{2}-\d{2}/;

function validDate(value: string | null | undefined) {
  return value && isoDate.test(value) ? value.slice(0, 10) : null;
}

export function monthsBetween(from: string, to: string) {
  const [fy, fm, fd] = from.split("-").map(Number);
  const [ty, tm, td] = to.split("-").map(Number);
  if (!fy || !fm || !fd || !ty || !tm || !td) return 0;
  let months = (ty - fy) * 12 + (tm - fm);
  if (td < fd) months -= 1;
  return months;
}

export function stageFor(birthDate: string, date: string) {
  const months = Math.max(0, monthsBetween(birthDate, date));
  return lifeStages.find((stage) => months >= stage.fromMonths && months < stage.toMonths) ?? lifeStages[0];
}

export function formatEditionDate(value: string | null) {
  const date = validDate(value);
  if (!date) return null;
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y ?? 2000, (m ?? 1) - 1, d ?? 1)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Picks the photographs that go in the edition when the library is larger than the cap: the main photo
 * and every milestone first, then the rest spread evenly across the life, in date order.
 */
export function selectEditionPhotos<T extends TimelineSource["photos"][number]>(photos: T[], cap: number): T[] {
  if (photos.length <= cap) return photos;
  const keep = new Set<string>();
  for (const photo of photos) {
    if (keep.size >= cap) break;
    if (photo.isCover || photo.milestone) keep.add(photo.id);
  }
  const rest = photos.filter((photo) => !keep.has(photo.id));
  const room = cap - keep.size;
  if (room > 0 && rest.length > 0) {
    const step = rest.length / room;
    for (let index = 0; index < room; index += 1) {
      const pick = rest[Math.min(rest.length - 1, Math.floor(index * step))];
      if (pick) keep.add(pick.id);
    }
  }
  return photos.filter((photo) => keep.has(photo.id));
}

function sortKey(entry: TimelineEntry) {
  return entry.date ?? "9999-12-31";
}

export function buildTimeline(source: TimelineSource, photoCap: number): { chapters: TimelineChapter[]; photoCount: number; leftOut: number } {
  const ordered = [...source.photos].sort((a, b) => {
    const ak = validDate(a.takenOn) ?? "9999-12-31";
    const bk = validDate(b.takenOn) ?? "9999-12-31";
    return ak.localeCompare(bk) || a.position - b.position;
  });
  const chosen = chosenPhotos(ordered, selectEditionPhotos(ordered, photoCap), source.editionPhotoIds, photoCap);
  const entries: TimelineEntry[] = [
    ...chosen.map((photo): TimelineEntry => ({
      kind: "photo",
      id: "photo-" + photo.id,
      photoId: photo.id,
      date: validDate(photo.takenOn),
      label: milestoneLabel(photo.milestone),
      caption: photo.caption?.trim() || null,
      feature: Boolean(photo.isCover || photo.milestone),
    })),
    ...source.events.flatMap((event): TimelineEntry[] => {
      const date = validDate(event.eventDate);
      if (!date) return [];
      return [{ kind: "event", id: "event-" + event.id, date, title: event.title, body: event.body?.trim() || null }];
    }),
  ].sort((a, b) => sortKey(a).localeCompare(sortKey(b)) || (a.kind === b.kind ? 0 : a.kind === "event" ? -1 : 1));

  const birth = source.dateKind === "birth" ? validDate(source.birthDate) : null;
  const chapters = new Map<string, TimelineChapter>();
  const undated: TimelineEntry[] = [];
  for (const entry of entries) {
    if (!entry.date) {
      undated.push(entry);
      continue;
    }
    let id: string;
    let title: string;
    let line: string;
    if (birth) {
      const stage = stageFor(birth, entry.date);
      id = stage.id;
      title = stage.title;
      line = stage.line;
    } else {
      const year = entry.date.slice(0, 4);
      id = "year-" + year;
      title = year;
      line = source.name + " in " + year + ".";
    }
    const chapter = chapters.get(id) ?? { id, title, line, entries: [] };
    chapter.entries.push(entry);
    chapters.set(id, chapter);
  }
  const list = [...chapters.values()];
  if (undated.length > 0) {
    list.push({ id: "undated", title: "Other moments", line: "Photographs without a date.", entries: undated });
  }
  return { chapters: list, photoCount: chosen.length, leftOut: source.photos.length - chosen.length };
}

export function yearsLine(source: Pick<TimelineSource, "birthDate" | "passingDate" | "status">) {
  const from = validDate(source.birthDate)?.slice(0, 4);
  if (from) return "Since " + from;
  return null;
}
