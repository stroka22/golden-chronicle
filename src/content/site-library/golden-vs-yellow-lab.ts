import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenVsYellowLab: LibraryArticle = {
  slug: "golden-vs-yellow-lab",
  title: "Golden Retriever vs yellow Lab",
  description:
    "A yellow Labrador is a Labrador. The coat, the outline, and the standard are not a Golden’s, and both breeds shed.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["golden-retriever-vs-labrador", "grooming-and-shedding", "how-big-do-goldens-get", "field-and-show-golden-retrievers"],
  sources: [s.akcStandard, s.akcLabradorStandard],
  faqs: [
    {
      question: "Is a yellow Lab a kind of Golden?",
      answer:
        "No. A yellow Labrador Retriever is a Labrador. Color is a coat, not a breed. A Golden Retriever is a different breed with a different standard, including feathering the Labrador standard does not ask for. The longer comparison is the Golden-versus-Labrador article.",
    },
    {
      question: "Which sheds less?",
      answer:
        "This page will not say. Neither standard gives a shedding score. The Labrador standard describes a short, dense, weather-resistant coat. The Golden standard describes a dense, water-repellent coat with a good undercoat and feathering. Both are double coats that shed. Short does not mean hairless.",
    },
    {
      question: "Which is bigger?",
      answer:
        "The AKC Golden standard lists males at 23 to 24 inches and 65 to 75 pounds, females at 21½ to 22½ inches and 55 to 65 pounds. The Labrador standard lists males at 22½ to 24½ inches and about 65 to 80 pounds, females at 21½ to 23½ inches and about 55 to 70 pounds. Labs are allowed a bit more weight and a slightly wider height range. Many pets of both breeds fall outside the show ideal.",
    },
    {
      question: "Which is better with kids?",
      answer:
        "Neither standard is a score. Both use steady, friendly language. Meet adult dogs. The children article is supervision, which does not change because the coat is yellow.",
    },
  ],
  sections: [
    {
      heading: "Yellow is a Labrador color",
      paragraphs: [
        "The search treats “yellow Lab” and “Golden” as near-synonyms. They are not. A yellow Labrador is one color of Labrador Retriever. A Golden Retriever is its own breed. The Golden-versus-Labrador article is the full comparison of outlines, coats, and the limits of what a webpage can say about temperament. This page is the mix-up.",
        "A Golden’s coat, in the AKC standard, has moderate feathering and a natural ruff. A Labrador’s coat is short and dense, without that feathering on the neck, the backs of the legs, the underside, and the tail. If the dog in the photo has a long feathered tail, you are not looking at a Labrador standard. If the coat is short and the outline is blocky, you are not looking at a Golden standard.",
      ],
      links: [
        { href: "/library/golden-retriever-vs-labrador", label: "Golden Retriever vs Labrador Retriever" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
    {
      heading: "The numbers, so the photo is not the only clue",
      paragraphs: [
        "The ranges above are the show ideals. The Golden length, in that standard, is slightly greater than the height, in a ratio of 12 to 11. The Labrador standard wants a short-coupled dog. You do not need to measure a puppy against the fractions. You do need to hear that a Labrador is not a small Golden and a Golden is not a fluffy Labrador.",
        "Both coats are meant to handle water. Only the Golden trails feathering through the sofa. Both shed. The grooming guide is the longer coat. Do not pick the Labrador because someone promised zero hair.",
      ],
      links: [
        { href: "/library/how-big-do-goldens-get", label: "How big do Golden Retrievers get?" },
        { href: "/library/do-goldens-shed", label: "Do Golden Retrievers shed?" },
      ],
    },
    {
      heading: "Choose the breed you can name",
      paragraphs: [
        "Health screening is not optional for either. The parent-test article is the Golden list: hips, elbows, eyes, and heart, on a timetable. A Labrador has a parent club of its own. Do not apply one club’s form to the other dog and call it done.",
        "A mix people call a Goldador has no standard. The Labrador article already says that. If you want a Golden, get a Golden whose parents you can look up. If you want a yellow Labrador, get a Labrador and read that standard. Color is not a shortcut between them.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/field-and-show-golden-retrievers", label: "Field and show Golden Retrievers" },
      ],
    },
  ],
};
