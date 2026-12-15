import { milestoneLabel } from "@/lib/keepsake/milestones";

type PickPhoto = {
  id: string;
  takenOn: string | null;
  caption: string | null;
  milestone: string | null;
  isCover: boolean;
  position: number;
};

function byDate<T extends PickPhoto>(a: T, b: T) {
  return (a.takenOn ?? "9999-12-31").localeCompare(b.takenOn ?? "9999-12-31") || a.position - b.position;
}

/**
 * The milestone poster: one hero photograph (the main photo, or the first photograph) and up to
 * \`tiles\` smaller ones. Milestone photographs come first, in date order; the rest of the room is
 * filled with photographs spread across the life.
 */
export function posterPhotos<T extends PickPhoto>(photos: T[], tiles: number) {
  const ordered = [...photos].sort(byDate);
  const hero = ordered.find((photo) => photo.isCover) ?? ordered[0] ?? null;
  const pool = ordered.filter((photo) => photo.id !== hero?.id);
  const milestones = pool.filter((photo) => photo.milestone).slice(0, tiles);
  const rest = pool.filter((photo) => !photo.milestone);
  const room = tiles - milestones.length;
  const fill: T[] = [];
  if (room > 0 && rest.length > 0) {
    const step = rest.length / room;
    for (let index = 0; index < Math.min(room, rest.length); index += 1) {
      const pick = rest[Math.floor(index * step)];
      if (pick && !fill.includes(pick)) fill.push(pick);
    }
  }
  const tileList = [...milestones, ...fill].sort(byDate).map((photo) => ({
    photo,
    label: milestoneLabel(photo.milestone),
  }));
  return { hero, tiles: tileList };
}

export const wallpaperDevices = {
  iphone: { label: "iPhone", width: 1179, height: 2556 },
  android: { label: "Android", width: 1080, height: 2400 },
} as const;

export type WallpaperDevice = keyof typeof wallpaperDevices;

export function isWallpaperDevice(value: string | null | undefined): value is WallpaperDevice {
  return value === "iphone" || value === "android";
}

/** Suggested wallpapers: the main photo and milestones first, then the newest photographs. Portrait shots are preferred. */
export function suggestedWallpapers<T extends PickPhoto & { width: number | null; height: number | null }>(photos: T[], count: number) {
  const portrait = (photo: T) => (photo.width && photo.height ? photo.height >= photo.width : true);
  const ranked = [...photos].sort((a, b) => {
    const score = (photo: T) => (photo.isCover ? 4 : 0) + (photo.milestone ? 2 : 0) + (portrait(photo) ? 1 : 0);
    return score(b) - score(a) || (b.takenOn ?? "").localeCompare(a.takenOn ?? "") || a.position - b.position;
  });
  return ranked.slice(0, count);
}

export function fileSlug(name: string, fallback = "golden") {
  const slug = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || fallback;
}
