import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  vacuumFaqs,
  vacuumGuidePath,
  vacuumLibraryLinks,
  vacuumPicks,
  vacuumSources,
  vacuumThemes,
} from "./owner-consensus-vacuums";
import { amazonPicksItemList, amazonProductUrl } from "../lib/amazon";

describe("Golden Owner Consensus vacuum guide", () => {
  it("covers upright, cordless, robot, and grooming with unique ASINs", () => {
    assert.deepEqual(
      vacuumPicks.map((pick) => pick.id),
      ["upright", "cordless", "robot", "grooming"],
    );
    assert.equal(new Set(vacuumPicks.map((pick) => pick.asin)).size, vacuumPicks.length);
    assert.equal(vacuumGuidePath, "/gear/best-vacuums-for-golden-retriever-hair");
  });

  it("links only to tagged amazon.com/dp pages", () => {
    for (const pick of vacuumPicks) {
      const url = new URL(amazonProductUrl(pick.asin));
      assert.equal(url.hostname, "www.amazon.com");
      assert.equal(url.pathname, "/dp/" + pick.asin);
      assert.equal(url.searchParams.get("tag"), "goldenchronic-20");
      assert.match(pick.asin, /^B0[A-Z0-9]{8}$/);
    }
  });

  it("has no prices, stars, ratings, or lab-test claims in the copy", () => {
    const copy = JSON.stringify([vacuumPicks, vacuumThemes, vacuumFaqs]);
    assert.doesNotMatch(copy, /\$\d|\bstars?\b|\bratings?\b|lab[- ]tested|we tested|\d\.\d out of/i);
  });

  it("has four to five FAQs, each pick has full sections, and sources are https", () => {
    assert.ok(vacuumFaqs.length >= 4 && vacuumFaqs.length <= 5);
    for (const pick of vacuumPicks) {
      assert.ok(pick.verdict.length > 40 && pick.coatFit.length > 40 && pick.evidence.length > 10, pick.id);
      assert.ok(pick.loves.length >= 3 && pick.complaints.length >= 3, pick.id);
    }
    for (const source of vacuumSources) assert.match(source.href, /^https:\/\//);
    assert.ok(vacuumLibraryLinks.length >= 4);
  });

  it("emits Thing nodes with no offers, ratings, or Product types", () => {
    const json = JSON.stringify(
      amazonPicksItemList(
        vacuumPicks.map((pick) => ({ asin: pick.asin, name: pick.listingTitle, sizeForGolden: pick.specNote, reason: pick.verdict })),
        "Vacuums",
      ),
    );
    assert.match(json, /"@type":"Thing"/);
    assert.doesNotMatch(json, /"@type":"(Product|Offer|AggregateRating|Review)"|"offers"|"aggregateRating"/);
  });
});
