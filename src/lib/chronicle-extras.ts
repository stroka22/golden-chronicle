import type { ChroniclePrivacy } from "@/lib/config";

/** Personality profile: part of the Chronicle story, shown on public pages and secret links. No health data. */
export type ChronicleProfile = {
  nicknames: string | null;
  favoriteToy: string | null;
  favoriteSpot: string | null;
  favoriteSnack: string | null;
  bestFriend: string | null;
  quirks: string | null;
  dailyRoutine: string | null;
  trainingWins: string | null;
  groomingNotes: string | null;
  peopleAndDogs: string | null;
};

/** Private health and eating plan. Owner dashboard only. */
export type CarePlan = {
  food: string | null;
  amount: string | null;
  mealsPerDay: number | null;
  treats: string | null;
  avoid: string | null;
  notes: string | null;
};

export type VetVisit = { id: string; visitDate: string; reason: string; clinic: string | null; notes: string | null };
export type WeightEntry = { id: string; weighDate: string; weightKg: number; note: string | null };
/** Private grooming visit. Owner dashboard only, like a vet visit. */
export type GroomingVisit = {
  id: string;
  visitDate: string;
  groomer: string | null;
  location: string | null;
  services: string;
  notes: string | null;
};

export const extrasLimits = {
  shortText: 160,
  longText: 2000,
  carePlanShort: 200,
  carePlanList: 1000,
  carePlanNotes: 4000,
  vetNotes: 2000,
  weightNote: 280,
  vetVisitsPerChronicle: 500,
  groomingServices: 2000,
  groomingVisitsPerChronicle: 500,
  weightsPerChronicle: 1000,
} as const;

/** DB column, form field, and view key for each profile field, in display order. */
export const profileFields = [
  { key: "nicknames", column: "nicknames", label: "Nicknames", long: false, placeholder: "Goose, Mr. Tail, the Golden Boy" },
  { key: "favoriteToy", column: "favorite_toy", label: "Favorite toy", long: false, placeholder: "The squeaky duck with one leg left" },
  { key: "favoriteSpot", column: "favorite_spot", label: "Favorite spot", long: false, placeholder: "The top step, where the sun lands" },
  { key: "favoriteSnack", column: "favorite_snack", label: "Favorite snack", long: false, placeholder: "Carrot ends, every time" },
  { key: "bestFriend", column: "best_friend", label: "Best friend", long: false, placeholder: "Maggie, the beagle next door" },
  { key: "quirks", column: "quirks", label: "Quirks", long: true, placeholder: "One per line, in your words" },
  { key: "dailyRoutine", column: "daily_routine", label: "A day in the life", long: true, placeholder: "One per line, e.g. 6:30 Wakes the house" },
  { key: "trainingWins", column: "training_wins", label: "Training wins", long: true, placeholder: "One per line, e.g. Sat at the curb on his own" },
  { key: "groomingNotes", column: "grooming_notes", label: "Grooming", long: true, placeholder: "Brushing days, the bath face, the groomer he loves" },
  { key: "peopleAndDogs", column: "people_and_dogs", label: "People and dogs in their life", long: true, placeholder: "One per line, e.g. Grandma Jo, who keeps cookies in her pocket" },
] as const satisfies readonly { key: keyof ChronicleProfile; column: string; label: string; long: boolean; placeholder: string }[];

export type ProfileColumn = (typeof profileFields)[number]["column"];

export const emptyProfile: ChronicleProfile = {
  nicknames: null,
  favoriteToy: null,
  favoriteSpot: null,
  favoriteSnack: null,
  bestFriend: null,
  quirks: null,
  dailyRoutine: null,
  trainingWins: null,
  groomingNotes: null,
  peopleAndDogs: null,
};

export const emptyCarePlan: CarePlan = { food: null, amount: null, mealsPerDay: null, treats: null, avoid: null, notes: null };

type Result<T> = { ok: true; value: T } | { ok: false; message: string };

function field(formData: FormData, name: string) {
  const raw = formData.get(name);
  return typeof raw === "string" ? raw : "";
}

/** One line of text: trimmed, inner whitespace collapsed. */
function shortText(value: string, max: number, label: string): Result<string | null> {
  const trimmed = value.trim().replace(/\s+/g, " ");
  if (!trimmed) return { ok: true, value: null };
  if (trimmed.length > max) return { ok: false, message: label + " is too long." };
  return { ok: true, value: trimmed };
}

