import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenVsFlatCoated: LibraryArticle = {
  slug: "golden-vs-flat-coated",
  title: "Golden Retriever vs Flat-Coated Retriever",
  description:
    "Why the two breeds shared a show name in 1908, and why they are separate breeds with separate standards now.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["golden-retriever-vs-labrador", "field-and-show-golden-retrievers", "grooming-and-shedding", "parent-health-tests"],
  sources: [s.akcGolden, s.akcStandard, s.akcFlatCoat],
  faqs: [
    {
      question: "Were Goldens once Flat-Coats?",
      answer:
        "The AKC records that Golden Retrievers were first shown in England at the Crystal Palace show in 1908, listed as Flat Coats (Golden). At that stage they were treated as a color variety. They are a separate breed now. The history page is the longer account.",
    },
    {
      question: "Which is bigger?",
      answer:
        "This page will not copy a Flat-Coat height or weight it has not taken from that breed’s current standard. The Golden standard lists males at 23 to 24 inches and 65 to 75 pounds, females at 21½ to 22½ inches and 55 to 65 pounds. Read the Flat-Coated Retriever standard for the other column.",
    },
    {
      question: "Do they need the same health tests?",
      answer:
        "No. GRCA’s list for Golden parents is hips, elbows, heart, and eyes. A Flat-Coat buyer should read that parent club’s list. Do not copy one breed’s cancer story onto the other because both are retrievers.",
    },
  ],
  sections: [
    {
      heading: "A shared show name, then a split",
      paragraphs: [
        "The American Kennel Club’s Golden Retriever breed page records that the dogs were first shown in England in 1908 as Flat Coats (Golden). That is history. It is not a reason to treat a Flat-Coated Retriever as a dark Golden, or a Golden as a light Flat-Coat. Each breed has its own standard.",
        "The Golden standard describes a symmetrical, powerful, active dog with a kindly expression, primarily a hunting dog, shown in hard working condition, in a rich golden coat. Feathering and a dense undercoat are part of that picture. The grooming article is how a household lives with it.",
      ],
      links: [
        { href: "/history/recognition-in-britain", label: "Recognition in Britain" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
    {
      heading: "Read the other standard",
      paragraphs: [
        "The AKC publishes a Flat-Coated Retriever page and a standard. Size, coat, and color belong in that document. This site will not invent them, and it will not rank which breed sheds more, lives longer, or is “calmer.” Those rankings are how ads get written.",
        "Both are retrievers. Both need exercise, training, and a job for the mouth. A pet home does not have to hunt. It does have to meet the exercise article’s limits, including growth plates in a puppy.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs" },
        { href: "/library/golden-retriever-vs-labrador", label: "Golden vs Labrador" },
      ],
    },
    {
      heading: "Health tests stay with the breed",
      paragraphs: [
        "Parent clearances are a club’s list, not a retriever list. For a Golden litter, the GRCA code is hips, elbows, a heart exam, and an eye exam, on the schedule in the parent-test article. Ask a Flat-Coat breeder for that breed’s list and for results you can look up.",
        "Color is not a health test in either breed. The Golden coat article is why a shade does not predict temperament or lifespan.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/color-and-temperament", label: "Color and temperament" },
      ],
    },
  ],
};
