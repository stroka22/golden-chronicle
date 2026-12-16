import assert from "node:assert/strict";
import test from "node:test";
import { scrollEdges, scrollTarget } from "./chip-scroll";

test("no arrows or fades when every chip fits", () => {
  assert.deepEqual(scrollEdges(0, 800, 800), { left: false, right: false, overflow: false });
  assert.deepEqual(scrollEdges(0, 800, 801), { left: false, right: false, overflow: false });
});

test("start, middle and end of an overflowing row", () => {
  assert.deepEqual(scrollEdges(0, 390, 1100), { left: false, right: true, overflow: true });
  assert.deepEqual(scrollEdges(300, 390, 1100), { left: true, right: true, overflow: true });
  assert.deepEqual(scrollEdges(710, 390, 1100), { left: true, right: false, overflow: true });
  // iOS rubber-band overscroll past the end still counts as the end.
  assert.deepEqual(scrollEdges(725, 390, 1100), { left: true, right: false, overflow: true });
});

test("arrow steps move about 80% of the row and stop at the ends", () => {
  assert.equal(scrollTarget(0, 390, 1100, 1), 312);
  assert.equal(scrollTarget(600, 390, 1100, 1), 710);
  assert.equal(scrollTarget(100, 390, 1100, -1), 0);
  assert.equal(scrollTarget(0, 100, 900, 1), 120);
});
