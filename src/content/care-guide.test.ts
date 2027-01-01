import assert from "node:assert/strict";
import test from "node:test";
import sitemap from "../app/sitemap";
import { careGuidePath, careGuideTopics } from "./care-guide";
import { knownRoutes } from "./guides";
import { llmsText } from "../lib/llms-text";

test("every Golden Care Guide link points to a published article route", () => {
  const routes = knownRoutes();
  const topics = careGuideTopics();
  assert.ok(topics.length >= 4);
  for (const topic of topics) {
    assert.ok(topic.links.length > 0, `${topic.id} has no links`);
    for (const link of topic.links) {
      assert.match(link.href, /^\/(library|knowledge)\//);
      assert.ok(routes.has(link.href), `Care Guide links to unknown route ${link.href}`);
    }
  }
});

test("the Golden Care Guide page is in the sitemap and llms.txt", () => {
  const origin = new URL(sitemap()[0]!.url).origin;
  assert.ok(sitemap().some((entry) => entry.url === `${origin}${careGuidePath}`));
  assert.ok(llmsText().includes(`${careGuidePath})`));
});

test("every Golden Care Guide topic maps to a published Claire video, with no coming-soon placeholders", async () => {
  const { careGuideAllVideos, careGuideUpcomingTopics, careGuideSeasonalVideos } = await import("../data/care-guide-videos");
  const published = new Set(careGuideAllVideos.map((video) => video.id));
  const links = careGuideTopics().flatMap((topic) => topic.links);
  assert.equal(links.length, 21);
  for (const link of links) {
    assert.ok(
      published.has(link.videoId),
      `${link.href} maps to unpublished video ${link.videoId}`,
    );
  }
  for (const id of Object.keys(careGuideUpcomingTopics)) {
    assert.ok(!published.has(id), `${id} is published; remove it from careGuideUpcomingTopics`);
  }
  assert.equal(careGuideSeasonalVideos.length, 5);
});

test("every published Golden Care Guide video has its MP4 and poster JPG", async () => {
  const { existsSync } = await import("node:fs");
  const { careGuideAllVideos, careGuideVideoSrc, careGuideVideoPoster } = await import("../data/care-guide-videos");
  assert.equal(careGuideAllVideos.length, 26);
  for (const video of careGuideAllVideos) {
    assert.ok(existsSync(`public${careGuideVideoSrc(video)}`), `missing ${careGuideVideoSrc(video)}`);
    assert.ok(existsSync(`public${careGuideVideoPoster(video)}`), `missing ${careGuideVideoPoster(video)}`);
  }
});
