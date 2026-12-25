import { officialSocialLinks } from "@/content/social-links";

import { getLibraryArticle, libraryPath } from "@/content/site-library";
import { articlePath, getArticle } from "@/content/library";

export const careGuidePath = "/care-guide";
export const careGuideImage = "/images/golden-care-guide.jpg";
/** Square crop of the portrait, used for the round avatars. */
export const careGuideAvatar = "/images/golden-care-guide-avatar.jpg";
export const careGuideUpdated = "2026-12-17";

/** Official Golden Chronicle accounts; the list itself lives in src/content/social-links.ts. */
export const careGuideSocial = {
  handle: "@goldenchronicleofficial",
  links: officialSocialLinks,
  facebookName: "Golden Chronicle",
} as const;

type LinkRef = { kind: "library" | "knowledge"; slug: string; note: string };

export type CareGuideLink = { href: string; title: string; note: string };

export type CareGuideTopic = {
  id: string;
  kicker: string;
  title: string;
  intro: string;
  links: CareGuideLink[];
};

const topics: { id: string; kicker: string; title: string; intro: string; refs: LinkRef[] }[] = [
  {
    id: "food",
    kicker: "Food and everyday nutrition",
    title: "Wholesome meals, measured with care",
    intro:
      "Fresh, home-cooked, and homemade food come up a lot when owners talk about natural feeding. Our guides explain what each option involves and what to ask your vet or a veterinary nutritionist before you change your Golden’s bowl.",
    refs: [
      { kind: "library", slug: "fresh-food-diets", note: "What a refrigerated “fresh” diet is, and how it differs from home-cooked or raw." },
      { kind: "library", slug: "home-cooked-diets", note: "Why a homemade diet belongs with a board-certified veterinary nutritionist." },
      { kind: "library", slug: "treats-and-table-scraps", note: "Which everyday bites count toward the day’s calories, and which are not safe." },
      { kind: "library", slug: "body-condition-score", note: "A hands-on way to tell whether your Golden is lean under that thick coat." },
      { kind: "library", slug: "feeding-by-life-stage", note: "How feeding changes from puppy growth to the adult and senior years." },
      { kind: "library", slug: "supplements", note: "What to know before adding a supplement, and why it is a question for your vet." },
    ],
  },
  {
    id: "grooming",
    kicker: "Coat, skin, paws, and teeth",
    title: "Hands-on grooming that keeps a Golden comfortable",
    intro:
      "Regular brushing, sensible baths, and quick paw and tooth checks are simple, everyday care. These guides cover the routines our sources recommend.",
    refs: [
      { kind: "library", slug: "grooming-and-shedding", note: "How the double coat works and a calm routine for brushing, bathing, nails, ears, and feet." },
      { kind: "library", slug: "how-often-to-brush", note: "How often to brush in ordinary weeks and during a blowing coat." },
      { kind: "library", slug: "how-often-to-bathe", note: "A sensible bathing rhythm, and why the rinse matters." },
      { kind: "library", slug: "paw-care", note: "Pad hair, salt, hot pavement, and foxtails: the weekly foot check." },
      { kind: "library", slug: "dental-care", note: "Brushing at home and what a professional cleaning is for." },
    ],
  },
  {
    id: "movement",
    kicker: "Movement, play, and rest",
    title: "Daily walks, sniffing, and good sleep",
    intro:
      "Exercise, mental games, and rest are everyday wellness basics at every age. These guides explain how activity changes as a Golden grows and ages.",
    refs: [
      { kind: "library", slug: "exercise-needs", note: "Why Goldens need daily activity, and how to adjust walks, play, and rest with age." },
      { kind: "library", slug: "mental-exercise", note: "Short training, sniffing, food puzzles, and retrieves that tire the mind." },
      { kind: "knowledge", slug: "weight-exercise-and-lean-living", note: "Keeping an adult Golden lean with food, treats, and daily exercise in proportion." },
      { kind: "library", slug: "puppy-naps", note: "Why an unsettled puppy may simply need a nap." },
    ],
  },
  {
    id: "life-stages",
    kicker: "Every life stage",
    title: "From puppy days to the senior years",
    intro:
      "Comfort at home, gentle routines, and regular check-ins matter most as Goldens grow older. Pair these guides with your vet’s advice for your own dog.",
    refs: [
      { kind: "library", slug: "life-stages", note: "The age bands this site uses, from puppy to senior." },
      { kind: "knowledge", slug: "senior-comfort-and-mobility", note: "Small changes at home, a lean weight, and gentle exercise for an older Golden." },
      { kind: "library", slug: "senior-golden-care", note: "Supporting comfort, mobility, appetite, and daily rhythm, and when to call your vet." },
      { kind: "library", slug: "wellness-visit-checklist", note: "What to bring to an ordinary vet visit, and questions worth asking." },
    ],
  },
];

function resolve(ref: LinkRef): CareGuideLink {
  if (ref.kind === "library") {
    const article = getLibraryArticle(ref.slug);
    if (!article) throw new Error(`Care Guide links to a missing library article: ${ref.slug}`);
    return { href: libraryPath(article.slug), title: article.title, note: ref.note };
  }
  const article = getArticle(ref.slug);
  if (!article) throw new Error(`Care Guide links to a missing knowledge article: ${ref.slug}`);
  return { href: articlePath(article.slug), title: article.title, note: ref.note };
}

/** Resolves every link against the published articles; a missing article fails the build. */
export function careGuideTopics(): CareGuideTopic[] {
  return topics.map(({ refs, ...topic }) => ({ ...topic, links: refs.map(resolve) }));
}

export const careGuideDescription =
  "Meet the Golden Care Guide, Golden Chronicle’s AI Care Guide. Natural care options and everyday wellness ideas for your Golden Retriever to talk over with your vet.";
