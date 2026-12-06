import type { GoldenName, NameCategory, NameGender } from "@/data/golden-names";

export type NameFilters = {
  search: string;
  category: NameCategory | "all";
  gender: NameGender | "all";
  letter: string;
  syllables: string;
  length: "all" | "short" | "medium" | "long";
  favoritesOnly: boolean;
};

export const initialNameFilters: NameFilters = {
  search: "", category: "all", gender: "all", letter: "", syllables: "",
  length: "all", favoritesOnly: false,
};

export function filterNames(names: readonly GoldenName[], filters: NameFilters, favorites: readonly string[] = []): GoldenName[] {
  const search = filters.search.trim().toLocaleLowerCase("en-US");
  return names.filter((item) => {
    const length = item.name.length;
    return (!search || item.name.toLocaleLowerCase("en-US").includes(search)) &&
      (filters.category === "all" || item.category === filters.category) &&
      (filters.gender === "all" || item.gender === filters.gender) &&
      (!filters.letter || item.name.toUpperCase().startsWith(filters.letter.toUpperCase())) &&
      (!filters.syllables || (filters.syllables === "4+" ? item.syllables >= 4 : item.syllables === Number(filters.syllables))) &&
      (filters.length === "all" || (filters.length === "short" && length <= 4) ||
        (filters.length === "medium" && length >= 5 && length <= 7) || (filters.length === "long" && length >= 8)) &&
      (!filters.favoritesOnly || favorites.includes(item.name));
  }).sort((a, b) => a.name.localeCompare(b.name, "en"));
}

export function parseNameFavorites(value: unknown, names: readonly GoldenName[]): string[] | null {
  if (!Array.isArray(value) || value.length > names.length ||
      value.some((name) => typeof name !== "string" || !names.some((item) => item.name === name))) return null;
  return [...new Set(value as string[])];
}

export function pickRandomName(names: readonly GoldenName[], random = Math.random): GoldenName | null {
  if (!names.length) return null;
  const value = random();
  if (!Number.isFinite(value) || value < 0 || value >= 1) throw new RangeError("Random value must be in [0, 1).");
  return names[Math.floor(value * names.length)];
}
