import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const costOfCancerCare: LibraryArticle = {
  slug: "cost-of-cancer-care",
  title: "The cost of cancer care, questions not prices",
  description:
    "What to ask an oncologist about money before you agree to a plan, without a dollar figure or a drug name.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["lymphoma-questions-for-the-oncologist", "hemangiosarcoma", "pet-insurance-basics", "hospice-care"],
  sources: [s.naicPetInsurance, s.grcaCancer],
  faqs: [
    {
      question: "How much does cancer treatment cost for a Golden?",
      answer:
        "This page will not say. Lymphoma and hemangiosarcoma are different diseases, and two dogs with the same word on a biopsy are not the same bill. Ask what this dog’s plan costs, what a complication adds, and what comfort care costs if you do not treat. A national average from a blog is not an estimate.",
    },
    {
      question: "Will insurance cover it?",
      answer:
        "Ask with the policy open. NAIC says most insurers exclude pre-existing conditions, and that annual, per-condition, or lifetime limits change what “covered” means. Cancer is exactly the bill that runs into a cap. Also ask whether a claim this year becomes pre-existing at renewal. The insurance article is that warning.",
    },
    {
      question: "What if we cannot afford the plan we were offered?",
      answer:
        "Say so. Ask what the smaller plan is, and what changes for the dog. Hospice is a real choice, described in its own article. It is not a failure. Do not start a supplement because it was cheaper than an oncologist.",
    },
    {
      question: "Should I get the price before the biopsy?",
      answer:
        "Ask what the next test costs, and what a treatment conversation would require after it. You can decline a step. You should know which step you are declining. The lymphoma-questions article is the clinical list. This page is the invoice list.",
    },
  ],
  sections: [
    {
      heading: "The estimate is for this disease, in this dog",
      paragraphs: [
        "GRCA’s cancer materials separate cancers by the cell they start in. A cost conversation that says “cancer in Goldens” is already too vague. Ask what was found, what the recommended plan is trying to do, and what it costs if everything goes as hoped and if it does not. Write the numbers they give you. Do not substitute a number from this site. There is not one.",
        "The hemangiosarcoma and lymphoma articles are the medicine. The questions-for-the-oncologist article is the clinical list. Money is allowed to be on that list before you consent.",
      ],
      links: [
        { href: "/library/lymphoma-questions-for-the-oncologist", label: "Lymphoma questions to ask" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
      ],
    },
    {
      heading: "Limits, not slogans",
      paragraphs: [
        "NAIC explains that policies may pay a set amount or a percentage after you have paid the clinic, with a deductible and a copay, and that a limit can be annual, per condition, or lifetime. Ask where this disease would hit a cap, and whether a recurrence next year is a new claim. Assume you pay the hospital on the day unless someone has told you otherwise in writing.",
        "A condition already in the record may be excluded. That is the pre-existing article. Asking after the diagnosis is late for buying a policy. It is not late for reading the policy you have.",
      ],
      links: [
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
        { href: "/library/emergency-fund", label: "An emergency fund" },
      ],
    },
    {
      heading: "Comfort has a cost too",
      paragraphs: [
        "Pain control, nausea, and extra visits are part of treating and part of not treating. Ask what comfort care includes and what you would pay for it. The hospice article is the language for when the goal changes. Quality of life is not a coupon.",
        "Do not buy a product that claims to treat the cancer because it costs less than the estimate. GRCA’s published caution, used on the hemangiosarcoma page, is that lifestyle products are not prevention. A treatment claim belongs to the oncologist who has the biopsy.",
      ],
      links: [
        { href: "/library/hospice-care", label: "Hospice questions" },
        { href: "/library/why-cancer", label: "Why do Goldens get cancer?" },
      ],
    },
  ],
};