/** Several lines: each line trimmed, blank lines collapsed, line breaks kept. */
function longText(value: string, max: number, label: string): Result<string | null> {
  const cleaned = value
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim().replace(/[ \t]+/g, " "))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (!cleaned) return { ok: true, value: null };
  if (cleaned.length > max) return { ok: false, message: label + " is too long." };
  return { ok: true, value: cleaned };
}

export function parseProfileForm(formData: FormData): Result<Record<ProfileColumn, string | null>> {
  const out = {} as Record<ProfileColumn, string | null>;
  for (const spec of profileFields) {
    const parsed = spec.long
      ? longText(field(formData, spec.column), extrasLimits.longText, spec.label)
      : shortText(field(formData, spec.column), extrasLimits.shortText, spec.label);
    if (!parsed.ok) return parsed;
    out[spec.column] = parsed.value;
  }
  return { ok: true, value: out };
}

export function parseCarePlanForm(formData: FormData): Result<{
  food: string | null;
  amount: string | null;
  meals_per_day: number | null;
  treats: string | null;
  avoid: string | null;
  notes: string | null;
}> {
  const food = shortText(field(formData, "food"), extrasLimits.carePlanShort, "Food");
  if (!food.ok) return food;
  const amount = shortText(field(formData, "amount"), extrasLimits.carePlanShort, "Amount");
  if (!amount.ok) return amount;
  const treats = longText(field(formData, "treats"), extrasLimits.carePlanList, "Treats");
  if (!treats.ok) return treats;
  const avoid = longText(field(formData, "avoid"), extrasLimits.carePlanList, "Allergies and foods to avoid");
  if (!avoid.ok) return avoid;
  const notes = longText(field(formData, "notes"), extrasLimits.carePlanNotes, "Notes");
  if (!notes.ok) return notes;
  const mealsRaw = field(formData, "meals_per_day").trim();
  let meals: number | null = null;
  if (mealsRaw) {
    if (!/^\d{1,2}$/.test(mealsRaw) || Number(mealsRaw) < 1 || Number(mealsRaw) > 12) {
      return { ok: false, message: "Meals per day should be a number from 1 to 12." };
    }
    meals = Number(mealsRaw);
  }
  return {
    ok: true,
    value: { food: food.value, amount: amount.value, meals_per_day: meals, treats: treats.value, avoid: avoid.value, notes: notes.value },
  };
}

export function isIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function parseVetVisitForm(formData: FormData): Result<{ visit_date: string; reason: string; clinic: string | null; notes: string | null }> {
  const date = field(formData, "visit_date").trim();
  if (!isIsoDate(date)) return { ok: false, message: "A vet visit needs a date." };
  const reason = shortText(field(formData, "reason"), extrasLimits.shortText, "The reason");
  if (!reason.ok) return reason;
  if (!reason.value) return { ok: false, message: "Add a reason for the visit." };
  const clinic = shortText(field(formData, "clinic"), extrasLimits.shortText, "The clinic or vet name");
  if (!clinic.ok) return clinic;
  const notes = longText(field(formData, "notes"), extrasLimits.vetNotes, "The notes");
  if (!notes.ok) return notes;
  return { ok: true, value: { visit_date: date, reason: reason.value, clinic: clinic.value, notes: notes.value } };
}

export function parseGroomingVisitForm(formData: FormData): Result<{
  visit_date: string;
  groomer: string | null;
  location: string | null;
  services: string;
  notes: string | null;
}> {
  const date = field(formData, "visit_date").trim();
  if (!isIsoDate(date)) return { ok: false, message: "A grooming visit needs a date." };
  const groomer = shortText(field(formData, "groomer"), extrasLimits.shortText, "The groomer");
  if (!groomer.ok) return groomer;
  const location = shortText(field(formData, "location"), extrasLimits.shortText, "The location");
  if (!location.ok) return location;
  const services = longText(field(formData, "services"), extrasLimits.groomingServices, "What was done");
  if (!services.ok) return services;
  if (!services.value) return { ok: false, message: "Add what was done at the grooming visit." };
  const notes = longText(field(formData, "notes"), extrasLimits.vetNotes, "The notes");
  if (!notes.ok) return notes;
  return {
    ok: true,
    value: { visit_date: date, groomer: groomer.value, location: location.value, services: services.value, notes: notes.value },
  };
}

