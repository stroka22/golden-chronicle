import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const dentalCleaningCosts: LibraryArticle = {
  slug: "dental-cleaning-costs",
  title: "Dental cleaning costs, how to ask",
  description:
    "What to put on the estimate for a Golden’s dental procedure, including anesthesia and extractions, without a price.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["dental-care", "dental-chews-and-brushing", "pet-insurance-basics", "senior-golden-care"],
  sources: [s.avmaDental, s.naicConsumer],
  faqs: [
    {
      question: "How much is a dental cleaning?",
      answer:
        "This page will not say. An estimate that is only the exam is not the procedure. Ask what is included: anesthesia, radiographs, the cleaning itself, and what happens if they find a tooth that should come out. Extractions change the bill. Ask for that range before the day.",
    },
    {
      question: "Does insurance pay for teeth?",
      answer:
        "NAIC’s consumer article lists dental care that is not tied to an accident among exclusions that vary by policy. A cleaning for periodontal disease may not be covered. Ask the insurer with the word dental, not with the word wellness. A wellness plan and an insurance policy are different products, which the insurance article already separates.",
    },
    {
      question: "Can a chew replace the cleaning?",
      answer:
        "No. The AVMA calls brushing the most effective home step between professional cleanings, and it says to talk with your veterinarian before you rely on a chew. A hard chew can break a tooth and add a procedure. The chew article is that trade.",
    },
    {
      question: "Is anesthesia the part to skip to save money?",
      answer:
        "Do not shop for a cleaning that skips anesthesia because it is cheaper. A full oral exam and radiographs under anesthesia are how hidden disease is found. If you are worried about anesthesia in an older Golden, that is a conversation about this dog’s bloodwork, not a reason to accept a awake scrape. Ask what they need before they anesthetize.",
    },
  ],
  sections: [
    {
      heading: "Ask what the estimate includes",
      paragraphs: [
        "The AVMA wants a veterinarian to look at teeth and gums, and it treats periodontal disease as more than a cosmetic stain. The bill follows that seriousness. Ask for a written estimate that names anesthesia, dental radiographs, the cleaning, and the cost if teeth are extracted. A single number with no line items is not an estimate you can compare.",
        "This site will not publish a fee. Clinics differ, and a Golden with a mouth full of fractured teeth is not a Golden with a little tartar. The dental-care article is why the mouth matters. This page is how to ask what it will cost to do the job properly.",
      ],
      links: [
        { href: "/library/dental-care", label: "Dental care for a Golden Retriever" },
        { href: "/library/dental-chews-and-brushing", label: "Dental chews and brushing" },
      ],
    },
    {
      heading: "Insurance, wellness plans, and the word dental",
      paragraphs: [
        "NAIC lists dental care that is not tied to an accident among the exclusions that vary. Preventive cleanings and illness cleanings are not the same sentence in a policy. Ask which one you have, if either. A wellness add-on that reimburses vaccines may say nothing useful about anesthesia and extractions.",
        "The insurance article says to compare a wellness add-on’s price with what your clinic actually charges. Do that with the dental estimate in your hand. A plan that costs more than the care is not a savings. This page still will not guess either number.",
      ],
      links: [
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
        { href: "/library/wellness-plans-vs-insurance", label: "Wellness plans versus insurance" },
      ],
    },
    {
      heading: "Seniors and the day of the procedure",
      paragraphs: [
        "An older Golden’s dental is also a conversation about bloodwork and about whether the dog can be anesthetized. Ask what they want beforehand and what pain control looks like after. Human pain tablets are not the discount option. They are a poisoning.",
        "Afterward, ask what food texture is allowed and for how long. The senior feeding article is that change when the mouth is the reason. Do not soften the diet forever and skip the recheck.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/feeding-a-senior", label: "Feeding a senior Golden" },
      ],
    },
  ],
};
