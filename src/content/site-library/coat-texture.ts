import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const coatTexture: LibraryArticle = {
  slug: "coat-texture",
  title: "Coat texture",
  description:
    "What the AKC standard allows as straight or wavy, and why a soft, open coat is not a premium.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "akc-color-standard", "field-and-show-golden-retrievers", "puppy-coat"],
  sources: [s.akcStandard],
  faqs: [
    {
      question: "Does the standard require a wavy coat?",
      answer:
        "No. The AKC standard describes the outer coat as firm and resilient, straight or wavy. Both are in the sentence. A seller who charges more for waves is selling a preference, not a rule.",
    },
    {
      question: "Is a very long coat better?",
      answer:
        "The standard calls excessive length, and a soft, limp coat, very undesirable. Feathering should be moderate, with a natural ruff. More hair is not more Golden.",
    },
    {
      question: "Does texture predict temperament?",
      answer:
        "The standard does not say that. Color does not either. The color-and-temperament article is that claim. Meet the adult dogs. Do not read character off a curl.",
    },
  ],
  sections: [
    {
      heading: "The sentence in the standard",
      paragraphs: [
        "The AKC Golden standard wants a dense, water-repellent coat with a good undercoat. The outer coat is firm and resilient, straight or wavy. Feathering is moderate, with a natural ruff on the neck. Excessive length and a soft, limp coat are very undesirable.",
        "That is one coat, with a range. It is not a menu of “wavy English” and “straight American” as separate breeds. The British-versus-American article is the fashion layer people paste on top.",
      ],
      links: [
        { href: "/library/british-vs-american", label: "British versus American type" },
        { href: "/library/field-and-show-golden-retrievers", label: "Field and show" },
      ],
    },
    {
      heading: "What you live with",
      paragraphs: [
        "Straight or wavy, the coat sheds and mats where it feathers. The grooming article is the weekly brush. A soft, cottony coat mats faster and is still not a reason to shave. The shaving article is the exception a veterinarian might make, not a summer haircut.",
        "A puppy coat is not the adult texture. The puppy-coat article is why the eight-week fluff is a poor predictor.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/puppy-coat", label: "The puppy coat" },
      ],
    },
    {
      heading: "Do not buy a texture",
      paragraphs: [
        "Ask to see the parents’ coats in person if you can. Photographs hide limp hair and hide mats. A contract that promises “the wavy one” is promising a look. Health tests are still hips, elbows, heart, and eyes.",
        "Water-repellent does not mean the dog can be left wet. Dry the feathering after a swim so it does not stay damp against the skin. The ear article is what a constantly wet head can become.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/ear-infections", label: "Ear infections" },
      ],
    },
  ],
};
