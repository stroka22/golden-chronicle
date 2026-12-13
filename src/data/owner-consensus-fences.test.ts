import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fenceGuide, fenceGuidePath } from "./owner-consensus-fences";
import { ownerConsensusGuides } from "./owner-consensus-guides";
import { amazonPicksItemList, amazonProductUrl } from "../lib/amazon";

describe("Golden Owner Consensus fence guide", () => {
  it("covers GPS, base-station, no-subscription GPS, and tracker picks with unique ASINs", () => {
    assert.deepEqual(
      fenceGuide.picks.map((pick) => pick.id),
      ["gps", "base-station", "gps-no-subscription", "tracker"],
    );
    assert.equal(new Set(fenceGuide.picks.map((pick) => pick.asin)).size, fenceGuide.picks.length);
    assert.equal(fenceGuidePath, "/gear/best-wireless-and-gps-dog-fences");
    assert.equal(fenceGuide.path, fenceGuidePath);
  });

  it("links only to tagged amazon.com/dp pages", () => {
    for (const pick of fenceGuide.picks) {
      const url = new URL(amazonProductUrl(pick.asin));
      assert.equal(url.hostname, "www.amazon.com");
      assert.equal(url.pathname, "/dp/" + pick.asin);
      assert.equal(url.searchParams.get("tag"), "goldenchronic-20");
      assert.match(pick.asin, /^B0[A-Z0-9]{8}$/);
    }
  });

  it("has no prices, stars, ratings, or lab-test claims in the copy", () => {
    const copy = JSON.stringify([fenceGuide.picks, fenceGuide.themes, fenceGuide.faqs, fenceGuide.intro]);
    assert.doesNotMatch(copy, /\$\d|\bstars?\b|\bratings?\b|\bwe tested\b|\d\.\d out of/i);
    assert.doesNotMatch(copy, /lab[- ]tested/i);
  });

  it("states the method honestly and keeps four FAQs, evidence lines, and a recall link", () => {
    assert.equal(fenceGuide.faqs.length, 4);
    assert.match(fenceGuide.methodParagraphs.join(" "), /not in-house lab testing/);
    assert.ok(fenceGuide.sources.length >= 8);
    for (const source of fenceGuide.sources) assert.match(source.href, /^https:\/\//);
    for (const pick of fenceGuide.picks) {
      assert.ok(pick.evidence.length > 20 && pick.verdict.length > 60 && pick.coatFit.length > 60, pick.id);
      assert.ok(pick.loves.length >= 3 && pick.complaints.length >= 3, pick.id);
    }
    const links = [...fenceGuide.extraLinks, ...(fenceGuide.preBuy?.links ?? [])].map((link) => link.href);
    assert.ok(links.includes("/training?drill=recall"));
  });

  it("emits Thing nodes with no offers, ratings, or Product types", () => {
    const json = JSON.stringify(
      amazonPicksItemList(
        fenceGuide.picks.map((pick) => ({ asin: pick.asin, name: pick.listingTitle, sizeForGolden: pick.specNote, reason: pick.verdict })),
        "Fences",
      ),
    );
    assert.match(json, /"@type":"Thing"/);
    assert.doesNotMatch(json, /"@type":"(Product|Offer|AggregateRating|Review)"|"offers"|"aggregateRating"/);
  });

  it("is listed in the consensus index for the hub, sitemap, and llms text", () => {
    assert.ok(ownerConsensusGuides.some((guide) => guide.path === fenceGuidePath));
    assert.equal(new Set(ownerConsensusGuides.map((guide) => guide.path)).size, ownerConsensusGuides.length);
  });
});
