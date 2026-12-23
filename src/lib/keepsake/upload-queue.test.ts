import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createGate, isHeicFile, isPhotoFile, runWithConcurrency, sortDropped, uploadSummary } from "./upload-queue";

describe("photo file detection", () => {
  it("recognizes HEIC by type or by extension when the browser sends no type", () => {
    assert.equal(isHeicFile({ name: "IMG_0001.HEIC", type: "" }), true);
    assert.equal(isHeicFile({ name: "a.jpg", type: "image/heif" }), true);
    assert.equal(isHeicFile({ name: "a.jpg", type: "image/jpeg" }), false);
    assert.equal(isPhotoFile({ name: "IMG_0001.heic", type: "" }), true);
  });

  it("sorts a drop into photos, films and other files", () => {
    const sorted = sortDropped([
      { name: "a.jpg", type: "image/jpeg" },
      { name: "b.HEIC", type: "" },
      { name: "c.mov", type: "video/quicktime" },
      { name: "d.pdf", type: "application/pdf" },
    ]);
    assert.deepEqual(sorted.photos.map((f) => f.name), ["a.jpg", "b.HEIC"]);
    assert.deepEqual(sorted.films.map((f) => f.name), ["c.mov"]);
    assert.deepEqual(sorted.other.map((f) => f.name), ["d.pdf"]);
  });
});

describe("runWithConcurrency", () => {
  it("never runs more than the limit at once and keeps result order", async () => {
    let active = 0;
    let peak = 0;
    const results = await runWithConcurrency([30, 5, 20, 1, 10, 2], 3, async (ms) => {
      active += 1;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setTimeout(resolve, ms));
      active -= 1;
      return ms * 2;
    });
    assert.equal(peak, 3);
    assert.deepEqual(results, [60, 10, 40, 2, 20, 4]);
  });

  it("keeps going when one item fails", async () => {
    const results = await runWithConcurrency([1, 2, 3], 2, async (n) => {
      if (n === 2) throw new Error("boom");
      return n;
    });
    assert.deepEqual(results, [1, undefined, 3]);
  });

  it("handles an empty list", async () => {
    assert.deepEqual(await runWithConcurrency([], 3, async () => 1), []);
  });
});

describe("uploadSummary", () => {
  it("reports successes and failures in plain words", () => {
    assert.equal(uploadSummary(1, 0), "1 photo added. Tap it in the library to add a caption.");
    assert.equal(uploadSummary(3, 2), "3 photos added. Tap one to add a caption. 2 photos didn't upload. Tap each one to try again.");
    assert.equal(uploadSummary(0, 1), "1 photo didn't upload. Tap it to try again.");
  });
});

describe("createGate", () => {
  it("runs one task at a time in arrival order and keeps going after a failure", async () => {
    const gate = createGate(1);
    let active = 0;
    let peak = 0;
    const order: number[] = [];
    const task = (n: number, ms: number, fail = false) =>
      gate(async () => {
        active += 1;
        peak = Math.max(peak, active);
        await new Promise((resolve) => setTimeout(resolve, ms));
        order.push(n);
        active -= 1;
        if (fail) throw new Error("boom");
        return n;
      });
    const results = await Promise.allSettled([task(1, 20), task(2, 5, true), task(3, 1), task(4, 1)]);
    assert.equal(peak, 1);
    assert.deepEqual(order, [1, 2, 3, 4]);
    assert.deepEqual(results.map((r) => r.status), ["fulfilled", "rejected", "fulfilled", "fulfilled"]);
  });

  it("allows up to the limit at once", async () => {
    const gate = createGate(2);
    let active = 0;
    let peak = 0;
    await Promise.all(
      Array.from({ length: 6 }, () =>
        gate(async () => {
          active += 1;
          peak = Math.max(peak, active);
          await new Promise((resolve) => setTimeout(resolve, 5));
          active -= 1;
        }),
      ),
    );
    assert.equal(peak, 2);
  });
});
