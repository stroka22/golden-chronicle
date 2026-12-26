import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Breadcrumbs, breadcrumbTrail, type Crumb } from "./article-parts";
import { breadcrumbLd } from "./json-ld";
import { GuideBreadcrumbs } from "./guide-breadcrumbs";
import { guides } from "../content/guides";

const SITE = "https://www.goldenchronicle.com";

type ListItem = { "@type"?: string; position?: number; name?: string; item?: unknown };

/** Google's breadcrumb rules: every ListItem needs position, name and an absolute item URL (we include the last one too). */
function breadcrumbProblems(data: { itemListElement?: ListItem[] }): string[] {
  const problems: string[] = [];
  const items = data.itemListElement ?? [];
  if (items.length < 2) problems.push(`only ${items.length} ListItem(s)`);
  items.forEach((entry, index) => {
    if (entry.position !== index + 1) problems.push(`position ${index + 1} is ${entry.position}`);
    if (typeof entry.name !== "string" || !entry.name.trim()) problems.push(`position ${index + 1} has no name`);
    if (typeof entry.item !== "string" || !entry.item.startsWith(`${SITE}/`)) {
      problems.push(`position ${index + 1} (${entry.name}) has no absolute ${SITE} item URL`);
    }
  });
  return problems;
}

function jsonLdBlocks(markup: string): unknown[] {
  return [...markup.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((match) =>
    JSON.parse(match[1]!.replace(/\\u003c/g, "<")),
  );
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.(tsx?|mts)$/.test(name) && !name.endsWith(".test.ts") ? [full] : [];
  });
}

test("breadcrumbLd gives every ListItem, including the last, an absolute item URL", () => {
  const data = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Health & Care", path: "/health" },
    { name: "Arthritis in dogs", path: "/library/arthritis" },
  ]);
  assert.deepEqual(breadcrumbProblems(data), []);
  assert.equal(data.itemListElement.at(-1)?.item, `${SITE}/library/arthritis`);
});

test("breadcrumbLd refuses a crumb without a URL or name instead of omitting item", () => {
  assert.throws(() => breadcrumbLd([{ name: "Home", path: "/" }, { name: "Topic", path: "" }]));
  assert.throws(() => breadcrumbLd([{ name: "Home", path: "/" }, { name: " ", path: "/topic" }]));
});

test("breadcrumbTrail uses currentPath for the last crumb and never returns a crumb without a path", () => {
  assert.deepEqual(
    breadcrumbTrail([{ label: "Home", href: "/" }, { label: "Training" }], "/training"),
    [{ name: "Home", path: "/" }, { name: "Training", path: "/training" }],
  );
  // The pre-Dec 13 Library trail: Library / <topic with no page> / <article>.
  const legacy: Crumb[] = [
    { label: "Library", href: "/library" },
    { label: "Health" },
    { label: "Arthritis in dogs" },
  ];
  const trail = breadcrumbTrail(legacy, "/library/arthritis");
  assert.deepEqual(trail, [
    { name: "Library", path: "/library" },
    { name: "Arthritis in dogs", path: "/library/arthritis" },
  ]);
  assert.deepEqual(breadcrumbProblems(breadcrumbLd(trail)), []);
});

test("rendered Breadcrumbs JSON-LD has an item URL on every ListItem", () => {
  const cases: { items: Crumb[]; currentPath?: string }[] = [
    { items: [{ label: "Home", href: "/" }, { label: "Training" }], currentPath: "/training" },
    { items: [{ label: "Golden Gear", href: "/gear" }, { label: "Best crates" }], currentPath: "/gear/best-crates" },
    {
      items: [{ label: "Home", href: "/" }, { label: "Health & Care", href: "/health" }, { label: "Conditions", href: "/health/conditions" }, { label: "Title", visible: false }],
      currentPath: "/library/arthritis",
    },
    // Intermediate crumb with no link: left out of JSON-LD rather than emitted without item.
    { items: [{ label: "Library", href: "/library" }, { label: "Health" }, { label: "Arthritis" }], currentPath: "/library/arthritis" },
  ];
  for (const props of cases) {
    const markup = renderToStaticMarkup(createElement(Breadcrumbs, props));
    const blocks = jsonLdBlocks(markup) as { "@type": string; itemListElement: ListItem[] }[];
    const lists = blocks.filter((block) => block["@type"] === "BreadcrumbList");
    assert.equal(lists.length, 1, JSON.stringify(props));
    assert.deepEqual(breadcrumbProblems(lists[0]!), [], JSON.stringify(props));
  }
});

test("every guide's breadcrumb trail emits an item URL on every ListItem", () => {
  assert.ok(guides.length > 50);
  for (const guide of guides) {
    const markup = renderToStaticMarkup(createElement(GuideBreadcrumbs, { href: guide.href, title: guide.title }));
    const lists = (jsonLdBlocks(markup) as { "@type": string; itemListElement: ListItem[] }[]).filter(
      (block) => block["@type"] === "BreadcrumbList",
    );
    assert.equal(lists.length, 1, guide.href);
    assert.deepEqual(breadcrumbProblems(lists[0]!), [], guide.href);
    assert.equal(lists[0]!.itemListElement.at(-1)?.item, `${SITE}${guide.href}`, guide.href);
  }
});

test("breadcrumbLd is the only BreadcrumbList builder, and every Breadcrumbs call can give its last crumb a URL", () => {
  const files = sourceFiles(path.join(process.cwd(), "src"));
  const builders = files.filter((file) => /"@type":\s*"BreadcrumbList"/.test(readFileSync(file, "utf8")));
  assert.deepEqual(builders.map((file) => path.relative(process.cwd(), file)), ["src/components/json-ld.tsx"]);

  for (const file of files) {
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/<Breadcrumbs\b([\s\S]*?)\/>/g)) {
      const props = match[1]!;
      const lastHasHref = /href:[^}]*\}\s*,?\s*\]\s*\}/.test(props);
      assert.ok(
        /currentPath=/.test(props) || lastHasHref,
        `${path.relative(process.cwd(), file)} renders <Breadcrumbs> without currentPath`,
      );
    }
  }
});
