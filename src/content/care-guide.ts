import { officialSocialLinks } from "@/content/social-links";

import { getLibraryArticle, libraryPath } from "@/content/site-library";
import { articlePath, getArticle } from "@/content/library";

export const careGuidePath = "/care-guide";
export const careGuideImage = "/images/golden-care-guide.jpg";
/** Square crop of the portrait, used for the round avatars. */
export const careGuideAvatar = "/images/golden-care-guide-avatar.jpg";
export const careGuideUpdated = "2027-01-02";

/** Official Golden Chronicle accounts; the list itself lives in src/content/social-links.ts. */
export const careGuideSocial = {
  handle: "@goldenchronicleofficial",
  links: officialSocialLinks,
  facebookName: "Golden Chronicle",
} as const;

type LinkRef = {
  displayTitle?: string;
  kind: "library" | "knowledge";
  slug: string;
  note: string;
  /**
   * The Claire short for this topic: an id in src/data/care-guide-videos.ts.
   * If that video isn't published yet (not in careGuideAllVideos), the topic card shows a graceful "coming soon" thumbnail.
   */
  videoId: string;
};

export type CareGuideLink = { href: string; title: string; displayTitle?: string; note: string; videoId: string };

export type CareGuideTopic = {
  id: string;
  kicker: string;
  /** Short label for the jump pills at the top of /care-guide. */
  shortLabel: string;
  title: string;
  intro: string;
  links: CareGuideLink[];
};

