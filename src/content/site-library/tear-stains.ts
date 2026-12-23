import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const tearStains: LibraryArticle = {
  slug: "tear-stains",
  title: "Tear stains",
  description:
    "A brown track under the eye is not a coat fault and not a bleach project. When to call instead.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["white-markings", "deskunking", "common-poisons", "grooming-and-shedding"],
  sources: [s.avmaFirstAid, s.akcStandard],
  faqs: [
    {
      question: "Can I bleach a tear stain?",
      answer:
        "No. The poisons page, citing the AVMA first-aid brochure, says not to start hydrogen peroxide or a home remedy. A brown streak under the eye is not a reason to make an exception. Do not use a human acne wash either.",
    },
    {
      question: "Is the stain a white marking?",
      answer:
        "No. The AKC standard penalizes white markings, with a few white chest hairs allowed, and excepts greying from age. A rust-colored track from tears is not that sentence. The white-markings article is the coat rule.",
    },
    {
      question: "When is it a veterinary problem?",
      answer:
        "When the eye is red, the dog squints, the discharge changes, or the face is swollen. A long-standing light stain on a pale face, with a comfortable eye, is a grooming fact. A new painful eye is a same-day call.",
    },
  ],
  sections: [
    {
      heading: "A stain is not a diagnosis",
      paragraphs: [
        "Light-faced Goldens often show a brown track under the eye where tears run. People call it a tear stain. This page will not name a pigment, a product, or a dose. The useful split is whether the eye itself is comfortable.",
        "Comfortable means open, not squinting, not newly goopy, and not a face the dog will not let you touch. If that is not the picture, call. Do not shop first.",
      ],
    },
    {
      heading: "Do not chemistry the face",
      paragraphs: [
        "The AVMA first-aid guidance used on the poisons page says not to start hydrogen peroxide, milk, or a home remedy, and not to induce vomiting unless a veterinarian or a poison line tells you to. Peroxide shows up in stain recipes the same way it shows up in skunk recipes. Both are refused here.",
        "Wipe dried debris with a damp cloth if the dog allows it, and stop if it hurts. The grooming article is the bath and the brush. It is not a facial bleach.",
      ],
      links: [
        { href: "/library/golden-retriever-nose-turning-pink", label: "Golden Retriever nose turning pink" },
        { href: "/library/common-poisons", label: "Poisons" },
        { href: "/library/deskunking", label: "Skunks and mud" },
      ],
    },
    {
      heading: "Color rules are a different page",
      paragraphs: [
        "A buyer who is shown a puppy with a wet brown eye track is not being shown a mismark. The standard’s white-marking penalty is about white hair. The color article is the rest of the coat.",
        "If you already live with the dog, a stain does not change food, exercise, or clearances. A sudden change in the eye does.",
      ],
      links: [{ href: "/library/white-markings", label: "White markings" }],
    },
  ],
};
