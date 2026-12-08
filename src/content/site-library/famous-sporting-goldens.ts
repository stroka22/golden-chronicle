import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const famousSportingGoldens: LibraryArticle = {
  slug: "famous-sporting-goldens",
  title: "Famous Goldens in sport",
  description:
    "The one AKC obedience fact this site will repeat, and why a kennel name is not a list of champions.",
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
        "The AKC’s Golden Retriever breed page says the Obedience Champion title was first available in July 1977, and that the first three dogs of any breed to earn it were Golden Retrievers. The first was a bitch, Ch. Moreland’s Golden Tonka. The other two were males. The history page is that sentence in context. This page will not add names the AKC page does not give.",
    },
    {
      question: "Does a famous sporting dog mean the puppy will trial?",
      answer:
        "No. A title is on one dog. The hunt-test article is how retriever tests work. The field-and-show article is why “field line” is a breeding emphasis, not a second breed, and not a guarantee.",
    },
    {
      question: "Is Liberty a sporting Golden?",
      answer:
        "She is the documented White House dog. One puppy from her 1975 litter went to a guide-dog school. That is not a field-trial record. The Liberty article is the library account.",
    },
  ],
  sections: [
    {
      heading: "One documented first",
      paragraphs: [
        "People ask for the famous sporting Goldens as if a webpage could list every field-trial winner. This site will not build that list from memory. The fact the AKC breed page states, and the history article already quotes, is the obedience one: when the Obedience Champion title became available in July 1977, the first three dogs of any breed to earn it were Golden Retrievers, the first of them Ch. Moreland’s Golden Tonka.",
        "That is a small, checkable piece of trainability. It is not a ranking of today’s trial dogs.",
      ],
      links: [
        { href: "/history/notable-goldens-and-milestones", label: "Notable Goldens" },
        { href: "/library/obedience", label: "Obedience" },
      ],
    },
    {
      heading: "The sports that exist now",
      paragraphs: [
        "Retriever hunt tests and field trials are the gundog sports the hunt-test article describes. Agility, rally, tracking, and trick titles are separate. A Golden can do any of them. None of those pages is a hall of fame.",
        "If a seller names a champion in the pedigree, ask to see the title in the registry, then ask for hips, elbows, heart, and eyes. A famous name does not perform the clearances.",
      ],
      links: [
        { href: "/library/hunt-tests", label: "Hunt tests" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
    {
      heading: "What not to collect",
      paragraphs: [
        "Do not treat a social-media sporting dog as a stud fact. Do not pay extra because an ad says “national field blood” without a dog you can look up. The field-and-show article is how to ask what the parents have actually done.",
        "Liberty’s story is public life, not a stake. Keep those articles apart.",
      ],
      links: [{ href: "/library/field-and-show-golden-retrievers", label: "Field and show" }],
    },
  ],
};