/** Grooming visits newest first. */
export function sortGroomingVisits(visits: GroomingVisit[]) {
  return [...visits].sort((a, b) => b.visitDate.localeCompare(a.visitDate) || b.id.localeCompare(a.id));
}

const kgPerLb = 0.45359237;

export function poundsToKg(lb: number) {
  return Math.round(lb * kgPerLb * 100) / 100;
}

export function kgToPounds(kg: number) {
  return Math.round((kg / kgPerLb) * 10) / 10;
}

export function parseWeightForm(formData: FormData): Result<{ weigh_date: string; weight_kg: number; note: string | null }> {
  const date = field(formData, "weigh_date").trim();
  if (!isIsoDate(date)) return { ok: false, message: "A weight needs a date." };
  const unit = field(formData, "unit") === "kg" ? "kg" : "lb";
  const raw = field(formData, "weight").trim();
  if (!/^\d{1,3}(\.\d{1,2})?$/.test(raw)) return { ok: false, message: "Enter the weight as a number." };
  const amount = Number(raw);
  const kg = unit === "kg" ? Math.round(amount * 100) / 100 : poundsToKg(amount);
  if (!(kg > 0) || kg > 120) return { ok: false, message: "That weight looks off. Check the number and the unit." };
  const note = shortText(field(formData, "note"), extrasLimits.weightNote, "The note");
  if (!note.ok) return note;
  return { ok: true, value: { weigh_date: date, weight_kg: kg, note: note.value } };
}

/** Today's date in the owner's zone is not known on the server, so compare by calendar date in UTC minus a day of grace. */
export function splitVisits(visits: VetVisit[], todayIso: string) {
  const sorted = [...visits].sort((a, b) => a.visitDate.localeCompare(b.visitDate));
  const upcoming = sorted.filter((visit) => visit.visitDate >= todayIso);
  const past = sorted.filter((visit) => visit.visitDate < todayIso).reverse();
  return { upcoming, past };
}

export function daysUntil(dateIso: string, todayIso: string) {
  const toUtc = (iso: string) => {
    const [y, m, d] = iso.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((toUtc(dateIso) - toUtc(todayIso)) / 86_400_000);
}

export function whenLabel(days: number) {
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days < 14) return "In " + days + " days";
  if (days < 60) return "In " + Math.round(days / 7) + " weeks";
  return "In " + Math.round(days / 30) + " months";
}

/** Lines the owner typed one per line, for lists on the page. */
export function lines(value: string | null | undefined) {
  return (value ?? "")
    .split("\n")
    .map((line) => line.trim().replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);
}

export function hasProfile(profile: ChronicleProfile | null | undefined) {
  if (!profile) return false;
  return Object.values(profile).some((value) => typeof value === "string" && value.trim().length > 0);
}

export function profileFromRow(row: Partial<Record<ProfileColumn, unknown>> | null | undefined): ChronicleProfile | null {
  if (!row || typeof row !== "object") return null;
  const out: ChronicleProfile = { ...emptyProfile };
  for (const spec of profileFields) {
    const value = row[spec.column];
    out[spec.key] = typeof value === "string" && value.trim() ? value : null;
  }
  return hasProfile(out) ? out : null;
}

/**
 * The privacy switch. On means public. Off keeps the owner's last non-public choice, so a
 * Chronicle shared by secret link stays a secret link when the switch goes off.
 */
export function privacyFromSwitch(publicOn: boolean, offChoice: Exclude<ChroniclePrivacy, "public">): ChroniclePrivacy {
  return publicOn ? "public" : offChoice;
}

export function offChoiceFor(privacy: ChroniclePrivacy): Exclude<ChroniclePrivacy, "public"> {
  return privacy === "link" ? "link" : "private";
}

const shareTokenPattern = /^[0-9a-f]{64}$/;

/**
 * The preview image URL for a Chronicle. Secret links carry their token, which the shared
 * URL already contains; anything that is not a well-formed token is dropped.
 */
export function chronicleImagePath(slug: string, token?: string | null, version?: string | null) {
  const base = "/registry/" + encodeURIComponent(slug) + "/og";
  const query = new URLSearchParams();
  if (token && shareTokenPattern.test(token)) query.set("token", token);
  if (version) query.set("v", version);
  const search = query.toString();
  return search ? base + "?" + search : base;
}

export function isShareToken(value: string | null | undefined): value is string {
  return typeof value === "string" && shareTokenPattern.test(value);
}
