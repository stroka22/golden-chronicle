import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenVsChessie: LibraryArticle = {
  slug: "golden-vs-chessie",
  title: "Golden Retriever vs Chesapeake Bay Retriever",
  description:
    "Two AKC retrievers with two standards. Which Golden numbers this page will quote, and which Chessie numbers it will not invent.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["golden-retriever-vs-labrador", "field-and-show-golden-retrievers", "grooming-and-shedding", "parent-health-tests"],
  sources: [s.akcStandard, s.akcChessie, s.akcRightForYou],
  faqs: [
    {
      question: "Is a Chessie a brown Golden?",
      answer:
        "No. The AKC lists the Chesapeake Bay Retriever as its own breed. A Golden is not a color of Chessie, and a Chessie is not a dark Golden. Read that breed’s standard for coat, size, and color.",
    },
    {
      question: "Which is bigger?",
      answer:
        "This page will not print a Chessie height or weight it has not taken from the current standard. The Golden standard lists males at 23 to 24 inches and 65 to 75 pounds, females at 21½ to 22½ inches and 55 to 65 pounds. The AKC’s “right for you” article puts most pet Goldens around 55 to 75 pounds.",
    },
    {
      question: "Do they need the same health tests?",
      answer:
        "No. GRCA’s list for Golden parents is hips, elbows, heart, and eyes. A Chessie buyer should read that parent club’s list. Do not copy one retriever’s clearances onto the other.",
    },
  ],
  sections: [
    {
      heading: "Two retrievers",
      paragraphs: [
        "Both breeds were developed to retrieve, and both are AKC breeds with their own standards. That is the comparison that holds. Coat and outline are why a stranger can tell them apart, and those details belong in each standard. This site will not paraphrase a Chessie standard from memory.",
        "The Golden standard asks for a dense, water-repellent coat with feathering, a rich golden color, and a kindly hunting dog shown in working condition. The grooming article is how a household lives with the feathering.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming a Golden" },
        { href: "/library/golden-retriever-vs-labrador", label: "Golden vs Labrador" },
      ],
    },
    {
      heading: "Do not shop a color",
      paragraphs: [
        "A brown retriever is not a Golden with a different shampoo. The Golden color standard is a range of gold, and a noticeable area of black or off-color hair is a serious fault in that standard. It does not describe a Chessie.",
        "Exercise is still a retriever’s week. The exercise article is the Golden version, including growth plates. Do not jog a puppy of either breed because the adult job sounds athletic.",
      ],
      links: [{ href: "/library/exercise-needs", label: "Exercise needs" }],
    },
    {
      heading: "Clearances stay with the club",
      paragraphs: [
        "Ask each breeder for the tests their parent club publishes, on dogs you can look up. A Golden litter without hips, elbows, heart, and eyes is an untested Golden litter even if the seller mentions another retriever in the same sentence.",
        "Lifespan comparisons need a sourced figure for both breeds. This page has the AKC’s typical Golden range of about 10 to 12 years. It will not invent a Chessie number beside it.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/golden-retriever-lifespan", label: "Golden lifespan" },
      ],
    },
  ],
};
