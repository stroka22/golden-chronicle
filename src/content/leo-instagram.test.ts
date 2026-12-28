import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { leoInstagramReels } from "./leo-instagram";
import { leoVideos } from "@/data/leo-videos";

// Instagram grid order as synced on Dec 27, 2026 (pinned reel first).
const gridOrder = [
  "Dgmd8Stqf-D", "DhcmzKhxP1G", "DhaFpUzx9Bn", "DhYI9fNqJh1", "DhXuLgNBr5A",
  "DhU6oP8Rm6Q", "DhSXVlBxRQ8", "DhP2PRKRRGa", "DhNN2ngxcCg", "DhKxZhhRPao", "DhIU91FxtSf", "DhFobCsRiAm", "DhC7ro3BaeO",
  "DhAqEWORvuu", "Dg-gGgGRAQX", "Dg7V2HKRUf3", "Dg5DOBQRItp", "Dg2dFqCRMhr", "DgzkQIzxcL1", "Dgw0pVihmP3", "DguXzXJqLKG",
  "Dgr7k0bq855", "DgpcMW1KxAD", "DgkWJj6KhmI", "DghvL06q47i", "DgfLNkmqiP1", "DgcmpY8xe1n",
  "DgZ7iKax6dT", "DgXZE8Jxl6S", "DgU5oz5xH0J", "DgSDeayBRtv", "DgPja4kx_Al", "DgN6rFsBYjX",
  "DgNE7KDhaIv", "DgKwoQ6RQkb", "DgIhhUvKK_U", "DgIIW1Lqo8v", "DgDXguYKzi_", "DgDXX7JKbAB",
];

test("Instagram list has 39 reels in grid order with existing cover files", () => {
  assert.equal(leoInstagramReels.length, 39);
  assert.deepEqual(leoInstagramReels.map((reel) => reel.code), gridOrder);
  assert.equal(leoInstagramReels.filter((reel) => reel.pinned).length, 1);
  assert.equal(leoInstagramReels[0].pinned, true);
  for (const reel of leoInstagramReels) {
    assert.equal(reel.url, `https://www.instagram.com/reel/${reel.code}/`);
    assert.equal(reel.cover, `/leo/ig/${reel.code}.webp`);
    assert.ok(existsSync(`public${reel.cover}`), `missing cover for ${reel.code}`);
    assert.ok(reel.title.length > 0 && !reel.title.includes("#"), reel.code);
  }
});

test("matched reels point at real Shorts and unmatched reels carry no topic or links", () => {
  const ids = new Set(leoVideos.map((video) => video.id));
  for (const reel of leoInstagramReels) {
    if (reel.matchedVideoId) assert.ok(ids.has(reel.matchedVideoId), reel.code);
    else assert.ok(!reel.topic && !reel.relatedGuide && !reel.relatedGear, reel.code);
  }
});
