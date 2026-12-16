import type { ChroniclePhoto } from "@/lib/keepsake/types";
import type { TimelineSource } from "@/lib/digital/stages";
import type { EditionFilm } from "@/lib/digital/films";

/** Everything the digital keepsakes are made from: one Chronicle with signed photograph URLs. */
export type DigitalSource = Omit<TimelineSource, "photos"> & {
  dedication: string | null;
  photos: ChroniclePhoto[];
  /** The Chronicle's short films, for the private web page and the films list in the PDFs. */
  films?: EditionFilm[];
  /** Photographs the owner chose for the Digital Edition, or null for the automatic selection. */
  editionPhotoIds?: string[] | null;
  /** Absolute URL of the private web page, printed in the PDFs so films can be watched. */
  editionUrl?: string | null;
};

type OwnedLike = {
  chronicle: {
    name: string;
    date_kind: "birth" | "adoption";
    birth_date: string | null;
    passing_date: string | null;
    status: "living" | "in_loving_memory";
    dedication: string | null;
  };
  events: { id: string; title: string; body: string | null; event_date: string }[];
  photos: ChroniclePhoto[];
};

export function sourceFromOwned(
  owned: OwnedLike,
  extra: { films?: EditionFilm[]; editionPhotoIds?: string[] | null; editionUrl?: string | null } = {},
): DigitalSource {
  return {
    name: owned.chronicle.name,
    dateKind: owned.chronicle.date_kind,
    birthDate: owned.chronicle.birth_date,
    passingDate: owned.chronicle.passing_date,
    status: owned.chronicle.status,
    dedication: owned.chronicle.dedication,
    events: owned.events.map((event) => ({ id: event.id, title: event.title, body: event.body, eventDate: event.event_date })),
    photos: owned.photos,
    films: extra.films ?? [],
    editionPhotoIds: extra.editionPhotoIds ?? null,
    editionUrl: extra.editionUrl ?? null,
  };
}
