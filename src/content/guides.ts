import { buyingGuides } from "@/data/buying-guides";
import { ownerConsensusGuides } from "@/data/owner-consensus-guides";
import { historyPages, historyPath } from "@/content/history";
import { articlePath, articles } from "@/content/library";
import { libraryPlacement } from "@/content/library-placement";
import { everyNavHref, primaryNav } from "@/content/nav-data";
import { chapterPath, chapters } from "@/content/puppy-guide";
import { puppyChapterPath, puppyChapters } from "@/content/puppy-chapters";
import { libraryArticles, libraryPath } from "@/content/site-library";
import {
  SPLIT_AT,
  knowledgePlacement,
  sectionById,
  siteSections,
  startHereHrefs,
  subgroupById,
  type SectionId,
} from "@/content/taxonomy";

export type Guide = {
  href: string;
  title: string;
  summary: string;
  section: SectionId;
  subgroup: string;
  /** Other hubs that should list this guide without changing its home section. */
  also?: { section: SectionId; subgroup: string }[];
  /** A–Z index on /library. */
  inIndex: boolean;
  /** Section and subgroup hub lists. */
  inHub: boolean;
  /** Pagefind index. */
  inSearch: boolean;
};

const page = (
  href: string,
  title: string,
  summary: string,
  section: SectionId,
  subgroup: string,
  flags: Partial<Pick<Guide, "inIndex" | "inHub" | "inSearch" | "also">> = {},
): Guide => ({
  href,
  title,
  summary,
  section,
  subgroup,
  inIndex: flags.inIndex ?? true,
  inHub: flags.inHub ?? true,
  inSearch: flags.inSearch ?? true,
  also: flags.also,
});

const libraryAlso: Record<string, { section: SectionId; subgroup: string }[]> = {
  "senior-training": [{ section: "life-stages", subgroup: "senior" }],
  "english-cream-golden-retrievers": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "field-and-show-golden-retrievers": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "dark-goldens": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "red-golden-retrievers": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "akc-color-standard": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "white-markings": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "off-color-hair": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "color-and-temperament": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "cream-vs-field": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "british-vs-american": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "canadian-golden-retrievers": [{ section: "get-a-golden", subgroup: "compare-choose" }],
  "national-specialty": [{ section: "training", subgroup: "activities" }],
  hunting: [{ section: "history", subgroup: "work" }],
  "hunt-tests": [{ section: "history", subgroup: "work" }],
  "conformation-for-pet-owners": [{ section: "history", subgroup: "work" }],
  "guide-dogs": [{ section: "history", subgroup: "work" }],
  obedience: [{ section: "history", subgroup: "work" }],
};

function fromLibrary(): Guide[] {
  return libraryArticles.map((article) => {
    const place = libraryPlacement[article.slug];
    if (!place) throw new Error(`Library article "${article.slug}" has no section or subgroup.`);
    return page(libraryPath(article.slug), article.title, article.description, place.section, place.subgroup, {
      also: libraryAlso[article.slug],
    });
  });
}

function fromKnowledge(): Guide[] {
  return articles.map((article) => {
    const place = knowledgePlacement[article.slug as keyof typeof knowledgePlacement];
    if (!place) throw new Error(`Life-stage guide "${article.slug}" has no section or subgroup.`);
    return page(articlePath(article.slug), article.title, article.summary, place.section, place.subgroup);
  });
}

function fromChapters(): Guide[] {
  const part1 = chapters.map((chapter) =>
    page(
      chapterPath(chapter.slug),
      `Part 1 · ${chapter.title}`,
      chapter.summary,
      "life-stages",
      "puppy",
    ),
  );
  const part2 = puppyChapters.map((chapter) =>
    page(
      puppyChapterPath(chapter.slug),
      `Part 2 · ${chapter.title}`,
      chapter.description,
      "life-stages",
      "puppy",
    ),
  );
  return [...part1, ...part2];
}

const historySubgroup: Record<string, string> = {
  "origins-in-the-scottish-highlands": "origins",
  "guisachan-gatherings": "origins",
  "recognition-in-britain": "clubs",
  "arrival-in-north-america": "clubs",
  "the-golden-retriever-club-of-america": "clubs",
  "notable-goldens-and-milestones": "famous",
};

function fromHistory(): Guide[] {
  return historyPages.map((entry) => {
    const subgroup = historySubgroup[entry.slug];
    if (!subgroup) throw new Error(`History page "${entry.slug}" has no subgroup.`);
    return page(historyPath(entry.slug), entry.title, entry.summary, "history", subgroup);
  });
}

