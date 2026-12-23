import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const liverDisease: LibraryArticle = {
  slug: "liver-disease",
  title: "Liver disease in dogs",
  description:
    "What the Merck owner page lists as signs of liver disease, how a veterinarian investigates them, and why a yellow tinge is a same-day call.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["vomiting-and-diarrhea", "excessive-drinking", "epilepsy-and-seizures", "wellness-visit-checklist"],
  sources: [s.merckLiver],
  faqs: [
    {
      question: "Is liver disease a Golden Retriever disease?",
      answer:
        "The Merck owner page describes liver and gallbladder disorders in dogs. It does not publish a Golden-only list. A Golden with these signs needs the same workup any dog would.",
    },
    {
      question: "Can I start a liver diet from a webpage?",
      answer:
        "No. What the dog eats is part of treatment after a diagnosis. A recipe found online is not that plan.",
    },
    {
      question: "Does a blood test always find it?",
      answer:
        "Merck says a variety of blood tests can help detect and diagnose liver disease, and that imaging and sometimes a sample of tissue may still be needed. One normal number does not close the question.",
    },
  ],
  sections: [
    {
      heading: "The signs Merck lists",
      paragraphs: [
        "The Merck Veterinary Manual’s owner page says signs of liver disease can vary. The list includes loss of appetite, vomiting, stomach ulceration, diarrhea, seizures or other neurologic problems, fever, blood-clotting problems, jaundice (a yellow tinge in the skin, mucous membranes, and eyes), fluid in the abdomen, drinking and urinating more, changes in liver size, and weight loss. Gastrointestinal bleeding can happen because of ulcers or clotting problems.",
        "That list overlaps ordinary stomach upset. Jaundice, a seizure, bleeding, or a suddenly swollen belly is not a “wait and see” overlap. Call the clinic the same day.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting" },
        { href: "/library/epilepsy-and-seizures", label: "Seizures" },
      ],
    },
    {
      heading: "How it is investigated",
      paragraphs: [
        "Merck says the veterinarian uses which signs are present to sort causes. Blood tests help. X-rays and ultrasound help judge liver size and look for irregularities, gallstones, and gallbladder disease. Aspiration or biopsy can provide samples for culture, cell and tissue analysis, and, when appropriate, toxicology. Less common tests, such as nuclear scintigraphy, are used in some cases.",
        "This page will not name a drug or a dose. Treatment follows the cause, and the cause is not visible from the kitchen.",
      ],
    },
    {
      heading: "What owners should not assume",
      paragraphs: [
        "A dog who is drinking more may have liver disease, kidney disease, diabetes, Cushing’s disease, or something else. The drinking article is the sorting page. Do not start one of those diets because the water bowl is empty.",
        "Keep poisons out of reach. Grapes, xylitol, and some human medicines injure organs. If you think the dog ate one, use the poison line on the poisons page rather than inducing vomiting on your own.",
      ],
      links: [
        { href: "/library/excessive-drinking", label: "Drinking more" },
        { href: "/library/common-poisons", label: "Common poisons" },
      ],
    },
  ],
};
