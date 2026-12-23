import { historyPages, historyPath } from "@/content/history";
import { articlePath, articles, stagePath, stages } from "@/content/library";
import { chapterPath, chapters } from "@/content/puppy-guide";
import { puppyChapterPath, puppyChapters } from "@/content/puppy-chapters";
import { breedersDescription, breedersPath, breedersTitle } from "@/content/breeder-guide";
import { rescues, rescuesDescription, rescuesPath, rescuesTitle } from "@/content/rescues";
import { memberClubs } from "@/content/member-clubs";
import { socialAccountsDescription, socialAccountsPath, socialAccountsTitle } from "@/content/social-accounts";
import { libraryArticles, libraryPath } from "@/content/site-library";
import { ownerConsensusGuides } from "@/data/owner-consensus-guides";
import {
  trainingDescription,
  trainingPath,
  trainingProblems,
  trainingStages,
  trainingTitle,
} from "@/content/training-hub";
import type { LibraryFaq } from "@/content/site-library/types";
import type { Section, Source } from "@/content/types";
import { buyingGuides } from "@/data/buying-guides";
import { LAST_REVIEWED } from "@/data/pet-insurance";
import { siteConfig } from "@/lib/config";

function absolute(path: string) {
  return new URL(path, siteConfig.url).toString();
}

function linkLine(title: string, path: string, description: string) {
  return `- [${title}](${absolute(path)}): ${description}`;
}

function renderSections(sections: Section[]) {
  return sections
    .map((section) => {
      const parts = [`### ${section.heading}`, "", ...section.paragraphs];
      if (section.bullets?.length) parts.push("", ...section.bullets.map((bullet) => `- ${bullet}`));
      if (section.links?.length) {
        parts.push("", ...section.links.map((link) => `- [${link.label}](${absolute(link.href)})`));
      }
      return parts.join("\n");
    })
    .join("\n\n");
}

function renderFaqs(faqs: LibraryFaq[] | undefined) {
  if (!faqs?.length) return "";
  return ["### Frequently asked questions", "", ...faqs.flatMap((faq) => [`**${faq.question}**`, "", faq.answer, ""])].join("\n");
}

function renderSources(sources: Source[]) {
  if (sources.length === 0) return "";
  return ["### Sources", "", ...sources.map((source) => `- [${source.title}](${source.url}) (${source.publisher})`)].join(
    "\n",
  );
}

const toolLinks = [
  linkLine(
    "Tools",
    "/tools",
    "Free browser tools: weight, feeding, age, a first-year budget, a pet insurance research guide, a planning quiz, a name finder, and a dog food and treat label check.",
  ),
  linkLine("Growth & weight tracker", "/tools/growth-tracker", "Dated weights, a chart, and an export to take to a vet."),
  linkLine("Feeding calculator", "/tools/feeding-calculator", "AAHA calorie ranges, with food-label and equal-meal arithmetic."),
  linkLine(
    "Golden Label Check",
    "/label-check",
    "Scan or paste a dog food or treat label. Educational only, not veterinary advice.",
  ),
  linkLine(
    "Golden age calculator",
    "/tools/golden-age-calculator",
    "A published aging equation, and why it is not Golden-specific.",
  ),
  linkLine(
    "First-year cost planner",
    "/tools/first-year-cost-planner",
    "A budget built from the reader’s own quotes. The page does not suggest prices.",
  ),
  linkLine(
    "Golden Retriever pet insurance guide",
    "/tools/pet-insurance",
    "Published research on costs and official plan terms, with sources and dates. Educational only. Not a quote, a ranking, or a policy recommendation.",
  ),
  linkLine(
    "Is a Golden right for me?",
    "/tools/is-a-golden-right-for-me",
    "Ten planning questions with transparent scoring. A conversation starter, not a scientific assessment.",
  ),
  linkLine("Golden name finder", "/tools/golden-name-finder", "A curated name list with a shortlist kept in the browser."),
  linkLine("Leo’s Corner", "/leo", "All of Leo’s videos from Leo Says No, filterable by topic, with matching guides and gear. New videos post first on Instagram at https://www.instagram.com/leothegoldensaysno/."),
  linkLine("Leo’s photos", "/tools/leo-photos", "Photographs of Leo supplied for the site."),
  linkLine(
    "Golden games",
    "/games",
    "Daily trivia, memory match, and fetch. Scores stay in the browser and are not uploaded.",
  ),
  linkLine(
    "Daily Golden trivia",
    "/games/daily-trivia",
    "Five questions a day from a sourced fact bank, chosen by the reader’s local date.",
  ),
  linkLine("Memory match", "/games/memory-match", "A pairs game. Scores stay in this browser."),
  linkLine("Fetch", "/games/fetch", "A short steering game. Scores stay in this browser."),
];

