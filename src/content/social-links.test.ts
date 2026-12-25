import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SiteJsonLd } from "../components/json-ld";
import { careGuideSocial } from "./care-guide";
import { officialSocialLinks, officialSocialUrls } from "./social-links";

test("official social links are HTTPS profile URLs with no duplicates", () => {
  assert.equal(officialSocialLinks.length, 4);
  for (const link of officialSocialLinks) {
    assert.match(link.url, /^https:\/\//, `${link.id} must use HTTPS`);
    assert.ok(link.label.length > 0 && link.handle.length > 0);
  }
  const urls = officialSocialLinks.map((link) => link.url);
  assert.equal(new Set(urls).size, urls.length, "duplicate social URLs");
  const ids = officialSocialLinks.map((link) => link.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate social platforms");
});

test("facebook.com/GoldenChronicle (someone else's page) is never linked", () => {
  for (const url of officialSocialUrls) {
    assert.doesNotMatch(url, /facebook\.com\/goldenchronicle\/?$/i);
  }
});

test("SiteJsonLd Organization includes sameAs with the official social URLs", () => {
  const html = renderToStaticMarkup(createElement(SiteJsonLd));
  const json = html.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "").replace(/\\u003c/g, "<");
  const data = JSON.parse(json) as { "@graph": { "@type": string; sameAs?: string[] }[] };
  const org = data["@graph"].find((node) => node["@type"] === "Organization");
  assert.ok(org, "Organization node missing");
  assert.ok(Array.isArray(org.sameAs), "sameAs missing");
  assert.deepEqual(org.sameAs, [...officialSocialUrls]);
  for (const url of org.sameAs ?? []) assert.match(url, /^https:\/\//);
  assert.equal(new Set(org.sameAs).size, org.sameAs?.length, "duplicate sameAs URLs");
});

test("the Care Guide page uses the shared official social list", () => {
  assert.equal(careGuideSocial.links, officialSocialLinks);
});

test("the four accounts Brian confirmed on Dec 25, 2026 are linked, and no TikTok for Golden Chronicle", () => {
  assert.deepEqual(
    officialSocialLinks.map((link) => [link.id, link.url]),
    [
      ["instagram", "https://www.instagram.com/goldenchronicleofficial"],
      ["facebook", "https://www.facebook.com/profile.php?id=61597254369858"],
      ["pinterest", "https://www.pinterest.com/goldenchronicleofficial"],
      ["youtube", "https://www.youtube.com/@goldenchronicleofficial"],
    ],
  );
  for (const url of officialSocialUrls) assert.doesNotMatch(url, /tiktok\.com/i);
});

test("Leo Says No accounts stay out of Golden Chronicle's Organization sameAs", () => {
  for (const url of officialSocialUrls) {
    assert.doesNotMatch(url, /leothegoldensaysno|leosaysno|61596545773825/i);
  }
});
