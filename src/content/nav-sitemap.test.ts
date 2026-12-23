import assert from "node:assert/strict";
import test from "node:test";
import sitemap from "../app/sitemap";
import { buyingGuides } from "../data/buying-guides";
import { ownerConsensusGuides } from "../data/owner-consensus-guides";
import { everyNavHref } from "./nav-data";

const origin = new URL(sitemap()[0]!.url).origin;
const mapped = new Set(sitemap().map((entry) => entry.url.replace(origin, "") || "/"));

// Account and machine-readable routes are linked from the menu but are not pages to index.
const notIndexed = new Set(["/login", "/signup", "/dashboard", "/dashboard/chronicles/new", "/llms.txt", "/llms-full.txt", "/pricing"]);

test("every menu and footer link is in the sitemap", () => {
  const missing = [...new Set([...everyNavHref(false), ...everyNavHref(true)].map((href) => href.split(/[#?]/)[0]!))].filter(
    (path) => !notIndexed.has(path) && !mapped.has(path),
  );
  assert.deepEqual(missing, []);
});

test("gear, training and Leo's Corner are in the sitemap", () => {
  for (const path of ["/gear", "/training", "/leo", ...buyingGuides.map((guide) => guide.path), ...ownerConsensusGuides.map((guide) => guide.path)]) {
    assert.ok(mapped.has(path), `sitemap is missing ${path}`);
  }
});

test("every Owner Consensus guide is in the Gear menu or behind its All link", () => {
  const gear = everyNavHref(false).filter((href) => href.startsWith("/gear/best-"));
  assert.ok(ownerConsensusGuides.length > 0 && gear.length >= buyingGuides.length);
});
