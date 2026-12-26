import assert from "node:assert/strict";
import test from "node:test";
import { knownRoutes } from "@/content/guides";
import { rescues } from "@/content/rescues";
import { allCareLinks, getDay, rescueDays, storyFor } from "./days";
import { getGolden, rescueGoldens } from "./goldens";
import { rescueSpotlights, SPOTLIGHT_RESCUE_IDS } from "./spotlights";
import {
  CHRONICLE_BUTTON,
  CHRONICLE_CTA,
  DISCLAIMER,
  choose,
  continueAfterReaction,
  finishSummary,
  initialChallengeState,
  normalizeGoldenName,
  skipWalk,
  startChallenge,
} from "./state";
import {
  applyWalkPickup,
  emptyWalkResult,
  laneFromX,
  shiftLane,
  skippedWalkResult,
  walkMeterDelta,
  walkSpawnPlan,
} from "./walk";

test("three rescue Goldens have distinct starts, names, and badges", () => {
  assert.equal(rescueGoldens.length, 3);
  assert.deepEqual(
    rescueGoldens.map((golden) => golden.id),
    ["barnaby", "sunny", "clover"],
  );
  const starts = new Set(rescueGoldens.map((golden) => `${golden.start.trust}:${golden.start.comfort}`));
  assert.equal(starts.size, 3);
  assert.equal(getGolden("barnaby").defaultName, "Barnaby");
  assert.equal(getGolden("sunny").defaultName, "Sunny");
  assert.equal(getGolden("clover").defaultName, "Clover");
});

test("custom names are cleaned and empty names fall back", () => {
  assert.equal(normalizeGoldenName("  Maple  ", "Barnaby"), "Maple");
  assert.equal(normalizeGoldenName("!!!", "Sunny"), "Sunny");
  assert.equal(normalizeGoldenName("Sir Biscuit-the-3rd", "Clover"), "Sir Biscuit-the-3rd");
  assert.equal(normalizeGoldenName("A very long golden name indeed", "Clover").length <= 20, true);
});

test("seven days each offer three choices with real internal links", () => {
  assert.equal(rescueDays.length, 7);
  const routes = knownRoutes();
  for (const day of rescueDays) {
    assert.equal(day.choices.length, 3);
    assert.equal(new Set(day.choices.map((choice) => choice.id)).size, 3);
    for (const golden of rescueGoldens) {
      assert.match(storyFor(day.day, golden.id, golden.defaultName), new RegExp(golden.defaultName));
    }
  }
  for (const link of allCareLinks()) {
    assert.ok(routes.has(link.href), `missing route ${link.href}`);
  }
});

test("a full playthrough advances Trust and Comfort and reaches the certificate", () => {
  let state = startChallenge("clover", "Juniper");
  assert.equal(state.phase, "story");
  assert.equal(state.name, "Juniper");
  assert.equal(state.trust, getGolden("clover").start.trust);

  for (let day = 1; day <= 7; day += 1) {
    assert.equal(state.day, day);
    if (day === 4) {
      assert.equal(state.phase, "walk");
      state = skipWalk(state);
    }
    assert.equal(state.phase, "story");
    const before = { trust: state.trust, comfort: state.comfort };
    state = choose(state, getDay(day).choices[0]!.id);
    assert.equal(state.phase, "react");
    assert.ok(state.trust >= before.trust);
    assert.ok(state.comfort >= before.comfort);
    state = continueAfterReaction(state);
  }

  assert.equal(state.phase, "finish");
  const summary = finishSummary(state);
  assert.equal(summary.name, "Juniper");
  assert.equal(summary.badge, "Brave Little Shadow");
  assert.match(summary.shareText, /Juniper/);
  assert.match(summary.shareText, /\/rescue-challenge/);
  assert.equal(DISCLAIMER, "Educational only, not veterinary advice.");
  assert.equal(CHRONICLE_CTA, "A free Chronicle to keep all your Golden's records and memories in one safe place.");
  assert.equal(CHRONICLE_BUTTON, "Create your Chronicle");
});

test("meters stay between 0 and 100", () => {
  let state = startChallenge("sunny", "");
  assert.equal(state.name, "Sunny");
  state = choose(state, "welcome-party");
  assert.ok(state.comfort >= 0 && state.comfort <= 100);
  assert.ok(state.trust >= 0 && state.trust <= 100);
});

test("Day 4 walk scoring rewards collects, penalizes hazards, and does not punish skip", () => {
  assert.equal(shiftLane(0, -1), 0);
  assert.equal(shiftLane(2, 1), 2);
  assert.equal(laneFromX(10, 300), 0);
  assert.equal(laneFromX(290, 300), 2);

  let result = emptyWalkResult();
  result = applyWalkPickup(result, "ball");
  result = applyWalkPickup(result, "treat");
  result = applyWalkPickup(result, "grapes");
  assert.deepEqual(result, { collected: 2, hits: 1, skipped: false });

  const played = walkMeterDelta(result);
  const skipped = walkMeterDelta(skippedWalkResult());
  assert.ok(played.comfort < walkMeterDelta({ collected: 2, hits: 0, skipped: false }).comfort);
  assert.deepEqual(skipped, { trust: 3, comfort: 4 });
  assert.equal(walkSpawnPlan().length >= 10, true);
});

test("rescue spotlights use real directory entries, including Mid Florida", () => {
  const spotlights = rescueSpotlights();
  assert.equal(spotlights[0]?.id, "grrmf");
  assert.equal(spotlights[0]?.name, "Golden Retriever Rescue of Mid Florida, Inc.");
  assert.equal(spotlights[0]?.websiteUrl, "https://www.grrmf.org/");
  for (const id of SPOTLIGHT_RESCUE_IDS) {
    const listed = rescues.find((rescue) => rescue.id === id);
    assert.ok(listed, id);
    const spotlight = spotlights.find((rescue) => rescue.id === id);
    assert.equal(spotlight?.websiteUrl, listed?.websiteUrl);
    assert.equal(spotlight?.name, listed?.name);
  }
});

test("the picker is the starting phase", () => {
  assert.equal(initialChallengeState().phase, "pick");
});
