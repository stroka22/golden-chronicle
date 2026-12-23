import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const freshFoodDiets: LibraryArticle = {
  slug: "fresh-food-diets",
  title: "Fresh and gently cooked dog food",
  description:
    "A refrigerated diet is still dog food. Completeness, the pulse pattern, and why “fresh” is not the same word as home-cooked or raw.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["home-cooked-diets", "raw-diets", "taurine-and-pulses", "grain-free-diets-and-dcm"],
  sources: [s.fdaDcm, s.fdaDcmQa, s.tuftsDcm],
  faqs: [
    {
      question: "Is fresh food better than kibble?",
      answer:
        "This page will not rank textures. A complete diet that the dog eats, at the right body condition, beats a fashionable one that is missing nutrients or too high in pulses for this dog.",
    },
    {
      question: "Is gently cooked the same as raw?",
      answer:
        "No. The raw-diet article is about uncooked animal protein and the AVMA’s pathogen warning. A cooked fresh diet is a different product. It still has to be complete.",
    },
    {
      question: "Can a fresh diet contain the pulse pattern?",
      answer:
        "Yes. Tufts describes diet-associated dilated cardiomyopathy in dogs eating diets high in pulses, including some grain-inclusive diets. The bag being refrigerated does not answer the ingredient question.",
    },
  ],
  sections: [
    {
      heading: "Fresh is a format",
      paragraphs: [
        "“Fresh” usually means a commercial diet sold refrigerated or frozen, often gently cooked, and scooped by weight. It is not automatically a home-cooked recipe, and it is not automatically raw. Read the home-cooked and raw pages for those two different problems.",
        "The useful questions are the same as for any food. Is it complete and balanced for this life stage? Who formulated it? What is the main protein, and how much of the diet is peas, lentils, chickpeas, or beans? Your veterinarian can look at the product with you. A board-certified veterinary nutritionist is the person who formulates a custom recipe.",
      ],
      links: [
        { href: "/library/home-cooked-diets", label: "Home-cooked diets" },
        { href: "/library/switching-dog-food", label: "Switching foods" },
      ],
    },
    {
      heading: "The pulse warning still applies",
      paragraphs: [
        "The FDA opened an investigation in July 2018 into reports of dilated cardiomyopathy in dogs eating certain diets. The agency’s December 23, 2022 update says the adverse-event counts do not prove that the diets caused the disease. Tufts, in June 2026, describes diet-associated dilated cardiomyopathy as linked with diets high in pulses, says lack of grain is not the cause, and says taurine deficiency does not appear to be the main mechanism.",
        "A fresh food can be high in pulses. Ask before you switch a Golden onto one because the marketing says “whole food.” Do not add a taurine pill as a workaround.",
      ],
      links: [
        { href: "/library/taurine-and-pulses", label: "Taurine and pulses" },
        { href: "/library/grain-free-diets-and-dcm", label: "Grain-free diets and the heart" },
      ],
    },
    {
      heading: "How to change foods",
      paragraphs: [
        "Switch over several days unless the veterinarian says otherwise. Watch stool, appetite, and itch. A diet change is not a treatment for allergies, and it is not a reason to skip the annual exam.",
        "Puppies stay on a large-breed puppy diet unless the clinic has a different plan. The calorie page explains why this site will not print a chart.",
      ],
      links: [{ href: "/library/puppy-growth-calories", label: "Puppy growth and calories" }],
    },
  ],
};
