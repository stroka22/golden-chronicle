#!/usr/bin/env node
// Submit URLs to IndexNow (Bing, Yandex, and other participating search engines).
//
//   node scripts/ping-indexnow.mjs            # submit the key money pages
//   node scripts/ping-indexnow.mjs --all      # submit every URL in the live sitemap.xml
//   node scripts/ping-indexnow.mjs <url> ...  # submit specific URLs
//
// Run it after a deploy is live. The key is the 32-character hex name of the
// .txt file in /public. That file is public by design and is not a secret.
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "www.goldenchronicle.com";
const ORIGIN = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

const keyFile = readdirSync(publicDir).find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error("No IndexNow key file (32 hex characters + .txt) found in /public.");
const key = keyFile.replace(/\.txt$/, "");
if (readFileSync(join(publicDir, keyFile), "utf8").trim() !== key) {
  throw new Error(`${keyFile} must contain exactly its own file name without .txt.`);
}

const keyPages = [
  "/",
  "/gear",
  "/gear/amazon-picks",
  "/gear/christmas-gifts",
  "/gear/best-brushes",
  "/gear/best-crates",
  "/gear/best-dog-beds",
  "/gear/best-vacuums",
  "/gear/best-harnesses",
  "/library",
  "/library/choosing-a-brush",
  "/library/crate-size",
  "/library/car-harnesses",
  "/library/bones-and-chews",
  "/library/large-breed-puppy-food",
  "/library/fall-shedding",
  "/library/spring-shedding",
  "/library/puppy-proofing",
  "/library/supplements",
  "/library/nail-trims",
  "/library/meal-size-and-bowls",
  "/library/feeding-by-life-stage",
  "/library/dental-chews-and-brushing",
  "/library/holiday-foods",
  "/library/adopting-a-golden-retriever",
  "/affiliate-disclosure",
  "/editorial-standards",
  "/llms.txt",
].map((path) => `${ORIGIN}${path}`);

async function sitemapUrls() {
  const response = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap.xml returned ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
}

const args = process.argv.slice(2);
let urlList = keyPages;
if (args.includes("--all")) urlList = await sitemapUrls();
else if (args.length > 0) urlList = args;

urlList = [...new Set(urlList)].filter((url) => new URL(url).host === HOST).slice(0, 10000);
if (urlList.length === 0) throw new Error(`No URLs on ${HOST} to submit.`);

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `${ORIGIN}/${keyFile}`, urlList }),
});

// 200 = accepted, 202 = accepted and key validation pending. Anything else is a problem.
console.log(`IndexNow: submitted ${urlList.length} URL(s). HTTP ${response.status} ${response.statusText}`);
if (response.status !== 200 && response.status !== 202) {
  console.error(await response.text());
  process.exit(1);
}
