import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { getLeoVideo, leoThumbnailPath, leoThumbnailUrl, leoClipPlacements, leoTopics, leoVideos } from "./leo-videos";

const audit = [
  "acrsbv7UA_8", "hth_C-UhwlU", "0UJ4GTmXAzc", "F43S7Licrhw", "8Q17epiHrxE",
  "sTGjfhXNIVw", "u75S0e3LdKM", "U0vWMnoPGEw", "Vomr49VdOhY", "xWDEDCj_FbY",
  "7hfG1kxiJX4", "se6wtBoULx4", "f_Y1LNq2qX8", "z5lvONLbh7s", "vW5lKvmJxO0",
  "MSQNZGj65Sc", "mdZZr0mGov0", "G-BcEQkwl4s", "pocH_GtvxaA", "SBQ9CahA2p0",
];
const noDate = ["MSQNZGj65Sc", "mdZZr0mGov0", "G-BcEQkwl4s", "pocH_GtvxaA", "SBQ9CahA2p0"];

function routeExists(path: string) {
  const clean = path.split("#")[0];
  if (clean.startsWith("/library/")) return existsSync(`src/content/site-library/${clean.slice(9)}.ts`);
  if (clean.startsWith("/gear/")) return existsSync(`src/app${clean}/page.tsx`);
  return false;
}

test("catalog holds exactly the 20 verified Shorts with unique ids", () => {
  assert.deepEqual([...leoVideos.map((v) => v.id)].sort(), [...audit].sort());
});

test("every Short has a known topic and only verified dates", () => {
  for (const video of leoVideos) {
    assert.ok((leoTopics as readonly string[]).includes(video.topic), video.id);
    assert.equal(video.uploadDate === undefined, noDate.includes(video.id), video.id);
    if (video.uploadDate) assert.ok(!Number.isNaN(Date.parse(video.uploadDate)), video.id);
  }
});

test("related links point at live routes", () => {
  for (const video of leoVideos) {
    for (const link of [video.relatedGuide, video.relatedGear]) {
      if (link) assert.ok(routeExists(link), `${video.id} -> ${link}`);
    }
  }
});

test("clip placements reference real Shorts on live pages", () => {
  assert.equal(Object.keys(leoClipPlacements).length, 10);
  for (const [path, id] of Object.entries(leoClipPlacements)) {
    assert.ok(routeExists(path), path);
    assert.ok(getLeoVideo(id));
  }
});

test("every Short has its vertical cover saved in public/images/leo-thumbs", () => {
  for (const video of leoVideos) {
    const path = leoThumbnailPath(video.id);
    assert.equal(path, `/images/leo-thumbs/${video.id}.jpg`);
    assert.ok(existsSync(`public${path}`), `missing cover for ${video.id}`);
    assert.equal(leoThumbnailUrl(video.id), `https://www.goldenchronicle.com${path}`);
  }
});