const standalone: Guide[] = [
  page(
    "/puppies",
    "Puppy Guide, Part 1: choosing and the first weeks",
    "Ten chapters on deciding, choosing a breeder or rescue, clearances, and the first weeks, with a printable checklist.",
    "life-stages",
    "puppy",
  ),
  page(
    "/puppy-guide",
    "Puppy Guide, Part 2: the first year at home",
    "Ten chapters on the house, feeding, crate training, socialization, vaccines, teething, commands, grooming, and the first year.",
    "life-stages",
    "puppy",
  ),
  page(
    "/golden-retriever-breeders",
    "Finding a Golden Retriever breeder",
    "What GRCA asks you to check, then member clubs and their referral pages. No individual breeders.",
    "get-a-golden",
    "breeders",
  ),
  page(
    "/golden-retriever-rescues",
    "Golden Retriever rescues",
    "Golden rescues by state, from the GRCA CARE list and from groups checked on their own sites.",
    "get-a-golden",
    "rescue",
  ),
  page(
    "/directory",
    "Rescues and breeders by state",
    "The state directory of Golden rescues and a path into the breeder guide.",
    "get-a-golden",
    "rescue",
  ),
  page(
    "/most-followed-golden-retrievers",
    "Most-followed Golden Retrievers",
    "Ranked Golden Retriever accounts on YouTube, TikTok, Instagram, Facebook, and X.",
    "history",
    "famous",
  ),
  page(
    "/leo",
    "Leo’s Corner",
    "Leo, a real Golden Retriever, and the Leo Says No films.",
    "golden-world",
    "leo",
    { inIndex: false },
  ),
  page(
    "/tools/is-a-golden-right-for-me",
    "Is a Golden right for me?",
    "Ten planning questions with transparent scoring. A conversation starter, not a scientific assessment.",
    "get-a-golden",
    "compare-choose",
  ),
  page(
    "/tools/pet-insurance",
    "Pet insurance guide",
    "Published research on costs and official plan terms. Educational only. Not a quote or a ranking.",
    "get-a-golden",
    "costs",
  ),
  page(
    "/tools/first-year-cost-planner",
    "First-year cost planner",
    "A budget built from your own quotes. The page does not suggest prices.",
    "golden-world",
    "tools",
    { inIndex: false, also: [{ section: "get-a-golden", subgroup: "costs" }] },
  ),
  page(
    "/tools/feeding-calculator",
    "Feeding calculator",
    "AAHA calorie ranges, with food-label and equal-meal arithmetic.",
    "golden-world",
    "tools",
    { inIndex: false, also: [{ section: "health", subgroup: "nutrition" }] },
  ),
  page(
    "/label-check",
    "Golden Label Check",
    "Scan or paste a dog food or treat label. See red flags, sensitivity matches, and AAFCO wording.",
    "golden-world",
    "tools",
    { inIndex: false, also: [{ section: "health", subgroup: "nutrition" }] },
  ),
  page(
    "/tools/golden-age-calculator",
    "Golden age calculator",
    "A published aging equation, and why it is not Golden-specific.",
    "golden-world",
    "tools",
    { inIndex: false, also: [{ section: "life-stages", subgroup: "lifespan" }] },
  ),
  page(
    "/tools/growth-tracker",
    "Growth and weight tracker",
    "Dated weights, a chart, and an export to take to a veterinarian.",
    "golden-world",
    "tools",
    { inIndex: false },
  ),
  page(
    "/tools/golden-name-finder",
    "Golden name finder",
    "A curated name list with a shortlist kept in this browser.",
    "golden-world",
    "tools",
    { inIndex: false },
  ),
  page(
    "/tools/leo-photos",
    "Leo’s photos",
    "Photographs of Leo supplied for the site.",
    "golden-world",
    "leo",
    { inIndex: false },
  ),
  page("/tools", "Tools", "Free calculators and planners for life with a Golden.", "golden-world", "tools", {
    inIndex: false,
  }),
  page("/games", "Games", "Daily trivia, memory match, and fetch. Scores stay in this browser.", "golden-world", "games", {
    inIndex: false,
  }),
  page("/games/daily-trivia", "Daily Golden trivia", "Five questions a day from a sourced fact bank.", "golden-world", "games", {
    inIndex: false,
  }),
  page("/games/memory-match", "Memory match", "A pairs game. Scores stay in this browser.", "golden-world", "games", {
    inIndex: false,
  }),
  page("/games/fetch", "Fetch", "A short steering game. Scores stay in this browser.", "golden-world", "games", {
    inIndex: false,
  }),
  page("/history", "History & Heritage", "From Guisachan to the kennel clubs, the color standard, and the Goldens people still talk about.", "history", "origins", {
    inIndex: false,
    inHub: false,
    inSearch: false,
  }),
];

export const guides: Guide[] = [
  ...fromLibrary(),
  ...fromKnowledge(),
  ...fromChapters(),
  ...fromHistory(),
  ...standalone,
];

export function guidesIn(section: SectionId, subgroup: string): Guide[] {
  return guides
    .filter(
      (guide) =>
        guide.inHub &&
        ((guide.section === section && guide.subgroup === subgroup) ||
          guide.also?.some((extra) => extra.section === section && extra.subgroup === subgroup)),
    )
    .sort((a, b) => a.title.localeCompare(b.title, "en"));
}

export function primaryCount(section: SectionId, subgroup: string): number {
  return guides.filter((guide) => guide.inHub && guide.section === section && guide.subgroup === subgroup).length;
}

export function indexGuides(): Guide[] {
  return guides.filter((guide) => guide.inIndex).sort((a, b) => a.title.localeCompare(b.title, "en"));
}

