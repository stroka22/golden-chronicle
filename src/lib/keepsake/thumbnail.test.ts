import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { chunk, isThumbnailPath, thumbnailPath, thumbnailSize, withThumbnails } from "./thumbnail";

const owner = "11111111-1111-4111-8111-111111111111";
const chronicle = "22222222-2222-4222-8222-222222222222";
const photo = "33333333-3333-4333-8333-333333333333";
const token = "a".repeat(64);

describe("thumbnailPath", () => {
  it("sits next to the photograph in the same folder", () => {
    assert.equal(thumbnailPath(`${owner}/${chronicle}/${photo}.jpg`), `${owner}/${chronicle}/${photo}_t.jpg`);
  });
  it("keeps the share-token folder for link-only Chronicles", () => {
    assert.equal(thumbnailPath(`${owner}/${chronicle}/${token}/${photo}.webp`), `${owner}/${chronicle}/${token}/${photo}_t.jpg`);
  });
  it("returns null for anything that is not a library photograph path", () => {
    assert.equal(thumbnailPath(`${owner}/${chronicle}/${photo}.png`), null);
    assert.equal(thumbnailPath("not-a-path.jpg"), null);
    assert.equal(thumbnailPath(`${owner}/${chronicle}/${photo}_t.jpg`), null);
  });
  it("is recognized as a thumbnail and never collides with a photograph name", () => {
    assert.equal(isThumbnailPath(`${owner}/${chronicle}/${photo}_t.jpg`), true);
    assert.equal(isThumbnailPath(`${owner}/${chronicle}/${photo}.jpg`), false);
  });
});

describe("withThumbnails", () => {
  it("lists each photograph and its thumbnail", () => {
    const path = `${owner}/${chronicle}/${photo}.jpg`;
    assert.deepEqual(withThumbnails([path]), [path, `${owner}/${chronicle}/${photo}_t.jpg`]);
    assert.deepEqual(withThumbnails(["x/y.png"]), ["x/y.png"]);
  });
});

describe("chunk and thumbnailSize", () => {
  it("splits into bounded groups", () => {
    assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
    assert.deepEqual(chunk([], 3), []);
  });
  it("shrinks the long edge and never enlarges", () => {
    assert.deepEqual(thumbnailSize(2400, 1600, 640), { width: 640, height: 427 });
    assert.deepEqual(thumbnailSize(1200, 3000, 640), { width: 256, height: 640 });
    assert.deepEqual(thumbnailSize(300, 200, 640), { width: 300, height: 200 });
  });
});
