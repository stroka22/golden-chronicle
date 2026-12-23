import assert from "node:assert/strict";
import { test } from "node:test";
import { chosenPhotos, cleanPicks, samePicks, togglePick } from "./selection";
import { buildTimeline, selectEditionPhotos, type TimelineSource } from "./stages";
import { planEdition } from "./edition-plan";

const photos = Array.from({ length: 80 }, (_, i) => ({
  id: "p" + i,
  takenOn: "20" + String(10 + Math.floor(i / 8)).padStart(2, "0") + "-0" + ((i % 8) + 1) + "-15",
  caption: null,
  milestone: i % 20 === 0 ? "gotcha_day" : null,
  isCover: i === 3,
  position: i,
}));

test("no saved picks keeps the automatic selection", () => {
  const automatic = selectEditionPhotos(photos, 60);
  assert.equal(automatic.length, 60);
  assert.deepEqual(chosenPhotos(photos, automatic, null, 60), automatic);
  assert.deepEqual(chosenPhotos(photos, automatic, [], 60), automatic);
});

test("saved picks replace the automatic selection, in library order, capped", () => {
  const automatic = selectEditionPhotos(photos, 60);
  const saved = ["p70", "p5", "p40", "missing"];
  assert.deepEqual(chosenPhotos(photos, automatic, saved, 60).map((p) => p.id), ["p5", "p40", "p70"]);
  const many = photos.map((p) => p.id);
  assert.equal(chosenPhotos(photos, automatic, many, 60).length, 60);
});

test("saved picks whose photographs were all deleted fall back to automatic", () => {
  const automatic = selectEditionPhotos(photos, 60);
  assert.deepEqual(chosenPhotos(photos, automatic, ["gone-1", "gone-2"], 60), automatic);
});

test("buildTimeline uses the owner's picks", () => {
  const source: TimelineSource = { name: "Barley", dateKind: "birth", birthDate: "2010-01-01", passingDate: null, status: "living", photos, events: [] };
  const auto = buildTimeline(source, 60);
  assert.equal(auto.photoCount, 60);
  const picked = buildTimeline({ ...source, editionPhotoIds: ["p1", "p2", "p9"] }, 60);
  assert.equal(picked.photoCount, 3);
  const ids = picked.chapters.flatMap((c) => c.entries).flatMap((e) => (e.kind === "photo" ? [e.photoId] : []));
  assert.deepEqual(ids.sort(), ["p1", "p2", "p9"]);
});

test("toggle adds, removes, and refuses past the cap", () => {
  assert.deepEqual(togglePick(["a"], "b", 2), { selected: ["a", "b"], refused: false });
  assert.deepEqual(togglePick(["a", "b"], "a", 2), { selected: ["b"], refused: false });
  assert.deepEqual(togglePick(["a", "b"], "c", 2), { selected: ["a", "b"], refused: true });
});

test("cleanPicks keeps library ids only, without duplicates, in library order", () => {
  assert.deepEqual(cleanPicks(["c", "a", "a", "zz", 4], ["a", "b", "c"], 60), ["a", "c"]);
  assert.deepEqual(cleanPicks("nope", ["a"], 60), []);
  assert.deepEqual(cleanPicks(["a", "b", "c"], ["a", "b", "c"], 2), ["a", "b"]);
  assert.equal(samePicks(["a", "b"], ["b", "a"]), true);
  assert.equal(samePicks(["a"], ["a", "b"]), false);
});

test("films are listed on their own PDF pages with the watch link", () => {
  const timeline = buildTimeline({ name: "Barley", dateKind: "birth", birthDate: "2010-01-01", passingDate: null, status: "living", photos: photos.slice(0, 3), events: [] }, 60);
  const pages = planEdition({
    chapters: timeline.chapters,
    dedication: null,
    format: "print",
    films: [{ id: "f1", title: "First swim", date: "2011-07-04", durationSeconds: 32 }],
    watchUrl: "https://www.goldenchronicle.com/edition/abc",
  });
  const films = pages.filter((page) => page.kind === "films");
  assert.equal(films.length, 1);
  assert.equal(pages[pages.length - 2]?.kind, "films");
  assert.equal(pages[pages.length - 1]?.kind, "closing");
});
