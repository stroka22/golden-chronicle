import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenVsLabradoodle: LibraryArticle = {
  slug: "golden-vs-labradoodle",
  title: "Golden Retriever vs Labradoodle",
  description:
    "A Labradoodle is a Labrador–Poodle cross, not a Golden. The coat is not a promise, and hypoallergenic is not a finding.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["golden-retriever-vs-goldendoodle", "golden-retriever-vs-labrador", "are-goldens-hypoallergenic", "grooming-and-shedding"],
  sources: [s.akcHypoallergenic, s.jaciAllergen, s.akcStandard, s.akcLabradorStandard],
  faqs: [
    {
      question: "Is a Labradoodle a Golden mix?",
      answer:
        "No. The name means a Labrador Retriever crossed with a Poodle. A Goldendoodle is a Golden crossed with a Poodle. They are different crosses. Neither is a breed with an AKC parent club the way a Golden Retriever is. The Goldendoodle article is the Golden cross. This page is the Labrador cross people confuse with it.",
    },
    {
      question: "Are Labradoodles hypoallergenic?",
      answer:
        "The AKC says there is no completely hypoallergenic dog, and that mixed breeds marketed that way are marketing. A 2012 Journal of Allergy and Clinical Immunology paper measured Can f 1 in Labradoodles, Poodles, and other dogs, and the authors’ conclusion, as the doodle article already states, did not justify calling breeds hypoallergenic. That study is not a measurement of the puppy you are visiting.",
    },
    {
      question: "Which is bigger?",
      answer:
        "A Golden in the AKC standard is males 23 to 24 inches and 65 to 75 pounds, females 21½ to 22½ inches and 55 to 65. A Labrador standard male is about 65 to 80 pounds, female about 55 to 70. A Labradoodle has no standard. Size is whatever the parents produced. Ask to see the adults. Do not trust a chart.",
    },
    {
      question: "Which sheds less?",
      answer:
        "A Golden has a double coat that sheds, which the grooming article describes. A Labrador’s coat is short and also sheds. A Labradoodle’s coat is not predictable from the name. Some look woolly, some shed, some need clipping. “Low shed” on an ad is a hope. Meet the parents’ coats.",
    },
  ],
  sections: [
    {
      heading: "Three animals, two of them crosses",
      paragraphs: [
        "A Golden Retriever is a breed with a standard: a dense, water-repellent double coat, feathering, and a size range you can read. A Labrador is a different breed with a short, dense coat and its own standard. A Labradoodle is a cross between a Labrador and a Poodle. A Goldendoodle is a cross between a Golden and a Poodle. The doodle article explains why AKC and breed clubs do not treat the Golden cross as a breed, and why the hypoallergenic claim does not hold. The same limit applies to the Labrador cross.",
        "If you want a Golden, get a Golden whose parents you can look up. If you want a Labrador, get a Labrador. If you want a Labradoodle, go in knowing the coat and the size are a gamble and that both parents need health records you can see.",
      ],
      links: [
        { href: "/library/golden-retriever-vs-goldendoodle", label: "Golden Retriever vs Goldendoodle" },
        { href: "/library/golden-retriever-vs-labrador", label: "Golden Retriever vs Labrador Retriever" },
      ],
    },
    {
      heading: "The allergy word",
      paragraphs: [
        "The AKC’s article on hypoallergenic dogs says there is no completely hypoallergenic dog, and that allergy can be to dander and saliva, not only to hair on the floor. The 2012 allergen study included Labradoodles and Poodles. It did not give those coats a pass. Use it as a warning about the label. Do not use it as a test of one puppy.",
        "A Golden sheds. That is certain enough to plan a house around. A Labradoodle might shed less or might not. Spend time with adult dogs of the cross you are buying, with the allergic person in the room, before you rely on a listing.",
      ],
      links: [
        { href: "/library/are-goldens-hypoallergenic", label: "Are Golden Retrievers hypoallergenic?" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
    {
      heading: "Health papers still have to match the parents",
      paragraphs: [
        "A Golden’s parents should have the hips, elbows, eyes, and heart in the parent-test article. A Labrador’s parents have their own club’s list. A cross needs both sides, and still has no standard that makes the puppy predictable. A “doodle” contract that will not show you either parent is the choosing article’s poor path.",
        "Energy, barking, and size will be individual. The Golden energy article does not transfer to a cross as a score. Meet the dogs. Do not buy a coat type to solve a breed you have not actually chosen.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
      ],
    },
  ],
};
