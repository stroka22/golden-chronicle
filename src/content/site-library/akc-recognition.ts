import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const akcRecognition: LibraryArticle = {
  slug: "akc-recognition",
  title: "When the AKC recognized the Golden Retriever",
  description:
    "The year on the AKC’s breed page, the first registration it records, and why an older date in a forum is not a second fact.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["akc-registration", "what-a-parent-club-does", "golden-retriever-foundation", "field-and-show-golden-retrievers"],
  sources: [s.akcGolden],
  faqs: [
    {
      question: "What year does the AKC give?",
      answer:
        "The AKC’s Golden Retriever breed page says the breed was recognized in 1925, and that the first AKC registration of a Golden Retriever was in November 1925. If an older article says 1932, that is a different account. This page follows the AKC page that is live now.",
    },
    {
      question: "Is recognition the same as the parent club?",
      answer:
        "No. The same AKC page says the Golden Retriever Club of America was founded in 1938 and is the parent club. Recognition let the dogs be registered. The club is who stewards the standard and the code of ethics.",
    },
    {
      question: "Does 1925 make a puppy well bred?",
      answer:
        "No. A registration date for the breed is not a hip, elbow, heart, or eye result on the parents. The clearance articles are that stack.",
    },
  ],
  sections: [
    {
      heading: "1925, on the AKC’s own page",
      paragraphs: [
        "The American Kennel Club’s breed page says the Golden Retriever was recognized as a breed in 1925, and that the first registration was in November of that year. The arrival history on this site notes that some older accounts, including an earlier club article, gave 1932. When those sentences disagree, use the AKC page you can open today, and say that the older number exists.",
        "Canada’s date is a Canadian Kennel Club question. The history page records it. This article will not fold that year into the AKC sentence.",
      ],
      links: [{ href: "/history/arrival-in-north-america", label: "Arrival in North America" }],
    },
    {
      heading: "The parent club came later",
      paragraphs: [
        "The AKC says the Golden Retriever Club of America, founded in 1938, is the official parent club. An older club history has said 1939. The AKC’s current materials say 1938. The club page on this site is what a parent club does now: the standard, the code, education, and rescue affiliation.",
        "Papers on a puppy are the registration article. They are not the 1925 event.",
      ],
      links: [
        { href: "/history/the-golden-retriever-club-of-america", label: "The Golden Retriever Club of America" },
        { href: "/library/akc-registration", label: "AKC registration" },
      ],
    },
    {
      heading: "A year is not a health test",
      paragraphs: [
        "Nothing about 1925 screens a litter. Hips, elbows, heart, and eyes are still the questions in the GRCA code. A seller who leads with the recognition year and will not show results has told you which sentence they prefer.",
        "The foundation article is the separate organization that funds research and rescue. It is not the AKC, and it is not the 1925 registration.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/golden-retriever-foundation", label: "The Golden Retriever Foundation" },
      ],
    },
  ],
};
