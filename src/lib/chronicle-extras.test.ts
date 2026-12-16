import assert from "node:assert/strict";
import test from "node:test";
import {
  chronicleImagePath,
  daysUntil,
  hasProfile,
  kgToPounds,
  lines,
  offChoiceFor,
  parseCarePlanForm,
  parseProfileForm,
  parseGroomingVisitForm,
  sortGroomingVisits,
  parseVetVisitForm,
  parseWeightForm,
  poundsToKg,
  privacyFromSwitch,
  profileFromRow,
  splitVisits,
  whenLabel,
} from "./chronicle-extras";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

test("profile form trims, keeps line breaks in long fields, and nulls blanks", () => {
  const parsed = parseProfileForm(form({ nicknames: "  Goose ,  Mr.   Tail ", quirks: " Sneezes when happy \r\n\r\n\r\n Carries a shoe \n", favorite_toy: "  " }));
  assert.ok(parsed.ok);
  assert.equal(parsed.value.nicknames, "Goose , Mr. Tail");
  assert.equal(parsed.value.quirks, "Sneezes when happy\n\nCarries a shoe");
  assert.equal(parsed.value.favorite_toy, null);
  assert.equal(parsed.value.people_and_dogs, null);
});

test("profile form rejects overlong text", () => {
  const parsed = parseProfileForm(form({ best_friend: "x".repeat(161) }));
  assert.equal(parsed.ok, false);
});

test("profileFromRow maps columns and returns null when empty", () => {
  assert.equal(profileFromRow({ nicknames: "", quirks: null }), null);
  const profile = profileFromRow({ favorite_snack: "Carrots", people_and_dogs: "Grandma Jo" });
  assert.equal(profile?.favoriteSnack, "Carrots");
  assert.equal(profile?.peopleAndDogs, "Grandma Jo");
  assert.equal(hasProfile(profile), true);
});

test("care plan parses meals and rejects out of range", () => {
  const ok = parseCarePlanForm(form({ food: "Salmon kibble", meals_per_day: "2", avoid: "Chicken\nGrapes" }));
  assert.ok(ok.ok);
  assert.equal(ok.value.meals_per_day, 2);
  assert.equal(ok.value.avoid, "Chicken\nGrapes");
  assert.equal(parseCarePlanForm(form({ meals_per_day: "0" })).ok, false);
  assert.equal(parseCarePlanForm(form({ meals_per_day: "two" })).ok, false);
});

test("vet visit needs a real date and a reason", () => {
  assert.equal(parseVetVisitForm(form({ visit_date: "2026-02-30", reason: "Checkup" })).ok, false);
  assert.equal(parseVetVisitForm(form({ visit_date: "2026-12-20", reason: " " })).ok, false);
  const ok = parseVetVisitForm(form({ visit_date: "2026-12-20", reason: "Annual checkup", clinic: "Oak Street Animal Hospital" }));
  assert.ok(ok.ok);
  assert.equal(ok.value.clinic, "Oak Street Animal Hospital");
});

test("weights convert pounds to kilograms and back", () => {
  assert.equal(poundsToKg(70), 31.75);
  assert.equal(kgToPounds(31.75), 70);
  const parsed = parseWeightForm(form({ weigh_date: "2026-12-01", weight: "68.5", unit: "lb" }));
  assert.ok(parsed.ok);
  assert.equal(parsed.value.weight_kg, 31.07);
  assert.equal(parseWeightForm(form({ weigh_date: "2026-12-01", weight: "400", unit: "kg" })).ok, false);
  assert.equal(parseWeightForm(form({ weigh_date: "2026-12-01", weight: "-3" })).ok, false);
});

test("visits split into upcoming (soonest first) and past (latest first)", () => {
  const visits = [
    { id: "a", visitDate: "2026-11-01", reason: "Shots", clinic: null, notes: null },
    { id: "b", visitDate: "2027-01-10", reason: "Dental", clinic: null, notes: null },
    { id: "c", visitDate: "2026-12-15", reason: "Checkup", clinic: null, notes: null },
    { id: "d", visitDate: "2026-06-01", reason: "Ear", clinic: null, notes: null },
  ];
  const { upcoming, past } = splitVisits(visits, "2026-12-15");
  assert.deepEqual(upcoming.map((v) => v.id), ["c", "b"]);
  assert.deepEqual(past.map((v) => v.id), ["a", "d"]);
  assert.equal(daysUntil("2027-01-10", "2026-12-15"), 26);
  assert.equal(whenLabel(0), "Today");
  assert.equal(whenLabel(1), "Tomorrow");
  assert.equal(whenLabel(26), "In 4 weeks");
});

test("lines strips bullets and blanks", () => {
  assert.deepEqual(lines("- one\n\n• two\n * three"), ["one", "two", "three"]);
  assert.deepEqual(lines(null), []);
});

test("privacy switch keeps a secret link when turned off", () => {
  assert.equal(privacyFromSwitch(true, "link"), "public");
  assert.equal(privacyFromSwitch(false, offChoiceFor("link")), "link");
  assert.equal(privacyFromSwitch(false, offChoiceFor("private")), "private");
  assert.equal(offChoiceFor("public"), "private");
});

test("preview image path carries only a well-formed token", () => {
  const token = "a".repeat(64);
  assert.equal(chronicleImagePath("leo"), "/registry/leo/og");
  assert.equal(chronicleImagePath("leo", token), "/registry/leo/og?token=" + token);
  assert.equal(chronicleImagePath("leo", "abc<script>"), "/registry/leo/og");
});

test("grooming visit form needs a date and what was done, and cleans the rest", () => {
  const parsed = parseGroomingVisitForm(
    form({ visit_date: "2026-11-20", groomer: "  Tess   at Paws ", location: " Main Street ", services: " Bath \r\n Nails trimmed ", notes: "  " }),
  );
  assert.ok(parsed.ok);
  assert.deepEqual(parsed.value, {
    visit_date: "2026-11-20",
    groomer: "Tess at Paws",
    location: "Main Street",
    services: "Bath\nNails trimmed",
    notes: null,
  });
  assert.equal(parseGroomingVisitForm(form({ visit_date: "2026-02-30", services: "Bath" })).ok, false);
  assert.equal(parseGroomingVisitForm(form({ visit_date: "2026-11-20", services: "   " })).ok, false);
  assert.equal(parseGroomingVisitForm(form({ visit_date: "2026-11-20", services: "Bath", groomer: "x".repeat(161) })).ok, false);
});

test("grooming visits list newest first", () => {
  const visit = (id: string, visitDate: string) => ({ id, visitDate, groomer: null, location: null, services: "Bath", notes: null });
  const sorted = sortGroomingVisits([visit("a", "2026-01-05"), visit("b", "2026-12-28"), visit("c", "2026-06-01")]);
  assert.deepEqual(sorted.map((v) => v.id), ["b", "c", "a"]);
});
