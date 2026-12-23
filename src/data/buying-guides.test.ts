import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buyingGuides, guideProducts, guideTopPicks } from "./buying-guides";
import { amazonProductUrl } from "../lib/amazon";

describe("category buying guides", () => {
  it("has the five /gear/best-* guides with unique paths", () => {
    assert.deepEqual(
      buyingGuides.map((guide) => guide.path),
      ["/gear/best-brushes", "/gear/best-crates", "/gear/best-dog-beds", "/gear/best-vacuums", "/gear/best-harnesses"],
    );
  });

  it("uses only checked products, tagged goldenchronic-20, with Top Picks and 3 to 4 FAQs", () => {
    for (const guide of buyingGuides) {
      const products = guideProducts(guide);
      assert.ok(products.length >= 5, guide.slug);
      assert.ok(guideTopPicks(guide).length >= 3, guide.slug);
      assert.ok(guide.faqs.length >= 3 && guide.faqs.length <= 4, guide.slug);
      for (const product of products) {
        assert.equal(new URL(amazonProductUrl(product.asin)).searchParams.get("tag"), "goldenchronic-20");
      }
      const copy = JSON.stringify([guide.intro, guide.lookFor, guide.avoid, guide.sections, guide.faqs]);
      assert.doesNotMatch(copy, /\$\d|\bstars?\b|lab[- ]tested|we tested/i, guide.slug);
    }
  });
});
