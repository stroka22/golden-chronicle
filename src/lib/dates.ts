export function formatIsoDate(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function yearsBetween(startIso: string, end: Date) {
  const [year, month, day] = startIso.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return null;
  let years = end.getUTCFullYear() - year;
  const endMonth = end.getUTCMonth() + 1;
  const endDay = end.getUTCDate();
  if (endMonth < month || (endMonth === month && endDay < day)) years -= 1;
  return years >= 0 ? years : null;
}

export function monthName(month: number, year = new Date().getUTCFullYear()) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function currentMonth() {
  return new Date().getUTCMonth() + 1;
}