const topics: { id: string; kicker: string; shortLabel: string; title: string; intro: string; refs: LinkRef[] }[] = [
  {
    id: "food",
    kicker: "Food and everyday nutrition",
    shortLabel: "Food & nutrition",
    title: "Wholesome meals, measured with care",
    intro:
      "Fresh, home-cooked, and homemade food come up a lot when owners talk about natural feeding. Our guides explain what each option involves and what to ask your vet or a veterinary nutritionist before you change your Golden’s bowl.",
    refs: [
      { kind: "library", slug: "fresh-food-diets", note: "What a refrigerated “fresh” diet is, and how it differs from home-cooked or raw.", videoId: "fresh-food-diets" },
      { kind: "library", slug: "home-cooked-diets", note: "Why a homemade diet belongs with a board-certified veterinary nutritionist.", videoId: "home-cooked-diets" },
      { kind: "library", slug: "treats-and-table-scraps", note: "Which everyday bites count toward the day’s calories, and which are not safe.", videoId: "holiday-table-scraps" },
      { kind: "library", slug: "body-condition-score", note: "A hands-on way to tell whether your Golden is lean under that thick coat.", videoId: "feel-the-ribs" },
      { kind: "library", slug: "feeding-by-life-stage", note: "How feeding changes from puppy growth to the adult and senior years.", videoId: "feeding-by-life-stage" },
      { kind: "library", slug: "supplements", note: "What to know before adding a supplement, and why it is a question for your vet.", videoId: "supplements" },
    ],
  },
  {
    id: "grooming",
    kicker: "Coat, skin, paws, and teeth",
    shortLabel: "Coat, paws & teeth",
    title: "Hands-on grooming that keeps a Golden comfortable",
    intro:
      "Regular brushing, sensible baths, and quick paw and tooth checks are simple, everyday care. These guides cover the routines our sources recommend.",
    refs: [
      { kind: "library", slug: "grooming-and-shedding", note: "How the double coat works and a calm routine for brushing, bathing, nails, ears, and feet.", videoId: "grooming-and-shedding" },
      { kind: "library", slug: "how-often-to-brush", note: "How often to brush in ordinary weeks and during a blowing coat.", videoId: "how-often-to-brush" },
      { kind: "library", slug: "how-often-to-bathe", note: "A sensible bathing rhythm, and why the rinse matters.", videoId: "how-often-to-bathe" },
      { kind: "library", slug: "paw-care", note: "Pad hair, salt, hot pavement, and foxtails: the weekly foot check.", videoId: "weekly-paw-check" },
      { kind: "library", slug: "nail-trims", displayTitle: "Gentle Nail Care", note: "Calm handling, small trims, and help from your vet or groomer, for Goldens of every age.", videoId: "gentle-nail-care" },
      { kind: "library", slug: "dental-care", note: "Brushing at home and what a professional cleaning is for.", videoId: "dental-care" },
    ],
  },
  {
    id: "movement",
    kicker: "Movement, play, and rest",
    shortLabel: "Movement & rest",
    title: "Daily walks, sniffing, and good sleep",
    intro:
      "Exercise, mental games, and rest are everyday wellness basics at every age. These guides explain how activity changes as a Golden grows and ages.",
    refs: [
      { kind: "library", slug: "exercise-needs", note: "Why Goldens need daily activity, and how to adjust walks, play, and rest with age.", videoId: "exercise-needs" },
      { kind: "library", slug: "mental-exercise", note: "Short training, sniffing, food puzzles, and retrieves that tire the mind.", videoId: "sniff-walks-nose-work" },
      { kind: "library", slug: "best-puzzle-toys-for-golden-retrievers", note: "Puzzle feeders and food games for rainy days, and how to keep puzzle time safe.", videoId: "puzzle-feeders-rainy-days" },
      { kind: "knowledge", slug: "weight-exercise-and-lean-living", note: "Keeping an adult Golden lean with food, treats, and daily exercise in proportion.", videoId: "weight-exercise-and-lean-living" },
      { kind: "library", slug: "puppy-naps", note: "Why an unsettled puppy may simply need a nap.", videoId: "overtired-puppy-naps" },
    ],
  },
  {
    id: "life-stages",
    kicker: "Every life stage",
    shortLabel: "Life stages",
    title: "From puppy days to the senior years",
    intro:
      "Comfort at home, gentle routines, and regular check-ins matter most as Goldens grow older. Pair these guides with your vet’s advice for your own dog.",
    refs: [
      { kind: "library", slug: "life-stages", note: "The age bands this site uses, from puppy to senior.", videoId: "life-stages" },
      { kind: "knowledge", slug: "senior-comfort-and-mobility", note: "Small changes at home, a lean weight, and gentle exercise for an older Golden.", videoId: "senior-comfort-at-home" },
      { kind: "library", slug: "senior-golden-care", note: "Supporting comfort, mobility, appetite, and daily rhythm, and when to call your vet.", videoId: "senior-comfort-at-home" },
      { kind: "library", slug: "cognitive-dysfunction", displayTitle: "Senior Nights: Helping an Older Golden Settle", note: "Small evening changes for helping an older Golden settle, and when to call your vet.", videoId: "senior-nights" },
      { kind: "library", slug: "wellness-visit-checklist", note: "What to bring to an ordinary vet visit, and questions worth asking.", videoId: "wellness-visit-checklist" },
    ],
  },
];

function resolve(ref: LinkRef): CareGuideLink {
  if (ref.kind === "library") {
    const article = getLibraryArticle(ref.slug);
    if (!article) throw new Error(`Care Guide links to a missing library article: ${ref.slug}`);
    return { href: libraryPath(article.slug), title: article.title, note: ref.note, videoId: ref.videoId, ...(ref.displayTitle ? { displayTitle: ref.displayTitle } : {}) };
  }
  const article = getArticle(ref.slug);
  if (!article) throw new Error(`Care Guide links to a missing knowledge article: ${ref.slug}`);
  return { href: articlePath(article.slug), title: article.title, note: ref.note, videoId: ref.videoId };
}

/** Resolves every link against the published articles; a missing article fails the build. */
export function careGuideTopics(): CareGuideTopic[] {
  return topics.map(({ refs, ...topic }) => ({ ...topic, links: refs.map(resolve) }));
}

export const careGuideDescription =
  "Meet the Golden Care Guide, Golden Chronicle’s AI Care Guide. Natural care options and everyday wellness ideas for your Golden Retriever to talk over with your vet.";
