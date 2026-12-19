import type { ChronicleStatus, DateKind, MediaKind } from "@/lib/config";
import type { ChronicleProfile } from "@/lib/chronicle-extras";
import type { ChroniclePhoto } from "@/lib/keepsake/types";

export type ViewMedia = {
  id: string;
  url: string;
  kind: MediaKind;
  caption: string | null;
  durationSeconds: number | null;
  eventId: string | null;
  /** Signed URL of the film's preview picture (poster), or null when there is none yet. */
  posterUrl?: string | null;
};

export type ChronicleViewModel = {
  name: string;
  status: ChronicleStatus;
  dateKind: DateKind;
  birthDate: string | null;
  passingDate: string | null;
  location: string | null;
  dedication: string | null;
  portraitUrl: string | null;
  sections: { id: string; title: string; body: string }[];
  events: {
    id: string;
    title: string;
    body: string | null;
    eventDate: string;
    media: ViewMedia[];
  }[];
  gallery: ViewMedia[];
  photos: ChroniclePhoto[];
  /** Personality profile (public story). Never holds health, care plan, vet, or weight data. */
  profile?: ChronicleProfile | null;
  specimen?: boolean;
};

export type BrowseCard = {
  slug: string;
  name: string;
  status: ChronicleStatus;
  birthDate: string | null;
  passingDate: string | null;
  dateKind: DateKind;
  location: string | null;
  portraitUrl: string | null;
};