const aboutLinks = [
  linkLine("About", "/about", "What Golden Chronicle is: guides, a life-story registry, and Leo’s Corner. Not a social feed."),
  linkLine(
    "Editorial standards",
    "/editorial-standards",
    "Plain English, named public sources, a review date, and no statistic without a source. Not veterinary advice.",
  ),
  linkLine(
    "Affiliate disclosure",
    "/affiliate-disclosure",
    "Commission policy. eBay Partner Network search links are on Golden Gear, the history overview, Memory Book Press, and two Library articles (traveling with a Golden, and adopting a Golden). Amazon links, tagged goldenchronic-20, appear where a page already recommends that kind of item. Best Amazon Products for Golden Retrievers (/gear/amazon-picks) and Best Christmas Gifts for Golden Retrievers (/gear/christmas-gifts) list products, curated by breed fit, size, safety, and owner demand and checked on December 8, 2026, with no prices. A rating there is the figure from that date. As an Amazon Associate I earn from qualifying purchases. Quote buttons on the insurance guide open insurers’ own pages and are not affiliate tracking links.",
  ),
  linkLine("Privacy", "/privacy", "What the site stores, session cookies, and how page measurement works."),
  linkLine("Contact", "/contact", "A labeled email placeholder. No phone number or street address is published."),
  linkLine("Leo’s Corner", "/leo", "Leo, Brian’s Golden Retriever, and Leo Says No, his animated series. New videos post first on Instagram at https://www.instagram.com/leothegoldensaysno/."),
  linkLine(
    "The Golden Registry",
    "/registry",
    "Public Chronicles: life stories of individual Goldens. Private Chronicles are not listed.",
  ),
];

const comingSoonLinks = [
  linkLine(
    "Golden Gear",
    "/gear",
    "The Golden Retriever buying hub. The page links to the best Amazon products for Golden Retrievers, checked for size and safety, at /gear/amazon-picks, and the best Christmas gifts at /gear/christmas-gifts, five category buying guides (best brushes, crates and gates, orthopedic dog beds, vacuums and hair cleanup tools, and harnesses, leashes and car restraints), plus labelled eBay searches for used gear. A curated list of products we use ourselves is not published yet.",
  ),
  ...buyingGuides.map((guide) => linkLine(guide.title, guide.path, `${guide.description} Products come from the checked Amazon list; no prices.`)),
  ...ownerConsensusGuides.map((guide) => linkLine(guide.title, guide.path, guide.description)),
  linkLine("Events", "/events", "Coming soon. No event calendar is published yet."),
  linkLine(
    "Memory Book",
    "/memory-book",
    "Coming soon. Highlights from a Chronicle are not exportable yet. The page includes labelled eBay and Amazon searches for frames, albums, and keepsakes.",
  ),
];

