import { breederOrRescue } from "@/content/puppy-guide/breeder-or-rescue";
import { gettingTheHomeReady } from "@/content/puppy-guide/getting-the-home-ready";
import { gotchaDayStartAChronicle } from "@/content/puppy-guide/gotcha-day-start-a-chronicle";
import { isAGoldenRightForYou } from "@/content/puppy-guide/is-a-golden-right-for-you";
import { questionsAndRedFlags } from "@/content/puppy-guide/questions-and-red-flags";
import { readingHealthClearances } from "@/content/puppy-guide/reading-health-clearances";
import { theFirstWeek } from "@/content/puppy-guide/the-first-week";
import { theFirstYearMonthByMonth } from "@/content/puppy-guide/the-first-year-month-by-month";
import { trainingAndSocialization } from "@/content/puppy-guide/training-and-socialization";
import { vetVisitsNutritionAndGrowth } from "@/content/puppy-guide/vet-visits-nutrition-and-growth";
import type { ChapterSlug, ChecklistGroup, GuideChapter } from "@/content/types";

export const chapters: GuideChapter[] = [
  isAGoldenRightForYou,
  breederOrRescue,
  readingHealthClearances,
  questionsAndRedFlags,
  gettingTheHomeReady,
  theFirstWeek,
  vetVisitsNutritionAndGrowth,
  trainingAndSocialization,
  theFirstYearMonthByMonth,
  gotchaDayStartAChronicle,
].sort((a, b) => a.chapter - b.chapter);

export function chapterPath(slug: ChapterSlug) {
  return `/puppies/${slug}`;
}

export function getChapter(slug: string): GuideChapter | undefined {
  return chapters.find((chapter) => chapter.slug === slug);
}

export function adjacentChapters(chapter: GuideChapter) {
  const index = chapters.findIndex((item) => item.slug === chapter.slug);
  return {
    previous: index > 0 ? chapters[index - 1] : undefined,
    next: index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : undefined,
  };
}

export const checklist: ChecklistGroup[] = [
  {
    heading: "Before your Golden comes home",
    items: [
      "Choose a veterinarian and book the first visit",
      "Find the nearest emergency veterinary clinic, and note its hours and phone number",
      "Ask the breeder or rescue what your puppy eats, and buy the same food",
      "Puppy-proof: cords, shoes, small objects, houseplants, cleaning products, medicines, and bins",
      "Set up a quiet corner with a crate and washable bedding",
      "Fit baby gates or an exercise pen around the rooms your puppy will use",
      "Agree on house rules and cue words with everyone at home",
    ],
  },
  {
    heading: "Supplies",
    items: [
      "A crate sized for an adult Golden, with a divider for now",
      "Soft, washable bedding",
      "Food and water bowls",
      "The food your puppy already eats",
      "A collar or harness, and an ID tag with your phone number",
      "A leash",
      "Safe chew toys made for puppies",
      "Small, soft training treats",
      "A slicker brush and a comb",
      "Nail clippers",
      "A dog toothbrush and toothpaste made for dogs",
      "Enzyme cleaner for accidents",
      "Poop bags",
    ],
  },
  {
    heading: "Papers to keep together",
    items: [
      "Registration papers, if your Golden has them",
      "Both parents’ registered names and health clearance records",
      "Vaccination and veterinary records from the breeder or rescue",
      "Microchip number and registration details",
      "Your purchase contract or adoption agreement",
      "Pet insurance details, if you choose a policy",
    ],
  },
  {
    heading: "The first week",
    items: [
      "Take your puppy to their toilet spot first when you arrive home",
      "Put the crate beside your bed for the first nights",
      "Keep to regular meals, frequent trips outside, and plenty of naps",
      "Begin gentle handling of paws, ears, and mouth",
      "Go to the first vet visit, with your records",
      "Take a Gotcha Day photograph and start your Chronicle",
    ],
  },
];
