import type { PhotoMilestone } from "@/lib/keepsake/milestones";

export const keepsakeLayouts = ["full_bleed", "two_up", "photo_caption"] as const;
export type KeepsakeLayout = (typeof keepsakeLayouts)[number];

export const trimSizes = ["square_8", "letter"] as const;
export type TrimSize = (typeof trimSizes)[number];

export type KeepsakePageDraft = {
  layout: KeepsakeLayout;
  photoIds: string[];
};

export type ChroniclePhoto = {
  id: string;
  /** The full photograph (signed). Use it when a photograph is opened large, in the PDF, and for the portrait. */
  url: string;
  /** Small copy for grids and cards (signed), or null when none exists yet. Show `thumbUrl ?? url` in grids. */
  thumbUrl?: string | null;
  /** Owner dashboard only: a thumbnail still to be made, and where it goes. */
  missingThumb?: { from: string; to: string } | null;
  caption: string | null;
  takenOn: string | null;
  milestone: PhotoMilestone | null;
  isCover: boolean;
  position: number;
  width: number | null;
  height: number | null;
};

/**
 * Something in the one library that is not a library photograph: a short film, or a photograph
 * stored by the older Plates uploader (the `media` table). Both show in the same grid.
 */
export type LibraryExtra = {
  id: string;
  kind: "photo" | "film";
  /** Signed URL: the photograph, or the film itself. Empty when there is none (sample desk). */
  url: string;
  caption: string | null;
  eventId: string | null;
  durationSeconds: number | null;
  /** Signed URL of a film's preview picture (poster), or null when there is none yet. */
  posterUrl?: string | null;
  /** Set for a film that has no poster yet, so the owner dashboard can make one. */
  missingPoster?: { from: string; to: string } | null;
  /** An earlier photograph that is the Chronicle's main photo. */
  isMain: boolean;
  /** An earlier photograph that can be moved into the library so it can go in a book. */
  movable: boolean;
};

export type MilestoneOption = { id: string; title: string };

export function isTrimSize(value: string): value is TrimSize {
  return value === "square_8" || value === "letter";
}

export function isKeepsakeLayout(value: string): value is KeepsakeLayout {
  return value === "full_bleed" || value === "two_up" || value === "photo_caption";
}

export const layoutLabels: Record<KeepsakeLayout, string> = {
  full_bleed: "Full page",
  two_up: "Two photographs",
  photo_caption: "Photograph and line",
};

export const trimLabels: Record<TrimSize, string> = {
  square_8: "Square",
  letter: "Portrait",
};
