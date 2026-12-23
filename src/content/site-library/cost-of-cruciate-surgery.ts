import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const costOfCruciateSurgery: LibraryArticle = {
  slug: "cost-of-cruciate-surgery",
  title: "The cost of cruciate surgery, questions to ask",
  description:
    "What to ask before a Golden’s knee surgery is booked, including recovery and the other leg, without a price.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["cruciate-ligament", "orthopedic-surgery-questions", "pet-insurance-basics", "emergency-fund"],
  sources: [s.acvsCcl, s.naicPetInsurance],
  faqs: [
    {
      question: "How much is cruciate surgery?",
      answer:
        "This page will not print a figure. It depends on the procedure, the city, whether both knees are involved, and what the estimate includes. Ask for a written estimate before you schedule, and ask what is not in it: rechecks, pain medication, a complication, the other leg.",
    },
    {
      question: "Will insurance pay for a torn ligament?",
      answer:
        "NAIC notes that orthopedic waiting periods are often different from accident or illness waits, and that a tear during that wait is a classic surprise. Hereditary conditions may be excluded or limited. Search the policy for cruciate or knee by name. A limp already in the record may be pre-existing. Read it before you assume.",
    },
    {
      question: "Is surgery the only cost?",
      answer:
        "No. ACVS describes rupture as a common cause of hind-limb lameness that leads to arthritis. Recovery is restriction, which the surgery-questions article says to get in writing. If you cannot confine a Golden, say so before the date. A sitter or a crate week is part of the real cost, and this page still will not price it.",
    },
    {
      question: "What if we wait?",
      answer:
        "Ask the surgeon what waiting usually does to this knee, not to a generic dog. Weight and pain control may be the plan, or they may say the joint will not improve on its own. Do not decide from a comment thread. The cruciate article is the anatomy. The estimate is the clinic’s.",
    },
  ],
  sections: [
    {
      heading: "Get the estimate before the consent",
      paragraphs: [
        "The American College of Veterinary Surgeons describes the cranial cruciate ligament as a main stabilizer of the knee and rupture as one of the most common reasons for hind-limb lameness, pain, and later arthritis. That is why the bill is large enough to ask about on purpose. It is not a number this site knows for your city or your dog.",
        "Ask which operation they recommend and which they do not. Ask what success looks like in three months and what the dog may not do again. The orthopedic-questions article is the rest of that list. Cost is one question on it, asked before the date is set.",
      ],
      links: [
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
        { href: "/library/orthopedic-surgery-questions", label: "Questions before orthopedic surgery" },
      ],
    },
    {
      heading: "The policy and the other knee",
      paragraphs: [
        "NAIC’s consumer guidance is why you read waiting periods and exclusions before a limp. Orthopedic waits are often their own clock. A condition claimed this term may be treated as pre-existing at renewal. Ask whether a second knee later would be a new claim or the same condition. Get the answer from the insurer, not from a forum.",
        "Ask the surgeon whether dogs with one torn ligament often face the other leg, and whether that applies here. A plan that prices one knee and ignores the second is an incomplete plan. You can still choose one surgery. You should know the question was asked.",
      ],
      links: [
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
      ],
    },
    {
      heading: "Recovery is part of the money",
      paragraphs: [
        "Restriction, rechecks, and a dog who will use the leg if you let him. If you cannot rest the dog, the surgery may be the wrong week even when it is the right operation. The emergency-fund article is the habit of having a way to pay the clinic on the day. Reimbursement next month does not cover today’s bill unless the clinic and the policy have told you otherwise, which is NAIC’s usual picture of how claims work.",
        "Do not add a human pain tablet or a joint supplement to delay the estimate. Pain control is the surgeon’s. A leaner body, if they say the dog is heavy, is the obesity article, and it is not a price.",
      ],
      links: [
        { href: "/library/emergency-fund", label: "An emergency fund" },
        { href: "/library/obesity", label: "Obesity as a disease" },
      ],
    },
  ],
};
