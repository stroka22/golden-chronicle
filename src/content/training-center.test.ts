import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { amazonPicks } from "@/data/amazon-picks";
import { getLeoVideo, leoThumbnailPath } from "@/data/leo-videos";
import { trackerPlan, TRACKER_DAYS, trainingDrills } from "./training-center";
import { trainingVideos } from "./training-videos";

test("six core drills with unique ids and a live library guide each", () => {
  assert.equal(trainingDrills.length, 6);
  assert.equal(new Set(trainingDrills.map((d) => d.id)).size, 6);
  for (const drill of trainingDrills) {
    assert.ok(existsSync(`src/content/site-library/${drill.slug}.ts`), drill.slug);
  }
});

test("each drill pairs a real Leo Short with its saved cover", () => {
  for (const drill of trainingDrills) {
    assert.ok(getLeoVideo(drill.leo.id), drill.id);
    assert.ok(existsSync(`public${leoThumbnailPath(drill.leo.id)}`), drill.id);
  }
});

test("each drill has its Leo before clip and poster", () => {
  for (const drill of trainingDrills) {
    assert.ok(existsSync(`public/videos/training/leo-before-${drill.id}.mp4`), drill.id);
    assert.ok(existsSync(`public/videos/training/leo-before-${drill.id}-poster.jpg`), drill.id);
  }
});

test("each drill has a real training video file and poster", () => {
  for (const drill of trainingDrills) {
    const video = trainingVideos[drill.slug]?.top;
    assert.ok(video, drill.slug);
    assert.ok(existsSync(`public/videos/training/${video.id}.mp4`), video.id);
    assert.ok(existsSync(`public/videos/training/posters/${video.id}.jpg`), video.id);
  }
});

test("every Drill Kit item is on the checked Amazon list, 2 to 3 per drill, no repeats within a kit", () => {
  const checked = new Set(amazonPicks.map((p) => p.asin));
  for (const drill of trainingDrills) {
    assert.ok(drill.kit.length >= 2 && drill.kit.length <= 3, drill.id);
    assert.equal(new Set(drill.kit.map((k) => k.asin)).size, drill.kit.length, drill.id);
    for (const item of drill.kit) assert.ok(checked.has(item.asin), `${drill.id} ${item.asin}`);
  }
});

test("the 7-day plan has seven days and only references real steps", () => {
  assert.equal(trackerPlan.length, TRACKER_DAYS);
  for (const day of trackerPlan) assert.ok(day.stepIndex === null || day.stepIndex < 3);
});
