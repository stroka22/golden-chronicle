import { sources } from "@/content/sources";
import type { GuideChapter } from "@/content/types";

export const theFirstYearMonthByMonth: GuideChapter = {
  slug: "the-first-year-month-by-month",
  chapter: 9,
  title: "The first year, month by month",
  summary:
    "A gentle map of a Golden’s first year and the moments worth keeping: Gotcha Day, the first vet visit, the first bath, the first snow or swim, and the first birthday.",
  reviewed: "2026-12-06",
  readingMinutes: 2,
  healthNote: false,
  sections: [
    {
      heading: "A year that goes by in a blink",
      paragraphs: [
        "A Golden’s first year is full of change, and every puppy moves through it at their own pace. Rather than a medical timetable, which belongs with your veterinarian, here is a map of the moments most families want to remember. For checkups, vaccines, and anything to do with health, follow your vet’s schedule.",
      ],
    },
    {
      heading: "Coming home",
      paragraphs: [
        "The first weeks are about settling in: Gotcha Day, the first night, the first explorations of the backyard, and the first vet visit. Take a photograph on Gotcha Day, and write down where your puppy came from, the drive home, and what they did first.",
      ],
      bullets: [
        "Chronicle milestone: Gotcha Day, with the date and your first photograph.",
        "Chronicle milestone: the first vet visit, with notes kept in the private health history.",
      ],
    },
    {
      heading: "The early months",
      paragraphs: [
        "These months bring new skills and new experiences: the first puppy class, the first car rides, first meetings with friendly dogs, and, at some point, a first bath. The American Kennel Club (AKC) notes that Goldens need only occasional baths, and that the coat should be completely dry before brushing. Teething arrives too, with chewing to match.",
      ],
      bullets: [
        "Chronicle milestone: the first bath, which rarely goes quite to plan.",
        "Chronicle milestone: puppy class, and the first cue your Golden truly mastered.",
      ],
    },
    {
      heading: "Growing up",
      paragraphs: [
        "Somewhere around the middle of the year your Golden is all legs and enthusiasm, and adolescence is on its way. It is a season of firsts outdoors: the first proper walk around the neighborhood once your vet says it is safe, the first paddle in shallow water, the first snow. Keep outings short, let your puppy set the pace, and choose calm water with an easy way in and out.",
      ],
      bullets: [
        "Chronicle milestone: the first swim or the first snow, with a short film if you can.",
        "Chronicle milestone: a favorite walk or place, the one you will return to for years.",
      ],
    },
    {
      heading: "The first birthday",
      paragraphs: [
        "A first birthday is a good moment to look back at the Gotcha Day photographs and marvel at how much has changed. Your Golden is not fully grown yet, so keep up the training, keep growth lean, and keep exercise moderate and self-paced. But there is plenty to celebrate.",
      ],
      bullets: ["Chronicle milestone: the first birthday, with a portrait to set beside the Gotcha Day photograph."],
    },
  ],
  sources: [sources.akcGolden],
  library: ["puppy-socialization", "teething-and-mouthing", "exercise-while-growing"],
};
