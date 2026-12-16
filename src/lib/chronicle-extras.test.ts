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
  parseGroomingForm,
  groomingFormHasDetails,
  hasGrooming,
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

test("personality form no longer writes the grooming notes", () => {
  const parsed = parseProfileForm(form({ nicknames: "Goose", grooming_notes: "Old text" }));
  assert.ok(parsed.ok);
  assert.equal("grooming_notes" in parsed.value, false);
  assert.equal(parsed.value.nicknames, "Goose");
});

test("grooming form saves groomer, location and what was done", () => {
  const parsed = parseGroomingForm(
    form({ grooming_groomer: "  Tess   at Paws  ", grooming_location: " Main Street ", grooming_notes: " Bath and brush-out \r\n Nails trimmed " }),
    true,
  );
  assert.ok(parsed.ok);
  assert.deepEqual(parsed.value, {
    grooming_notes: "Bath and brush-out\nNails trimmed",
    grooming_groomer: "Tess at Paws",
    grooming_location: "Main Street",
  });
  const cleared = parseGroomingForm(form({ grooming_groomer: "", grooming_location: "", grooming_notes: "" }), true);
  assert.ok(cleared.ok);
  assert.deepEqual(cleared.value, { grooming_notes: null, grooming_groomer: null, grooming_location: null });
});

test("grooming form before the migration saves the notes only", () => {
  const parsed = parseGroomingForm(form({ grooming_notes: "Brushed Sundays" }), false);
  assert.ok(parsed.ok);
  assert.deepEqual(parsed.value, { grooming_notes: "Brushed Sundays" });
  assert.equal(groomingFormHasDetails(form({ grooming_notes: "x" })), false);
  assert.equal(groomingFormHasDetails(form({ grooming_groomer: "" })), true);
});

test("grooming form rejects overlong groomer", () => {
  const parsed = parseGroomingForm(form({ grooming_groomer: "x".repeat(161) }), true);
  assert.equal(parsed.ok, false);
});

test("profile rows read grooming details only when the columns are present", () => {
  const before = profileFromRow({ grooming_notes: "Brushed Sundays" });
  assert.equal(before?.groomingNotes, "Brushed Sundays");
  assert.equal(before?.groomingGroomer, undefined);
  const after = profileFromRow({ grooming_notes: null, grooming_groomer: "Tess", grooming_location: null });
  assert.equal(after?.groomingGroomer, "Tess");
  assert.equal(after?.groomingLocation, null);
  assert.equal(hasGrooming(after), true);
  assert.equal(profileFromRow({ grooming_groomer: null, grooming_location: null }), null);
});
