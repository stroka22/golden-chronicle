import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const pregnancyNutrition: LibraryArticle = {
  slug: "pregnancy-nutrition",
  title: "Feeding a pregnant or nursing Golden",
  description:
    "Why breeding age and clearances come before a feeding chart, and why this page will not print calories or a calcium dose.",
  stage: "adult",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["parent-health-tests", "grca-code-of-ethics", "puppy-growth-calories", "large-breed-puppy-food"],
  sources: [s.grcaEthics, s.akcLargeBreedFood],
  faqs: [
    {
      question: "How many extra cups does a pregnant Golden need?",
      answer:
        "This page will not print a number. Needs change by week, by litter size, and by the food’s calorie density. Your veterinarian, or a board-certified veterinary nutritionist, sets the plan. A blog chart cannot see the dog.",
    },
    {
      question: "Should I add calcium so she does not go down after whelping?",
      answer:
        "Not on your own. The AKC large-breed food guidance says extra calcium on top of a complete diet is a veterinary question, especially around growth. A pregnant or nursing dog is not the moment to invent a mineral dose. Call the clinic.",
    },
    {
      question: "Is she old enough to be bred?",
      answer:
        "GRCA’s code says breeding dogs are generally not mature until about two years, and that final hip and elbow results wait until 24 months. Nutrition does not repair a litter that skipped those clearances.",
    },
  ],
  sections: [
    {
      heading: "Clearances before calories",
      paragraphs: [
        "The GRCA code’s maturity line is about two years. Hips and elbows are read at 24 months or older. Heart and eyes have their own clocks in the parent-test article. A feeding plan does not replace any of them. If the breeding already happened without those results, tell the veterinarian that. Do not hide it behind a question about cups.",
        "This site will not publish a whelping guide. Labor, a stuck puppy, or a dam who will not eat is a clinic call, not a recipe.",
      ],
      links: [
        { href: "/library/grca-code-of-ethics", label: "The GRCA code" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
    {
      heading: "What the food has to be",
      paragraphs: [
        "A pregnant or nursing dog is often moved to a food labeled for growth or for all life stages, because those diets are built for higher demand. The large-breed puppy article explains why “all life stages” is not automatically right for a large puppy. The dam and the puppies are different patients. Ask which bag, for which weeks, for this litter.",
        "Do not add calcium, a cottage-cheese plan, or a fish-oil pump because a whelping forum listed them. The fish-oil page is the same refusal.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/fish-oil", label: "Fish oil" },
      ],
    },
    {
      heading: "After the puppies are eating",
      paragraphs: [
        "Puppies go onto a large-breed growth diet unless the clinic writes something else. The calorie article is why this site will not print a chart for them either. Body condition, on the dam and on the pups, is the check you can do at home.",
        "If you did not mean to breed, say so. The spay article is the timing conversation. An accidental litter is still a veterinary patient, and it is still not a reason to skip the call.",
      ],
      links: [
        { href: "/library/puppy-growth-calories", label: "Puppy growth and calories" },
        { href: "/library/spay-and-neuter-timing", label: "Spay and neuter timing" },
      ],
    },
  ],
};
