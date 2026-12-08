import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const akcColorStandard: LibraryArticle = {
  slug: "akc-color-standard",
  title: "The AKC Golden color standard, in plain language",
  description:
    "What the AKC standard actually says about golden shades, pale and dark coats, and white, and what those words do not mean for health.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["english-cream-golden-retrievers", "white-markings", "color-and-temperament", "british-vs-american"],
  sources: [s.akcStandard, s.grcaCoat],
  faqs: [
    {
      question: "What color does the AKC want?",
      answer:
        "A rich, lustrous golden of various shades. Feathering may be lighter than the rest of the coat. A predominant body color that is extremely pale or extremely dark is undesirable. That word is not “disqualification.” The standard’s height disqualification is more than an inch off the ideal. A very pale or very dark dog can still be shown.",
    },
    {
      question: "Is cream allowed?",
      answer:
        "The AKC text does not list cream as a separate variety, and it calls an extremely pale body color undesirable. The English Cream article is the marketing layer on top of that sentence. Other countries’ standards draw the cream line differently. A pale dog is still a Golden Retriever.",
    },
    {
      question: "Are white markings a fault?",
      answer:
        "The standard says white markings, other than a few white hairs on the chest, are penalized according to how extensive they are. Greying from age is excepted. Light shadings are not the same thing as white markings. The white-markings article is that distinction.",
    },
    {
      question: "Does color predict health or temperament?",
      answer:
        "GRCA’s coat-color review says none of the retriever coat colors influence health, soundness, or purpose. The color-and-temperament article is that claim. Do not buy a shade because an ad said it was calmer or sturdier.",
    },
  ],
  sections: [
    {
      heading: "One sentence, often skipped",
      paragraphs: [
        "The AKC standard, which GRCA hosts, says the Golden’s color is a rich, lustrous golden of various shades. Feathering may be lighter than the rest of the coat. Then the sentence ads skip: a predominant body color that is either extremely pale or extremely dark is undesirable. A light puppy whose color shows promise of deepening may be given some latitude. A noticeable area of black or other off-color hair is a serious fault.",
        "“Undesirable” and “serious fault” are ring language. They are not a statement that the dog is unhealthy, and they are not a disqualification in the height sense. The English Cream article walks through how the Kennel Club and the Canadian standard word the same coat differently. This page is only the AKC wording, in plain language.",
      ],
      links: [
        { href: "/library/english-cream-golden-retrievers", label: "English Cream Golden Retrievers" },
        { href: "/library/british-vs-american", label: "British, American, and the words that are not breeds" },
      ],
    },
    {
      heading: "Shade is not a variety",
      paragraphs: [
        "There is one AKC Golden Retriever. Cream, gold, and dark gold are not separate breeds in that standard. GRCA’s coat-color review says a litter can contain many shades, and that color does not sort health or purpose. If a listing sells “rare white” or “the dark field color” as a type, you are being sold a caption.",
        "Meet the dog in daylight. Photos warm the coat. Ask to see the parents. A pale puppy can darken, which is the latitude sentence. A promise that it will become a specific gold is not in the standard.",
      ],
      links: [
        { href: "/library/color-and-temperament", label: "Coat color does not predict temperament" },
        { href: "/library/field-and-show-golden-retrievers", label: "Field-bred and show-bred Golden Retrievers" },
      ],
    },
    {
      heading: "What to ask instead of the shade",
      paragraphs: [
        "Hips, elbows, eyes, and heart on the parents, at the ages the parent-test article lists. Temperament you can see in the adult dogs. A coat you can live with when it sheds, which every legal shade does. The grooming article does not change because the dog is pale or dark. Pale fur shows dirt. It does not need a whitening shampoo.",
        "White on the chest beyond a few hairs, and white that is actually a marking rather than a light gold shading, is the white-markings article. Read that before you reject a puppy for a pale feather or accept one with a white collar the standard penalizes.",
      ],
      links: [
        { href: "/library/white-markings", label: "White markings" },
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
  ],
};
