import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const costOfAllergies: LibraryArticle = {
  slug: "cost-of-allergies",
  title: "The cost of allergy care",
  description:
    "What to ask before a Golden’s itch becomes a multi-year bill, without a price this site will print.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["allergies-and-itchy-skin", "food-allergy-vs-environmental", "chronic-ear-disease", "pet-insurance-basics"],
  sources: [s.naicPetInsurance],
  faqs: [
    {
      question: "How much does allergy care cost?",
      answer:
        "This page will not print a number. It depends on whether the problem is fleas, food, environment, infection, or several of those, and on where you live. Ask the clinic what the next step costs before you agree, and ask what a year of that plan has looked like for a similar dog. A forum total is not your invoice.",
    },
    {
      question: "Will insurance pay?",
      answer:
        "NAIC says most pet insurers exclude conditions that began, or showed signs, before coverage or during a waiting period. Itchy skin and ear infections already in the record are the usual surprise. Read the policy for allergies by name. The insurance article is the longer version. A wellness add-on is not illness coverage.",
    },
    {
      question: "Is a food trial the expensive part?",
      answer:
        "Ask. A real trial is the food your veterinarian names, for as long as they say, with no other treats. The bag you pick because the front looks serious may not be that trial, and switching bags every month is how people spend money without an answer. The food-allergy article is the rule.",
    },
    {
      question: "What should I budget besides the visit?",
      answer:
        "Ask about rechecks, ear medication if the ears are involved, and whether a prescription diet is part of the plan. Do not add a supplement aisle on top. The chronic-ear article is why ears and itch are often one bill.",
    },
  ],
  sections: [
    {
      heading: "Ask for the year, not the first tube",
      paragraphs: [
        "Allergy care for a Golden is often a sequence: a visit, a rule-out of fleas and infection, a diet trial or an environmental plan, and then maintenance. The first invoice is not the cost. Ask what the clinic expects over the next year if this is environmental, and what changes if it is food. Write it down. This site will not invent a total.",
        "The itchy-skin article is the medicine. This page is only the money question, and the answer is a conversation with the people who will send the bill.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/food-allergy-vs-environmental", label: "Food allergy and environmental allergy" },
      ],
    },
    {
      heading: "Insurance and records",
      paragraphs: [
        "The National Association of Insurance Commissioners says most pet policies exclude pre-existing conditions. An ear that was red last year can be the reason this year’s drops are yours to pay. Ask the insurer, with the record in front of you, before you assume. Waiting periods differ for illness. The pre-existing article is that trap.",
        "If you do not have insurance, the emergency-fund habit still applies. Allergy care is rarely one surprise. It is a season. Ask which pieces can wait a month and which itch cannot.",
      ],
      links: [
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
        { href: "/library/emergency-fund", label: "An emergency fund" },
      ],
    },
    {
      heading: "What not to buy while you wait",
      paragraphs: [
        "A grain-free bag, a cocktail of antihistamines, and a new shampoo are how the bill grows without a diagnosis. The allergy article says the trial only counts if it is the food and the duration your veterinarian set. The DCM article is why a casual grain-free switch can add a heart question.",
        "Ears, skin, and paws can be one dog. Ask whether today’s estimate includes the ear and the recheck. A quote that is only the exam is not the year.",
      ],
      links: [
        { href: "/library/chronic-ear-disease", label: "When ear infections keep coming back" },
        { href: "/library/grain-free-diets-and-dcm", label: "Grain-free diets and DCM" },
      ],
    },
  ],
};
