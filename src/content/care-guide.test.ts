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
