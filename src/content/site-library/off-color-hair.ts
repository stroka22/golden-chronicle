import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const offColorHair: LibraryArticle = {
  slug: "off-color-hair",
  title: "Black spots and off-color hair",
  description:
    "The AKC standard’s serious-fault sentence for black or off-color hair, and why a dark gold body is a different line.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["akc-color-standard", "dark-goldens", "white-markings", "color-and-temperament"],
  sources: [s.akcStandard, s.grcaCoat],
  faqs: [
    {
      question: "Is a black patch a disqualification?",
      answer:
        "The AKC standard calls a noticeable area of black or other off-color hair a serious fault. The height disqualification is a different sentence: more than an inch off the ideal. Serious fault is not the same word as disqualification. A dark gold body, called undesirable if it is extremely dark, is also not the black-patch sentence.",
    },
    {
      question: "Does a black spot mean the dog is unhealthy?",
      answer:
        "GRCA’s coat-color review says retriever coat colors do not influence health, soundness, or purpose. A fault in the ring is not a diagnosis. It is also not a reason to pay extra, as if the spot were rare and therefore better.",
    },
    {
      question: "What about a few black hairs?",
      answer:
        "The standard says a noticeable area. This page will not invent a hair count. If you are buying, look at the coat in daylight and ask. If you already live with the dog, the spot does not change feeding, exercise, or vet care.",
    },
  ],
  sections: [
    {
      heading: "Three different sentences",
      paragraphs: [
        "The AKC standard wants a rich, lustrous golden of various shades. A predominant body color that is extremely pale or extremely dark is undesirable. A noticeable area of black or other off-color hair is a serious fault. White markings are penalized by extent, with a few white chest hairs allowed, and greying from age excepted.",
        "People collapse those into “bad color.” They are not the same consequence. The color-standard article keeps them apart. This page is only the black and off-color line.",
      ],
      links: [{ href: "/library/akc-color-standard", label: "The color standard" }],
    },
    {
      heading: "Not a health test, not a surcharge",
      paragraphs: [
        "GRCA’s coat review says color does not influence health, soundness, or purpose. A puppy with a black patch is not sicker, and not sturdier, because of the patch. The temperament article is why you also cannot read character off it.",
        "A seller who prices the “rare black spot” is using the fault as a luxury. Ask for hips, elbows, heart, and eyes instead.",
      ],
      links: [
        { href: "/library/color-and-temperament", label: "Color and temperament" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
    {
      heading: "Dark gold is the other article",
      paragraphs: [
        "An extremely dark golden body is the undesirable sentence, not the serious-fault sentence. The dark-Goldens article is that distinction, including why setter red is a marketing name. Do not call a deep gold coat “off-color hair” and do not call a black patch “just dark.”",
        "If the patch appeared suddenly on an adult, with irritation or hair loss around it, that is a skin question for the clinic. A birthmark you have always seen is not that visit.",
      ],
      links: [{ href: "/library/dark-goldens", label: "Dark Goldens" }],
    },
  ],
};
