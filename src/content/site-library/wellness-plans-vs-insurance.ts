import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const wellnessPlansVsInsurance: LibraryArticle = {
  slug: "wellness-plans-vs-insurance",
  title: "Wellness plans versus insurance",
  description:
    "Why NAIC treats wellness coverage and accident-and-illness insurance as different products, and what to compare before you pay.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["pet-insurance-basics", "wellness-visit-checklist", "core-vaccines", "pre-existing-conditions"],
  sources: [s.naicPetInsurance, s.naicConsumer],
  faqs: [
    {
      question: "Is a wellness plan insurance?",
      answer:
        "Not necessarily. NAIC says companies commonly sort products into accident-only, accident-and-illness, and wellness coverage, and that those are not three names for the same thing. Wellness plans often pay for routine care and are not a substitute for illness coverage. Some products sold beside insurance are discount programs, not insurance at all. Ask which contract you are signing.",
    },
    {
      question: "What does wellness usually mean?",
      answer:
        "Ask the paperwork, not the brochure. Vaccines, an exam, and some routine tests are the usual pitch. NAIC’s consumer article lists preventive care among exclusions that vary on insurance policies, which is why a wellness add-on exists as a separate question. Compare the annual price of the add-on with what your clinic actually charges for those items. This page will not do that arithmetic for you.",
    },
    {
      question: "Will a wellness plan pay for a cruciate tear or cancer?",
      answer:
        "Do not assume it. Illness and surgery live on the accident-and-illness policy, if you bought one, subject to waiting periods, exclusions, and limits. A plan that reimburses a vaccine does not become surgical coverage because the dog is a Golden. Read the insuring clause.",
    },
    {
      question: "Which should I buy first?",
      answer:
        "The insurance article’s practical point is to consider illness coverage before the first problem is in the record, because pre-existing conditions are usually excluded. A wellness plan does not fix a record that already says allergy or limp. Ask your veterinarian what this dog needs this year, then match the product to that list.",
    },
  ],
  sections: [
    {
      heading: "Three labels, not one product",
      paragraphs: [
        "The National Association of Insurance Commissioners describes pet insurance as similar in spirit to health insurance and, technically, a property and casualty policy. It notes that products are commonly sorted into accident-only, accident-and-illness, and wellness coverage. Accident-only is narrow. Wellness is often routine care. Illness coverage is the one people mean when they say insurance will help with a real disease. NAIC has also pointed to a clear distinction between wellness programs and insurance. If a salesperson blurs the line, ask them to point at the contract, not the brochure.",
        "Golden Chronicle does not sell either product and does not name a company here. Prices vary. Anyone who quotes a typical Golden premium without a policy is guessing, which is already the insurance article’s warning.",
      ],
      links: [
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
        { href: "/library/wellness-visit-checklist", label: "How to use a wellness visit" },
      ],
    },
    {
      heading: "Compare the plan with the clinic’s list",
      paragraphs: [
        "Write what your veterinarian actually wants this year: the exam, core vaccines, a fecal, a dental look, heartworm prevention. Ask the wellness contract which of those it pays, up to what amount, and what you still owe. Then ask the clinic what those items cost without the plan. NAIC’s consumer guidance says to compare the annual price of a wellness add-on with what the clinic charges. If the plan costs more than the care, it is not saving money.",
        "Prevention that is excluded from the illness policy is not a surprise if you read the exclusions. NAIC lists preventive care, dental care not tied to an accident, behavioral treatment, and some hereditary conditions among exclusions that vary. A Golden’s ears and teeth show up on that list often enough to search for them by name.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for Golden Retrievers" },
        { href: "/library/dental-cleaning-costs", label: "Dental cleaning costs, how to ask" },
      ],
    },
    {
      heading: "Illness coverage is a different decision",
      paragraphs: [
        "Waiting periods, deductibles, and caps are the insurance article. A wellness plan does not erase a pre-existing ear infection. It does not pay the emergency hospital on the day unless that contract says so, and most insurance reimburses you after you have paid, which is NAIC’s usual description.",
        "Buy the product that matches the risk you are actually worried about. Routine shots are a list you can price at your clinic. A torn ligament or a cancer plan is the other list. They do not come in the same envelope unless you have read both contracts.",
      ],
      links: [
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
        { href: "/library/insurance-waiting-periods", label: "Insurance waiting periods" },
      ],
    },
  ],
};
