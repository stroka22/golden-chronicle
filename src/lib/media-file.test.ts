import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { registryConfig } from "./config";
import {
  filmProgressLabel,
  filmsThatFit,
  skipReasonFor,
  skippedFilmLines,
  summarizeFilmBatch,
  type FilmSkip,
} from "./film-batch";
import { checkMediaMetadata, contentTypeFor, formatMegabytes } from "./media-file";

const MB = 1024 * 1024;

describe("film size limit", () => {
  it("allows films up to 200 MB and rejects larger ones with their size", () => {
    assert.equal(registryConfig.maxVideoBytes, 200 * MB);
    assert.equal(checkMediaMetadata({ contentType: "video/quicktime", byteSize: 150 * MB, durationSeconds: 45 }).ok, true);
    assert.equal(checkMediaMetadata({ contentType: "video/mp4", byteSize: 200 * MB, durationSeconds: 60 }).ok, true);
    assert.deepEqual(checkMediaMetadata({ contentType: "video/mp4", byteSize: 240 * MB, durationSeconds: 60 }), {
      ok: false,
      message: "240 MB — films must be 200 MB or smaller.",
    });
  });

  it("keeps the 60 second limit and photograph limits", () => {
    assert.deepEqual(checkMediaMetadata({ contentType: "video/mp4", byteSize: 10 * MB, durationSeconds: 61 }), {
      ok: false,
      message: "Films must be 60 seconds or shorter.",
    });
    assert.equal(registryConfig.maxPhotoBytes, 50 * MB);
    assert.equal(checkMediaMetadata({ contentType: "image/jpeg", byteSize: 51 * MB }).ok, false);
  });

  it("formats sizes without rounding an oversized film down to the limit", () => {
    assert.equal(formatMegabytes(62 * MB), "62 MB");
    assert.equal(formatMegabytes(62.34 * MB), "62.3 MB");
    assert.equal(formatMegabytes(200 * MB + 1024, 200 * MB), "200.1 MB");
  });

  it("falls back to the extension when the phone sends no type", () => {
    assert.equal(contentTypeFor({ type: "", name: "IMG_0042.MOV" }), "video/quicktime");
    assert.equal(contentTypeFor({ type: "", name: "clip.m4v" }), "video/mp4");
    assert.equal(contentTypeFor({ type: "video/webm", name: "clip.webm" }), "video/webm");
    assert.equal(contentTypeFor({ type: "", name: "notes" }), "");
  });
});

describe("multi-film batch", () => {
  const skip = (name: string, reason: FilmSkip["reason"], message = "x"): FilmSkip => ({ name, reason, message });

  it("summarizes a mixed batch", () => {
    assert.equal(
      summarizeFilmBatch(3, [skip("big.mov", "too-large")], 4),
      "Added 3 films. Skipped 1 (over 200 MB). Tap a film to add a caption.",
    );
    assert.equal(
      summarizeFilmBatch(1, [skip("a.mov", "too-long"), skip("b.mov", "too-large")], 3),
      "Added 1 film. Skipped 2 (over 200 MB, over 60 seconds). Tap it to add a caption.",
    );
    assert.equal(summarizeFilmBatch(2, [], 2), "Added 2 films. Tap a film to add a caption.");
    assert.equal(
      summarizeFilmBatch(0, [skip("a", "failed"), skip("b", "limit")], 2),
      "Added 0 films. Skipped 2 (upload did not finish, over the 50-film limit).",
    );
  });

  it("keeps the single-film wording", () => {
    assert.equal(summarizeFilmBatch(1, [], 1), "Film added to the library. Tap it to add a caption.");
    assert.equal(
      summarizeFilmBatch(0, [skip("a.mov", "too-large", "240 MB — films must be 200 MB or smaller.")], 1),
      "240 MB — films must be 200 MB or smaller.",
    );
  });

  it("classifies validation messages and lists skipped films by name", () => {
    assert.equal(skipReasonFor("240 MB — films must be 200 MB or smaller."), "too-large");
    assert.equal(skipReasonFor("Films must be 60 seconds or shorter."), "too-long");
    assert.equal(skipReasonFor("That film could not be read. Try an MP4, WebM, or MOV."), "unreadable");
    assert.equal(skipReasonFor("Use a JPEG, PNG, WebP, or GIF photograph, or an MP4, WebM, or MOV film."), "not-film");
    assert.equal(skipReasonFor("Photographs must be 50 MB or smaller.", "photo"), "not-film");
    assert.deepEqual(skippedFilmLines([skip("big.mov", "too-large", "240 MB — films must be 200 MB or smaller.")]), [
      "big.mov: 240 MB — films must be 200 MB or smaller.",
    ]);
  });

  it("tracks progress and remaining slots", () => {
    assert.equal(filmProgressLabel(1, 4), "Adding film 2 of 4…");
    assert.equal(filmProgressLabel(0, 1), "Adding film…");
    assert.equal(filmsThatFit(4, 2), 2);
    assert.equal(filmsThatFit(3, 10), 3);
    assert.equal(filmsThatFit(3, -1), 0);
  });
});
