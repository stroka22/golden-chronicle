import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { articleLd } from "@/components/json-ld";
import { getArticle } from "@/content/library";
import { getLibraryArticle, libraryArticles } from "@/content/site-library";
import type { HeroImage } from "@/content/types";
import { buyingGuides } from "@/data/buying-guides";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";

const hero: HeroImage = {
  src: "/images/articles/golden-retriever-dock-diving-lake.webp",
  alt: "Golden Retriever leaping off a wooden dock into a pine-lined lake",
};
const seal = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Golden Chronicle seal" }];

test("pageMetadata uses the hero image for og:image and twitter:image", () => {
  const meta = pageMetadata({ title: "T", description: "D", path: "/library/dock-diving", modifiedTime: "2026-12-01", heroImage: hero });
  const expected = [{ url: hero.src, width: 1200, height: 675, alt: hero.alt }];
  assert.deepEqual(meta.openGraph?.images, expected);
  assert.deepEqual(meta.twitter && "images" in meta.twitter ? meta.twitter.images : undefined, expected);
  assert.equal(new URL(hero.src, siteConfig.url).toString(), `https://www.goldenchronicle.com${hero.src}`);
});

test("pageMetadata falls back to the seal card without a hero image", () => {
  const meta = pageMetadata({ title: "T", description: "D", path: "/library/howling" });
  assert.deepEqual(meta.openGraph?.images, seal);
  assert.deepEqual(meta.twitter && "images" in meta.twitter ? meta.twitter.images : undefined, seal);
});

test("articleLd uses the hero image URL, and the seal card otherwise", () => {
  const base = { title: "T", description: "D", path: "/library/dock-diving", reviewed: "2026-12-01" };
  assert.equal(articleLd({ ...base, image: hero.src }).image, `https://www.goldenchronicle.com${hero.src}`);
  assert.equal(articleLd(base).image, "https://www.goldenchronicle.com/opengraph-image");
});

test("the four sample hero images are wired to their posts and the files exist", () => {
  const wired: [string, HeroImage | undefined, string][] = [
    ["/library/golden-vs-great-pyrenees", getLibraryArticle("golden-vs-great-pyrenees")?.heroImage, "golden-retriever-vs-great-pyrenees-yard.webp"],
    ["/library/dock-diving", getLibraryArticle("dock-diving")?.heroImage, "golden-retriever-dock-diving-lake.webp"],
    ["/library/golden-retriever-afraid-of-nail-cutting", getLibraryArticle("golden-retriever-afraid-of-nail-cutting")?.heroImage, "golden-retriever-calm-paw-nail-care.webp"],
    ["/gear/best-brushes", buyingGuides.find((g) => g.slug === "best-brushes")?.heroImage, "golden-retriever-coat-brushing-grooming.webp"],
  ];
  for (const [page, image, file] of wired) {
    assert.ok(image, `${page} has a hero image`);
    assert.equal(image.src, `/images/articles/${file}`);
    assert.ok(image.alt.length > 20, `${page} alt text`);
    assert.ok(existsSync(path.join(process.cwd(), "public", image.src)), `${image.src} exists`);
  }
  assert.equal(getArticle("puppy-socialization")?.heroImage, undefined);
});

test("every hero image is unique to its post (Brian's rule: no image reused across posts)", () => {
  const all = [
    ...libraryArticles.map((a) => a.heroImage),
    ...buyingGuides.map((g) => g.heroImage),
  ].filter((h): h is HeroImage => Boolean(h));
  assert.equal(new Set(all.map((h) => h.src)).size, all.length);
});
