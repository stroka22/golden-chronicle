import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyGrowthCalories: LibraryArticle = {
  slug: "puppy-growth-calories",
  title: "Puppy growth and calories",
  description:
    "Why a Golden puppy’s calories are a body-condition question, not a chart, and what the AKC says about extra calcium.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["large-breed-puppy-food", "body-condition-score", "stairs-and-growth-plates", "feeding-by-life-stage"],
  sources: [s.akcLargeBreed, s.akcLargeBreedFood, s.akcPuppyExercise],
  faqs: [
    {
      question: "How many calories should my puppy eat?",
      answer:
        "This page will not print a number. The bag’s feeding guide is a start. The veterinarian adjusts it from body condition, not from a blog chart of pounds times a constant.",
    },
    {
      question: "Should I add calcium for growing bones?",
      answer:
        "Not unless your veterinarian tells you to. The AKC large-breed food guidance says extra calcium, vitamin D, or a growth supplement on top of a complete diet is something to clear with a vet, especially in a rapidly growing puppy.",
    },
    {
      question: "Is a chubby puppy healthier?",
      answer:
        "No. Extra weight on open growth plates is a load those plates were not built for. Ribs should be easy to feel. The weight article shows how to check.",
    },
  ],
  sections: [
    {
      heading: "Why this site has no calorie chart",
      paragraphs: [
        "A Golden puppy’s needs change every week, and two puppies of the same age do not need the same cup. A chart that multiplies weight by one number ignores the food’s calorie density, the puppy’s activity, and whether last month’s plan already made the ribs hard to find.",
        "Start from the food’s own guide and the body-condition check in the weight article. If the puppy is gaining too fast or too slow, call the clinic before you invent a new scoop.",
      ],
      links: [
        { href: "/library/body-condition-score", label: "Body condition" },
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
      ],
    },
    {
      heading: "What not to add",
      paragraphs: [
        "The AKC large-breed food guidance says a growth diet, including one labeled for large-breed growth, is the usual choice, and that extra calcium on top of a complete diet is a veterinary question. Adult food is not a shortcut to slower growth. The large-breed food article is the longer version.",
        "Treats count. A training session of high-value food can be a meal’s worth of calories. Trade some of the bowl for the treats, or the body-condition check will tell you later.",
      ],
    },
    {
      heading: "Growth is also exercise",
      paragraphs: [
        "The AKC large-breed article says growth-plate fusion is often around 16 to 18 months in large dogs. The puppy-exercise guidance puts sustained leash jogging for large breeds later, around 12 to 18 months, and warns about hard surfaces while the plates are soft. Calories and miles are the same problem: more is not more mature.",
        "Bring the bag, or a photo of the label, to the puppy visits. The clinic can see whether this scoop matches this puppy.",
      ],
      links: [
        { href: "/library/stairs-and-growth-plates", label: "Growth plates" },
        { href: "/library/overexercise", label: "Overexercise" },
      ],
    },
  ],
};
