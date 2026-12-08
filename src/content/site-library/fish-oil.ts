import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const fishOil: LibraryArticle = {
  slug: "fish-oil",
  title: "Fish oil",
  description:
    "Why a bottle is a veterinary question, not a coat trick, and why this page will not print a dose.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["supplements", "kidney-disease", "food-allergy-vs-environmental", "large-breed-puppy-food"],
  sources: [s.wsavaNutritionFaq, s.akcLargeBreedFood],
  faqs: [
    {
      question: "Should I add fish oil for a shiny coat?",
      answer:
        "Not on your own. A complete diet is already the coat’s nutrition. The AKC large-breed food guidance treats extra supplements on top of a complete diet as something to clear with a veterinarian, especially in a growing puppy. A dull coat is also an excuse to skip the brush. The grooming article comes first.",
    },
    {
      question: "What dose should a Golden get?",
      answer:
        "This page will not print one. Dose depends on the product, the dog, and the reason a veterinarian had. A pump from a human bottle is not a plan.",
    },
    {
      question: "Did a kidney or joint article tell me to start it?",
      answer:
        "No. The kidney article says not to add fish oil because a list mentioned it. The same rule applies to joints, itch, and heart. If your veterinarian wants it for this dog, they will say so after they have seen the dog.",
    },
  ],
  sections: [
    {
      heading: "A supplement is not a food group",
      paragraphs: [
        "WSAVA’s nutrition materials count supplements as treats. They can unbalance a diet or add weight, and the supplements article is the ceiling they describe. A second bottle is not a second opinion.",
        "Fish oil is the bottle people add for coat, itch, joints, and kidneys because a list somewhere included it. Those are different diseases. One pump does not treat all of them.",
      ],
      links: [{ href: "/library/supplements", label: "Supplements" }],
    },
    {
      heading: "Ask before a puppy, a senior, or a sick dog",
      paragraphs: [
        "The AKC large-breed food article says extra calcium, vitamin D, or a growth supplement on a complete diet should be cleared with a veterinarian, especially while a puppy is growing fast. Fish oil is in that family of “someone said to add it.” Bring the bottle to the visit if you already bought it. Do not start it the week of a surgery because a forum said it thins or thickens blood. This page will not take a side that the clinic has not taken for this dog.",
        "Itch still needs the allergy article. A food trial is a veterinarian’s diet, not an oil on top of the current food.",
      ],
      links: [
        { href: "/library/food-allergy-vs-environmental", label: "Food versus environmental allergy" },
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
      ],
    },
    {
      heading: "No brand, no pump count",
      paragraphs: [
        "Products differ in how much is in a pump and in what else is in the liquid. A page that prints one teaspoon for every Golden is inventing a patient. Yours has a weight, a diet, and maybe a disease.",
        "If the coat is dull, rule out the bath, the brush, and the ears before you shop. The smell article is the odor version of the same idea.",
      ],
      links: [{ href: "/library/do-goldens-smell", label: "Do Goldens smell?" }],
    },
  ],
};
