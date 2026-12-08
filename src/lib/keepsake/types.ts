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
  url: string;
  caption: string | null;
  takenOn: string | null;
  milestone: PhotoMilestone | null;
  isCover: boolean;
  position: number;
  width: number | null;
  height: number | null;
};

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
  square_8: "8 × 8 in",
  letter: "8.5 × 11 in",
};