/** The A–Z library and the search field use this same count. */
export function publishedGuideCount() {
  return indexGuides().length;
}

export function expectedGroupHref(sectionId: SectionId, subgroupId: string): string {
  const section = sectionById(sectionId);
  const group = subgroupById(sectionId, subgroupId);
  if (!section || !group) throw new Error(`Unknown subgroup ${sectionId}/${subgroupId}`);
  if (group.home) return group.home;
  if (primaryCount(sectionId, subgroupId) > SPLIT_AT) return `${section.href}/${group.id}`;
  return `${section.href}#${group.id}`;
}

export function subgroupPages(): { section: SectionId; group: string; href: string }[] {
  const pages: { section: SectionId; group: string; href: string }[] = [];
  for (const section of siteSections) {
    for (const group of section.subgroups) {
      if (group.home) continue;
      if (primaryCount(section.id, group.id) > SPLIT_AT) {
        pages.push({ section: section.id, group: group.id, href: `${section.href}/${group.id}` });
      }
    }
  }
  return pages;
}

const staticRoutes = [
  "/",
  "/registry",
  "/knowledge",
  "/training",
  "/library",
  "/puppy-guide",
  "/puppies",
  "/history",
  "/leo",
  "/most-followed-golden-retrievers",
  "/golden-retriever-rescues",
  "/golden-retriever-breeders",
  "/tools",
  "/tools/growth-tracker",
  "/tools/feeding-calculator",
  "/label-check",
  "/tools/golden-age-calculator",
  "/tools/first-year-cost-planner",
  "/tools/pet-insurance",
  "/tools/is-a-golden-right-for-me",
  "/tools/golden-name-finder",
  "/tools/leo-photos",
  "/games",
  "/games/daily-trivia",
  "/games/memory-match",
  "/games/fetch",
  "/rescue-challenge",
  "/directory",
  "/gear",
  "/gear/amazon-picks",
  "/gear/christmas-gifts",
  "/events",
  "/editorial-standards",
  "/about",
  "/privacy",
  "/terms",
  "/affiliate-disclosure",
  "/contact",
  "/memory-book",
  "/pricing",
  "/login",
  "/signup",
  "/dashboard",
  "/dashboard/chronicles/new",
  "/get-a-golden",
  "/health",
  "/care-guide",
  "/make-gifts",
  "/explore",
  "/llms.txt",
  "/llms-full.txt",
];

export function knownRoutes(): Set<string> {
  const routes = new Set<string>(staticRoutes);
  for (const guide of buyingGuides) routes.add(guide.path);
  for (const guide of ownerConsensusGuides) routes.add(guide.path);
  for (const guide of guides) routes.add(guide.href.split("#")[0] ?? guide.href);
  for (const page of subgroupPages()) routes.add(page.href);
  for (const section of siteSections) {
    routes.add(section.href);
    for (const group of section.subgroups) {
      if (group.home) routes.add(group.home.split("#")[0] ?? group.home);
    }
  }
  return routes;
}

function pathOnly(href: string) {
  return href.split("#")[0]?.split("?")[0] ?? href;
}

/**
 * Fails the production build when a menu or footer link has no route,
 * when a published guide has no section, or when a menu "all" link does
 * not match the live guide count.
 */
export function assertNavigation() {
  const problems: string[] = [];
  const routes = knownRoutes();
  const hrefs = new Set([...everyNavHref(false), ...everyNavHref(true), ...Object.values(startHereHrefs).flat()]);

  for (const href of hrefs) {
    const path = pathOnly(href);
    if (!path || !routes.has(path)) problems.push(`No route for nav link ${href}`);
  }

  for (const section of siteSections) {
    for (const group of section.subgroups) {
      const expected = expectedGroupHref(section.id, group.id);
      const actual = primaryNav.find((item) => item.id === section.id)?.groups.find((item) => item.id === group.id)?.href;
      if (actual !== expected) {
        problems.push(
          `${section.id}/${group.id} all-link is ${actual ?? "missing"}, expected ${expected} (${primaryCount(section.id, group.id)} guides)`,
        );
      }
    }
  }

  const seen = new Set<string>();
  for (const guide of guides) {
    if (seen.has(guide.href)) problems.push(`Duplicate guide href ${guide.href}`);
    seen.add(guide.href);
    if (!sectionById(guide.section) || !subgroupById(guide.section, guide.subgroup)) {
      problems.push(`Guide ${guide.href} has unknown placement ${guide.section}/${guide.subgroup}`);
    }
  }

  const placed = new Set(Object.keys(libraryPlacement));
  for (const article of libraryArticles) {
    if (!placed.has(article.slug)) problems.push(`Untagged library article ${article.slug}`);
  }
  for (const slug of placed) {
    if (!libraryArticles.some((article) => article.slug === slug)) {
      problems.push(`Placement for unknown library slug ${slug}`);
    }
  }

  if (problems.length > 0) {
    throw new Error(`Navigation check failed:\n${problems.join("\n")}`);
  }
}

assertNavigation();
