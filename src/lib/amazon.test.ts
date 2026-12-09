import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  AMAZON_ASSOCIATE_DISCLOSURE,
  AMAZON_ASSOCIATE_TAG,
  amazonPicksItemList,
  amazonProductUrl,
  amazonSearchUrl,
  isWellFormedAmazonSearchUrl,
} from "./amazon";

describe("amazon search links", () => {
  it("builds a tagged search URL and encodes the keywords", () => {
    const keywords = "front clip dog harness large breed";
    const href = amazonSearchUrl(keywords);
    const url = new URL(href);
    assert.equal(url.origin + url.pathname, "https://www.amazon.com/s");
    assert.equal(url.searchParams.get("k"), keywords);
    assert.equal(url.searchParams.get("tag"), AMAZON_ASSOCIATE_TAG);
    assert.equal(url.searchParams.get("tag"), "goldenchronic-20");
    assert.equal(isWellFormedAmazonSearchUrl(href, keywords), true);
    assert.equal(href.includes("tag=goldenchronic-20"), true);
    assert.doesNotMatch(href, /\$|stars|B0/);
  });

  it("rejects an empty search, a price, and an ASIN hiding in the keywords", () => {
    assert.throws(() => amazonSearchUrl("   "));
    assert.throws(() => amazonSearchUrl("dog bed $40"));
    assert.throws(() => amazonSearchUrl("dog bed B0ABCDEFGH"));
  });
});

describe("amazon product links", () => {
  it("tags a verified ASIN and refuses a guess", () => {
    const href = amazonProductUrl("B00EXAMPLE");
    const url = new URL(href);
    assert.equal(url.hostname, "www.amazon.com");
    assert.equal(url.pathname, "/dp/B00EXAMPLE");
    assert.equal(url.searchParams.get("tag"), "goldenchronic-20");
    assert.throws(() => amazonProductUrl("not-an-asin"));
    assert.throws(() => amazonProductUrl("B00"));
  });
});

describe("amazon picks structured data", () => {
  it("uses the required disclosure sentence", () => {
    assert.equal(AMAZON_ASSOCIATE_DISCLOSURE, "As an Amazon Associate I earn from qualifying purchases.");
  });

  it("emits Product and ItemList nodes without a price or a rating", () => {
    const data = amazonPicksItemList([
      {
        asin: "B00EXAMPLE",
        name: "Example crate",
        sizeForGolden: "Adult large",
        reason: "A crate a Golden can stand and turn in.",
      },
    ]);
    const json = JSON.stringify(data);
    assert.equal(data["@type"], "ItemList");
    assert.equal(data.numberOfItems, 1);
    assert.equal(data.itemListElement[0].item["@type"], "Product");
    assert.equal(data.itemListElement[0].item.url, amazonProductUrl("B00EXAMPLE"));
    assert.equal(json.includes("offers"), false);
    assert.equal(json.includes("price"), false);
    assert.equal(json.includes("aggregateRating"), false);
    assert.equal(json.includes("review"), false);
    assert.equal(json.includes("star"), false);
  });

  it("emits an empty list when nothing has been checked", () => {
    const data = amazonPicksItemList([]);
    assert.equal(data.numberOfItems, 0);
    assert.deepEqual(data.itemListElement, []);
  });
});
