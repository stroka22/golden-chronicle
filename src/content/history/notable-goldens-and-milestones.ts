import { sources } from "@/content/sources";
import type { HistoryPage } from "@/content/types";

export const notableGoldensAndMilestones: HistoryPage = {
  slug: "notable-goldens-and-milestones",
  title: "Notable Goldens and milestones",
  summary:
    "A few well-documented firsts and famous Goldens: the first three AKC Obedience Champions, and Liberty, the Golden Retriever who lived in the White House with President Gerald Ford.",
  metaTitle: "Famous Golden Retrievers & Milestones · Golden Chronicle",
  metaDescription:
    "Famous Golden Retrievers and documented milestones: the first three AKC Obedience Champions, and Liberty, who lived in the White House with Gerald Ford.",
  era: "1970s–1980s",
  reviewed: "2026-12-25",
  readingMinutes: 3,
  image: {
    src: "/history/liberty-and-president-ford-1974.jpg",
    alt: "President Gerald R. Ford with his golden retriever Liberty in the Oval Office in 1974.",
    credit: "President Gerald R. Ford with Liberty in the Oval Office, 1974.",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:President_Ford_and_his_golden_retriever_Liberty_-_NARA_-_6829597.jpg",
    sourceLabel: "Wikimedia Commons / NARA",
    license: "Public domain (work of the U.S. federal government, NARA)",
  },
  sections: [
    {
      heading: "The first three Obedience Champions",
      paragraphs: [
        "Golden Retrievers were early stars of American obedience competition. The American Kennel Club records that “The first three dogs of any breed to achieve the AKC Obedience Champion title, first available in July 1977, were all Golden Retrievers. The first (Ch. Moreland’s Golden Tonka) was a bitch, the others were males.”",
        "The Obedience Champion title (OTCh) was first offered in 1977, and the very first dogs of any breed to earn it were Goldens — a small, well-documented piece of breed history that speaks to the Golden’s trainability and eagerness to please.",
      ],
    },
    {
      heading: "A Golden in the White House",
      paragraphs: [
        "The best-known Golden Retriever in American public life was Liberty, the presidential pet of Gerald and Betty Ford. The Gerald R. Ford Presidential Library records that President Ford “acquired his golden retriever in October 1974,” an eight-month-old puppy who had been named Streaker and was renamed Liberty. (Her registered name was Honor’s Foxfire Liberty Hume, per Wikipedia.)",
        "Liberty became a familiar face at the White House, photographed in the Oval Office, on the South Lawn, and swimming at Camp David. On September 14, 1975, she whelped a litter of nine puppies on the third floor of the White House, with Betty and Susan Ford, a veterinarian, and her trainer present. The Fords kept a female puppy, Misty, and one pup went to the Leader Dog School for the Blind to be trained as a guide dog. The Ford Library also recounts the night a very pregnant Liberty and the President were briefly locked in a White House stairwell.",
        "Liberty’s story is unusually well documented because the Ford Presidential Library and the White House Historical Association both preserve it, drawn from President Ford’s memoir A Time to Heal and Mrs. Ford’s The Times of My Life.",
        "These stories are here because they are documented. A famous Golden is not a template for temperament or health, and a White House dog does not change what an ordinary Golden needs at home.",
      ],
    },
  ],
  sources: [sources.akcGolden, sources.fordLibraryPets, sources.whhaLiberty, sources.wikipediaLiberty],
  links: [
    {
      href: "/history/origins-in-the-scottish-highlands",
      label: "Origins in the Scottish Highlands",
      description: "Where every Golden’s story, Liberty’s included, ultimately begins.",
    },
    {
      href: "/knowledge",
      label: "The Golden Knowledge Library",
      description: "How to train, care for, and live with a Golden today.",
    },
  ],
};
