import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whiteMarkings: LibraryArticle = {
  slug: "white-markings",
  title: "White markings on a Golden",
  description:
    "What the AKC standard penalizes as white, what it allows on the chest, and why a light feather is not the same mark.",
  metaTitle: "Can Golden Retrievers Have White Markings? · Golden Chronicle",
  metaDescription:
    "Can Golden Retrievers have white markings? What the AKC standard penalizes as white, the small chest mark it allows, and why light feathering is different.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["akc-color-standard", "english-cream-golden-retrievers", "color-and-temperament", "grooming-and-shedding"],
  sources: [s.akcStandard],
  faqs: [
    {
      question: "Is a white chest allowed?",
      answer:
        "A few white hairs on the chest are the exception the AKC standard names. White markings beyond that are penalized according to how extensive they are. Greying from age is excepted. A blaze, a white collar, or white feet are not “a few hairs.”",
    },
    {
      question: "Are pale feathers white markings?",
      answer:
        "The standard says light shadings are not the same thing as white markings, and that feathering may be lighter than the rest of the coat. A gold dog with lighter furnishings is ordinary. A white sock is a marking. Look in daylight, not in a flash photo.",
    },
    {
      question: "Does white mean the dog is unhealthy or poorly bred?",
      answer:
        "The standard’s penalty is about the ring, scaled to how much white there is. It is not a disease. GRCA’s coat-color review, used on the color pages, says coat color does not influence health, soundness, or purpose. Clearances are still the parent-test article. A perfect chest does not replace them, and a few white hairs do not erase them.",
    },
    {
      question: "Will the white spread?",
      answer:
        "This page will not promise a change. Age greying is the exception the standard already names. A puppy’s mismarks do not usually “fade into gold” because you hope so. Ask the breeder what the parents’ markings were, and look at the puppy in person.",
    },
  ],
  sections: [
    {
      heading: "The chest exception is small",
      paragraphs: [
        "The AKC Golden standard says white markings, other than a few white hairs on the chest, are penalized according to their extent. That is the whole rule in one line. “A few white hairs” is not a white neck, a white tail tip, or a stripe up the face. Extent is why a judge’s penalty is not the same for every white hair.",
        "The color-standard article is the rest of the coat language: rich golden of various shades, extremely pale or extremely dark body color undesirable, black or off-color hair a serious fault. White is this separate sentence. Do not mix a pale gold body into the white-marking penalty, and do not mix a white foot into “he’s just light.”",
      ],
      links: [
        { href: "/library/akc-color-standard", label: "The AKC Golden color standard, in plain language" },
        { href: "/library/english-cream-golden-retrievers", label: "English Cream Golden Retrievers" },
      ],
    },
    {
      heading: "Light shading is not a mismark",
      paragraphs: [
        "The standard says light shadings are not to be confused with white markings, and that feathering may be lighter than the body. The backs of the legs, the underline, and the tail can look pale next to a richer back and still be shading. A photograph with a flash makes this worse. Look at the dog outside.",
        "Age can grey the coat. The standard excepts that greying. A senior who lightens is not developing white markings in the puppy sense. The senior-care article is the health list that actually changes with age. Color is not that list.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/color-and-temperament", label: "Coat color does not predict temperament" },
      ],
    },
    {
      heading: "Do not buy or reject on the chest alone",
      paragraphs: [
        "A show home may care about extent. A pet home should care that the dog is a Golden with a double coat, parents you can look up, and a temperament you have met. A listing that hides white in every photo is a reason to ask for a video. A listing that charges more for “no white” is selling a ring preference as if it were quality.",
        "Health questions do not change. Hips, elbows, eyes, and heart are the parent-test article. A clean chest on an untested litter is not a find.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/breeder-visit-questions", label: "Questions to ask a Golden breeder" },
      ],
    },
  ],
};
