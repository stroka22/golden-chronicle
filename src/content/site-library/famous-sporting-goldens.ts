import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const famousSportingGoldens: LibraryArticle = {
  slug: "famous-sporting-goldens",
  title: "Famous Goldens in sport",
  description:
    "The AKC record of the first three Obedience Champions, and why a famous name in a pedigree is not a health clearance.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["obedience", "hunt-tests", "field-and-show-golden-retrievers", "liberty-the-white-house-golden"],
  sources: [s.akcGolden],
  faqs: [
    {
      question: "Who were the first obedience champions?",
      answer:
        "The AKC Golden Retriever breed page says the Obedience Champion title was first available in July 1977, and that the first three dogs of any breed to earn it were Golden Retrievers. The first was a bitch, Ch. Moreland’s Golden Tonka. The other two were males. The notable-Goldens history page quotes that sentence. This page does not add names the AKC page does not give.",
    },
    {
      question: "Does a champion in the pedigree mean the puppy will trial?",
      answer:
        "No. A title belongs to one dog. Hunt tests and field trials are described in the hunt-test article. “Field line” in the field-and-show article is what a breeder has been selecting for, not a second breed and not a promise about this puppy.",
    },
    {
      question: "Is Liberty a field-trial Golden?",
      answer:
        "No. She is the Ford White House dog. One puppy from her 1975 litter went to a guide-dog school. That placement is not a field-trial record. The Liberty article is the library account.",
    },
  ],
  sections: [
    {
      heading: "The obedience record",
      paragraphs: [
        "The AKC breed page states that when the Obedience Champion title became available in July 1977, the first three dogs of any breed to earn it were Golden Retrievers. The first was Ch. Moreland’s Golden Tonka. The history page on notable Goldens is the longer quotation.",
        "That record is about three dogs in 1977. It is not a ranking of dogs trialing now, and it is not a list of field-trial winners. This page does not supply names the AKC page does not.",
      ],
      links: [
        { href: "/history/notable-goldens-and-milestones", label: "Notable Goldens" },
        { href: "/library/obedience", label: "Obedience" },
      ],
    },
    {
      heading: "Where the work is scored now",
      paragraphs: [
        "Retriever hunt tests award a qualifying score when a dog meets the standard for that level. Field trials place dogs against one another. The hunt-test article has the ages, the title counts, and the live-bird rule at Senior and Master. Agility, rally, tracking, and trick titles are different events, each with its own article.",
        "If a seller names a champion in the pedigree, look the title up in the registry, then ask for hips, elbows, heart, and eyes. The parent-test article is that list. A famous name does not take the radiographs.",
      ],
      links: [
        { href: "/library/hunt-tests", label: "Hunt tests" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
    {
      heading: "Public life is a different record",
      paragraphs: [
        "An ad that says “national field blood” needs a dog you can look up. The field-and-show article is how to ask what the parents have done, in the ring or on a trial, and why color is not that split.",
        "Liberty’s record is the Ford Library, not a stake. The Liberty article keeps that story separate from sport.",
      ],
      links: [
        { href: "/library/field-and-show-golden-retrievers", label: "Field and show" },
        { href: "/library/liberty-the-white-house-golden", label: "Liberty" },
      ],
    },
  ],
};
