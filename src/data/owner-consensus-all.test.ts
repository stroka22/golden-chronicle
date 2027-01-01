import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import { libraryArticles } from "../content/site-library";
import { amazonPicksItemList, amazonProductUrl } from "../lib/amazon";
import { buyingGuides } from "./buying-guides";
import { nailGrinderGuide } from "./owner-consensus-nail-grinders";
import { ballLauncherGuide } from "./owner-consensus-ball-launchers";
import { couchCoverGuide } from "./owner-consensus-couch-covers";
import { dogBootGuide } from "./owner-consensus-dog-boots";
import { dogGateGuide } from "./owner-consensus-dog-gates";
import { cameraGuide } from "./owner-consensus-cameras";
import { chewToyGuide } from "./owner-consensus-chew-toys";
import { coolingMatGuide } from "./owner-consensus-cooling-mats";
import { bedGuide } from "./owner-consensus-beds";
import { carGuide } from "./owner-consensus-car";
import { crateGuide } from "./owner-consensus-crates";
import { dryerGuide } from "./owner-consensus-dryers";
import { feederGuide } from "./owner-consensus-feeders";
import { ownerConsensusGuides } from "./owner-consensus-guides";
import { fenceGuide } from "./owner-consensus-fences";
import { lifeJacketGuide } from "./owner-consensus-life-jackets";
import { mobilityGuide } from "./owner-consensus-mobility";
import { pawCleanerGuide } from "./owner-consensus-paw-cleaners";
import { purifierGuide } from "./owner-consensus-purifiers";
import { rampGuide } from "./owner-consensus-ramps";

const fullGuides = [dryerGuide, bedGuide, carGuide, fenceGuide, rampGuide, purifierGuide, feederGuide, crateGuide, lifeJacketGuide, cameraGuide, pawCleanerGuide, mobilityGuide, chewToyGuide, coolingMatGuide, nailGrinderGuide, ballLauncherGuide, couchCoverGuide, dogBootGuide, dogGateGuide];

describe("every Golden Owner Consensus guide", () => {
  it("has a unique path with a thin route file", () => {
    assert.equal(new Set(ownerConsensusGuides.map((g) => g.path)).size, ownerConsensusGuides.length);
    for (const guide of ownerConsensusGuides) {
      assert.match(guide.path, /^\/gear\/[a-z0-9-]+$/);
      assert.ok(existsSync(new URL("../app" + guide.path + "/page.tsx", import.meta.url)), guide.path);
      assert.ok(guide.picks.length >= 4 && guide.pickCount === guide.picks.length, guide.path);
      assert.equal(guide.faqs.length, 4, guide.path);
    }
  });

  it("uses unique, valid, tagged ASINs on every pick", () => {
    for (const guide of ownerConsensusGuides) {
      assert.equal(new Set(guide.picks.map((p) => p.asin)).size, guide.picks.length, guide.path);
      for (const pick of guide.picks) {
        assert.match(pick.asin, /^B0[A-Z0-9]{8}$/);
        const url = new URL(amazonProductUrl(pick.asin));
        assert.equal(url.hostname, "www.amazon.com");
        assert.equal(url.pathname, "/dp/" + pick.asin);
        assert.equal(url.searchParams.get("tag"), "goldenchronic-20");
        assert.ok(pick.evidence.length > 20 && pick.verdict.length > 60 && pick.coatFit.length > 60, pick.id);
        assert.ok(pick.loves.length >= 3 && pick.complaints.length >= 3, pick.id);
      }
    }
  });

  it("has no prices, stars, ratings, or lab-test claims in the copy", () => {
    for (const guide of ownerConsensusGuides) {
      const copy = JSON.stringify([guide.picks, guide.faqs]);
      assert.doesNotMatch(copy, /\$\d|\bstars?\b|\bratings?\b|\bwe tested\b|\d\.\d out of/i, guide.path);
      assert.doesNotMatch(copy, /lab[- ]tested/i, guide.path);
    }
    for (const guide of fullGuides) {
      const copy = JSON.stringify([guide.intro, guide.themes, guide.preBuy ?? {}]);
      assert.doesNotMatch(copy, /\$\d|\bstars?\b|\bratings?\b|\bwe tested\b|\d\.\d out of/i, guide.path);
    }
  });

  it("states the method honestly and links real sources, library articles, and guides", () => {
    for (const guide of fullGuides) {
      assert.match(guide.methodParagraphs.join(" "), /not in-house lab testing/, guide.path);
      assert.ok(guide.sources.length >= 5, guide.path);
      for (const source of guide.sources) assert.match(source.href, /^https:\/\//);
      for (const slug of guide.libraryLinks) assert.ok(libraryArticles.some((a) => a.slug === slug), guide.path + " library " + slug);
      for (const slug of guide.relatedGuides) assert.ok(buyingGuides.some((g) => g.slug === slug), guide.path + " guide " + slug);
    }
  });

  it("emits Thing nodes with no offers, ratings, or Product types", () => {
    for (const guide of ownerConsensusGuides) {
      const json = JSON.stringify(
        amazonPicksItemList(
          guide.picks.map((p) => ({ asin: p.asin, name: p.listingTitle, sizeForGolden: p.specNote, reason: p.verdict })),
          "Guide",
        ),
      );
      assert.match(json, /"@type":"Thing"/);
      assert.doesNotMatch(json, /"@type":"(Product|Offer|AggregateRating|Review)"|"offers"|"aggregateRating"/, guide.path);
    }
  });
});
