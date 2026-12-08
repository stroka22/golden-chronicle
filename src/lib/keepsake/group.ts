export function groupPhotosByYear<T extends { takenOn: string | null }>(photos: T[]) {
  const groups = new Map<string, T[]>();
  for (const photo of photos) {
    const key = photo.takenOn?.slice(0, 4) ?? "Undated";
    const list = groups.get(key);
    if (list) list.push(photo);
    else groups.set(key, [photo]);
  }
  const years = [...groups.keys()].filter((key) => key !== "Undated").sort();
  if (groups.has("Undated")) years.push("Undated");
  return years.map((year) => ({ year, photos: groups.get(year) ?? [] }));
}
