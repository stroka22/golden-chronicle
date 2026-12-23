import type { KeepsakeLayout, KeepsakePageDraft } from "@/lib/keepsake/types";

type ArrangedPhoto = {
  id: string;
  caption: string | null;
  milestone: string | null;
};

type OrderedPhoto = ArrangedPhoto & {
  takenOn: string | null;
  position: number;
  isCover: boolean;
};

function editorial(photo: ArrangedPhoto) {
  return Boolean(photo.caption?.trim() || photo.milestone);
}

export function arrangeKeepsakePages(photos: ArrangedPhoto[]): KeepsakePageDraft[] {
  const pages: KeepsakePageDraft[] = [];
  let index = 0;
  while (index < photos.length) {
    const photo = photos[index];
    const next = photos[index + 1];
    if (photo && !editorial(photo) && next && !editorial(next)) {
      pages.push({ layout: "two_up", photoIds: [photo.id, next.id] });
      index += 2;
      continue;
    }
    if (photo && editorial(photo)) {
      pages.push({ layout: "photo_caption", photoIds: [photo.id] });
      index += 1;
      continue;
    }
    if (photo) pages.push({ layout: "full_bleed", photoIds: [photo.id] });
    index += 1;
  }
  return pages;
}

export function applyPageLayout(
  pages: KeepsakePageDraft[],
  pageIndex: number,
  layout: KeepsakeLayout,
): KeepsakePageDraft[] {
  const ids = pages.flatMap((page) => page.photoIds);
  if (pageIndex < 0 || pageIndex >= pages.length || ids.length === 0) return pages;
  const prefs = pages.map((page) => page.layout);
  prefs[pageIndex] = layout;
  const next: KeepsakePageDraft[] = [];
  let cursor = 0;
  let prefIndex = 0;
  while (cursor < ids.length) {
    let choice = prefs[prefIndex] ?? "full_bleed";
    if (choice === "two_up" && cursor + 1 >= ids.length) choice = "full_bleed";
    if (choice === "two_up") {
      const left = ids[cursor];
      const right = ids[cursor + 1];
      if (left && right) next.push({ layout: "two_up", photoIds: [left, right] });
      cursor += 2;
    } else {
      const id = ids[cursor];
      if (id) next.push({ layout: choice, photoIds: [id] });
      cursor += 1;
    }
    prefIndex += 1;
  }
  return next;
}

export function orderForBook<T extends OrderedPhoto>(photos: T[]): T[] {
  const dated = [...photos].sort((a, b) => {
    const aKey = a.takenOn ?? "9999-99-99";
    const bKey = b.takenOn ?? "9999-99-99";
    if (aKey !== bKey) return aKey.localeCompare(bKey);
    if (a.position !== b.position) return a.position - b.position;
    return a.id.localeCompare(b.id);
  });
  const cover = dated.find((photo) => photo.isCover);
  if (!cover) return dated;
  return [cover, ...dated.filter((photo) => photo.id !== cover.id)];
}

export function yearsLabel(birthDate: string | null, passingDate: string | null) {
  const start = birthDate?.slice(0, 4);
  const end = passingDate?.slice(0, 4);
  if (start && end && /^\d{4}$/.test(start) && /^\d{4}$/.test(end)) return `${start} – ${end}`;
  if (start && /^\d{4}$/.test(start)) return `${start} –`;
  return "";
}