export function llmsText() {
  const lifeStages = stages
    .filter((stage) => stage.id !== "all")
    .map((stage) => linkLine(stage.title, stagePath(stage.id), `${stage.label} (${stage.ages}). ${stage.description}`));

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name}: ${siteConfig.tagline}. ${siteConfig.description} Canonical site: ${siteConfig.url}. This is an editorial site and a life-story registry, not a social feed. Chronicles have no comments, reactions, or follower counts.`,
    "",
    "Golden Chronicle publishes sourced guides for people who live with Golden Retrievers, free browser tools, a short history of the breed, and the Golden Registry. Health pages are general information and always defer to the reader’s veterinarian. The site is not affiliated with the Golden Retriever Club of America, the American Kennel Club, the Orthopedic Foundation for Animals, or Morris Animal Foundation.",
    "",
    "Guides are grouped into Get a Golden (/get-a-golden), Life Stages (/knowledge), Health & Care (/health), Training & Activities (/training), History & Heritage (/history), and Golden World (/explore, with Leo’s Corner at /leo). Gear (/gear) holds the Golden Owner Consensus guides and the Best buying guides. The Library at /library is the A–Z index of every guide, with a section filter. /puppies is Puppy Guide Part 1 (choosing and the first weeks, with a checklist). /puppy-guide is Puppy Guide Part 2 (the first year at home). They are two guides, not duplicates. The Training hub gathers training and behavior guides and does not publish separate article text. /library/grooming-and-shedding is the canonical grooming guide; /knowledge/grooming-and-shedding redirects there.",
    "",
    "Do not invent ratings, premiums, prices, authors, or statistics from this summary. Numbers live on the cited pages, next to their sources. The pet insurance guide does not produce a quote. Social follower counts belong only to the most-followed Golden Retrievers page; quote them with the as-of date and any tracker or reported label printed beside the number. Do not add a cross-platform total.",
    "",
    "## Start here",
    "",
    linkLine("Home", "/", siteConfig.description),
    linkLine(trainingTitle, trainingPath, trainingDescription),
    ...aboutLinks,
    "",
    "## Training hub",
    "",
    linkLine(trainingTitle, trainingPath, trainingDescription),
    "",
    "By age:",
    "",
    ...trainingStages.map((stage) => {
      const titles = [
        ...stage.guides.map((guide) => guide.title),
        ...(stage.links?.map((link) => link.label) ?? []),
      ];
      return `- ${stage.title} (${stage.ages}): ${titles.length > 0 ? titles.join("; ") : "No training article yet."}`;
    }),
    "",
    "By problem:",
    "",
    ...trainingProblems.map(
      (problem) => `- ${problem.title}: ${problem.guides.map((guide) => guide.title).join("; ")}`,
    ),
    "",
    "## Library (by topic)",
    "",
    linkLine(
      "Golden Knowledge Library",
      "/library",
      "Topic guides: choosing a dog, coat, feeding, exercise, activities, seasonal care, puppy stages, senior care, dental care, health conditions, training, heat, swimming, goodbye, and pet insurance basics.",
    ),
    ...libraryArticles.map((article) => linkLine(article.title, libraryPath(article.slug), article.description)),
    "",
    "## Life Stages",
    "",
    linkLine(
      "Life Stages",
      "/knowledge",
      "Guides arranged from the puppy months through the senior years, including both parts of the Puppy Guide and how to read a health clearance.",
    ),
    linkLine("Get a Golden", "/get-a-golden", "Choosing, breeders, rescue, and the cost of living with a Golden."),
    linkLine("Health & Care", "/health", "Conditions, feeding, grooming, and seasonal safety."),
    linkLine(
      "The Golden Care Guide",
      "/care-guide",
      "Golden Chronicle’s AI Care Guide (an AI-generated host, not a veterinarian): natural care options and everyday wellness ideas for Golden Retrievers to talk over with your vet, with links to sourced Health & Care guides. Not veterinary advice.",
    ),
    linkLine(
      "Make gifts",
      "/make-gifts",
      "Turn photos from a free Chronicle into custom gifts made by Zazzle (mugs, blankets, canvases, ornaments, calendars, apparel, pet gifts and more). Zazzle makes, ships and handles orders and payments; Golden Chronicle may earn a commission on purchases.",
    ),
    linkLine("History & Heritage", "/history", "Origins, kennel clubs, types and colors, famous Goldens, and the field and show tradition."),
    linkLine("Golden World", "/explore", "Leo’s Corner, tools, and games."),
    ...lifeStages,
    ...articles.map((article) => linkLine(article.title, articlePath(article.slug), article.summary)),
    "",
    "## Puppy guides",
    "",
    linkLine(
      "Puppy Guide: the first year at home",
      "/puppy-guide",
      "Ten chapters: the house, the first two days, feeding, crate and potty training, socialization, vaccines, teething, commands, grooming, and the first year.",
    ),
    ...puppyChapters.map((chapter) =>
      linkLine(`${chapter.chapter}. ${chapter.title}`, puppyChapterPath(chapter.slug), chapter.description),
    ),
    linkLine(
      "Puppy Guide: choosing and the first weeks",
      "/puppies",
      "Ten chapters from deciding whether a Golden is right for you through Gotcha Day, with a checklist.",
    ),
    ...chapters.map((chapter) => linkLine(`${chapter.chapter}. ${chapter.title}`, chapterPath(chapter.slug), chapter.summary)),
    "",
    "## History",
    "",
    linkLine(
      "The History of the Golden Retriever",
      "/history",
      "From Guisachan to recognition in Britain, North America, the GRCA, and later milestones. Each page names its sources. The overview also has labelled eBay searches for books, prints, and collectibles. The six chapters do not.",
    ),
    ...historyPages.map((page) => linkLine(page.title, historyPath(page.slug), page.summary)),
    "",
    "## Rescues and breeders",
    "",
    "These directories are informational, not endorsements. Do not invent rescues, clubs, breeders, phone numbers, or email addresses. The rescue page lists GRCA CARE groups and additional groups whose own sites were checked in December 2026, including Canada. A card says which source it came from. The breeder page lists GRCA member clubs and does not name individual breeders.",
    "",
    linkLine(rescuesTitle, rescuesPath, `${rescuesDescription} ${rescues.length} groups.`),
    linkLine(breedersTitle, breedersPath, `${breedersDescription} ${memberClubs.length} clubs.`),
    linkLine(
      "Rescues and breeders",
      "/directory",
      "A short hub linking the rescue directory and the breeder guide.",
    ),
    "",
    "## Social accounts",
    "",
    linkLine(
      socialAccountsTitle,
      socialAccountsPath,
      `${socialAccountsDescription} Counts change daily. Quote each figure with its as-of date and any “via tracker” or “reported” label. Do not add a cross-platform total.`,
    ),
    "",
    "## Tools and games",
    "",
    ...toolLinks,
    "",
    "## Optional",
    "",
    "These pages describe work that is not published yet. Do not cite them as if the list of products we use ourselves, the event calendar, or the memory-book export exists. Golden Gear, Memory Book Press, and the Library articles on travel and adoption include labelled eBay Partner Network search links.",
    "",
    ...comingSoonLinks,
    "",
    "Sign-in, the dashboard, and unpublished Chronicles are private and are not useful citations.",
    "",
  ];

  return lines.join("\n");
}

export function llmsFullText() {
  const library = libraryArticles.map((article) =>
    [
      `## ${article.title}`,
      "",
      `URL: ${absolute(libraryPath(article.slug))}`,
      `Published: ${article.published}`,
      `Updated: ${article.updated}`,
      `Section: Library · ${article.topic}`,
      "",
      article.description,
      "",
      renderSections(article.sections),
      "",
      renderFaqs(article.faqs),
      renderSources(article.sources),
    ].join("\n"),
  );

  const lifeStage = articles.map((article) =>
    [
      `## ${article.title}`,
      "",
      `URL: ${absolute(articlePath(article.slug))}`,
      `Reviewed: ${article.reviewed}`,
      `Section: Life-stage guides · ${article.stage}`,
      "",
      article.summary,
      "",
      renderSections(article.sections),
      "",
      renderSources(article.sources),
    ].join("\n"),
  );

  const firstYear = puppyChapters.map((chapter) =>
    [
      `## Puppy Guide (first year), chapter ${chapter.chapter}: ${chapter.title}`,
      "",
      `URL: ${absolute(puppyChapterPath(chapter.slug))}`,
      `Published: ${chapter.published}`,
      `Updated: ${chapter.updated}`,
      "",
      chapter.description,
      "",
      renderSections(chapter.sections),
      "",
      renderSources(chapter.sources),
    ].join("\n"),
  );

  const choosing = chapters.map((chapter) =>
    [
      `## Puppy Guide (choosing and the first weeks), chapter ${chapter.chapter}: ${chapter.title}`,
      "",
      `URL: ${absolute(chapterPath(chapter.slug))}`,
      `Reviewed: ${chapter.reviewed}`,
      "",
      chapter.summary,
      "",
      renderSections(chapter.sections),
      "",
      renderSources(chapter.sources),
    ].join("\n"),
  );

  const history = historyPages.map((page) =>
    [
      `## ${page.title}`,
      "",
      `URL: ${absolute(historyPath(page.slug))}`,
      `Reviewed: ${page.reviewed}`,
      `Era: ${page.era}`,
      "",
      page.summary,
      "",
      page.image
        ? `Figure: ${page.image.alt} ${page.image.credit} Source: ${page.image.sourceLabel} (${page.image.sourceUrl}). ${page.image.license}.`
        : "",
      renderSections(page.sections),
      "",
      renderSources(page.sources),
    ].join("\n"),
  );

  const insuranceNote = [
    "## Golden Retriever pet insurance guide",
    "",
    `URL: ${absolute("/tools/pet-insurance")}`,
    `Reviewed: ${LAST_REVIEWED}`,
    "",
    "This page lines up published research and official plan terms. Every figure on the HTML page is attributed to a named source and date. It does not calculate a premium, rank a carrier, or offer coverage. Quote buttons open each insurer’s own page. The full tables are on the page so a citation can include the source printed beside the number. Do not reconstruct a premium from this file.",
    "",
    `How deductibles, waiting periods, and pre-existing conditions work, without insurer links, is in ${absolute("/library/pet-insurance-basics")}.`,
  ].join("\n");

  return [
    llmsText(),
    "# Full text of the guides",
    "",
    "The pages below are the guide text. Tool calculators run in the browser and are summarized in the link list above rather than copied here. The pet insurance comparison tables stay on their page, next to their citations.",
    "",
    insuranceNote,
    "",
    ...library,
    ...lifeStage,
    ...firstYear,
    ...choosing,
    ...history,
    "",
  ].join("\n\n");
}
