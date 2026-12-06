const reservedSlugs = new Set(["preview", "new", "share", "login", "signup"]);

export function slugify(value: string) {
  const base = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

  return base || "chronicle";
}

export function isValidSlug(value: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length >= 3 && value.length <= 80 && !reservedSlugs.has(value);
}

export function randomSlugSuffix() {
  return Math.random().toString(36).slice(2, 6);
}
