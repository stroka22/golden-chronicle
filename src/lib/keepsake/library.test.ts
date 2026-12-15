import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { earlierPhotosToShow, filmDuration, photoMoveEligibility, photosInLibrary } from "./library";

describe("photoMoveEligibility", () => {
  it("accepts JPEG and WebP under 8 MB with no milestone", () => {
    assert.deepEqual(photoMoveEligibility({ storagePath: "o/c/a.jpg", byteSize: 1_000_000, eventId: null }), { ok: true, ext: "jpg", contentType: "image/jpeg" });
    assert.deepEqual(photoMoveEligibility({ storagePath: "o/c/a.WEBP", byteSize: 1_000_000, eventId: null }), { ok: true, ext: "webp", contentType: "image/webp" });
  });
  it("keeps PNG, GIF, oversize and milestone photographs where they are", () => {
    assert.equal(photoMoveEligibility({ storagePath: "o/c/a.png", byteSize: 1000, eventId: null }).ok, false);
    assert.equal(photoMoveEligibility({ storagePath: "o/c/a.gif", byteSize: 1000, eventId: null }).ok, false);
    assert.equal(photoMoveEligibility({ storagePath: "o/c/a.jpg", byteSize: 9 * 1024 * 1024, eventId: null }).ok, false);
    assert.equal(photoMoveEligibility({ storagePath: "o/c/a.jpg", byteSize: 1000, eventId: "e1" }).ok, false);
  });
});

describe("one library counts", () => {
  it("does not count a moved photograph twice", () => {
    assert.equal(photosInLibrary(["a", "b"], ["b", "c"]), 3);
    assert.equal(photosInLibrary([], []), 0);
  });
  it("hides earlier photographs that already have a library copy", () => {
    assert.deepEqual(earlierPhotosToShow([{ id: "b" }, { id: "c" }], ["a", "b"]), [{ id: "c" }]);
  });
});

describe("filmDuration", () => {
  it("formats minutes and seconds", () => {
    assert.equal(filmDuration(12.2), "0:12");
    assert.equal(filmDuration(60), "1:00");
    assert.equal(filmDuration(null), "");
  });
});
