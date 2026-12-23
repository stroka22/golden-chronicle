import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const emergencyFund: LibraryArticle = {
  slug: "emergency-fund",
  title: "An emergency fund",
  description:
    "How to think about money for a Golden’s unplanned veterinary night, without a dollar target this site has no source for.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["pet-insurance-basics", "first-year-vet-costs", "bloat-and-gdv", "cost-of-owning-a-golden-retriever"],
  sources: [s.naicPetInsurance, s.naicConsumer],
  faqs: [
    {
      question: "How much should the fund be?",
      answer:
        "This page will not name a number. A four-figure emergency bill is the scale the cost article already tells you to decide whether you could pay. Ask a local emergency hospital what an exam costs before treatment, and what a deposit looks like. Use their answer, not a national meme.",
    },
    {
      question: "Does insurance replace the fund?",
      answer:
        "No. NAIC explains that most policies reimburse you after you pay the clinic. Unless your policy and your hospital have a direct-pay arrangement, the fund is what you need on the night. The reimbursement is what refills the fund later, if the claim is covered.",
    },
    {
      question: "Where should the money sit?",
      answer:
        "Somewhere you can reach without a loan application at midnight: a savings account you do not spend on ordinary months. A credit card is a backup with interest, not a plan. This page is not financial advice beyond that shape.",
    },
    {
      question: "What counts as an emergency?",
      answer:
        "The collapse, bloat, and vomiting articles are the medical lines. Money does not change them. If you are choosing between a fund and skipping prevention, prevention is the cheaper emergency you can decline to have. The heartworm article is that math in one disease.",
    },
  ],
  sections: [
    {
      heading: "The night is cash. The policy is later.",
      paragraphs: [
        "The insurance basics, following NAIC, say to assume you pay the veterinarian first. A fund is that assumption made practical. It is not an investment product and it is not a number of months of expenses copied from a human budget blog. It is the amount you would need so that a Golden who cannot breathe is not waiting on a claim form.",
        "Ask the emergency clinic two questions on a calm day: the exam fee, and whether they require a deposit before diagnostics. Write the answers next to the address. The cost-of-owning article already told you to do the exam-fee half. This page is the reason to keep the money separate from the grocery account.",
      ],
      links: [
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
        { href: "/library/cost-of-owning-a-golden-retriever", label: "What it costs to live with a Golden" },
      ],
    },
    {
      heading: "What the fund is not for",
      paragraphs: [
        "It is not the vaccine series, the food, or the groom. Those are the ordinary year, priced in the first-year article. If you spend the fund on them, the night has no fund. It is also not a reason to skip insurance if you wanted insurance for a surgery you could not refill. A fund and a policy do different jobs. NAIC’s point about limits and pre-existing conditions is why the policy might still say no. The fund is the no.",
        "Do not keep the only copy of the money in an account one person cannot access if they are the one driving.",
      ],
      links: [
        { href: "/library/first-year-vet-costs", label: "First-year veterinary costs" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
      ],
    },
    {
      heading: "After you use it",
      paragraphs: [
        "Refill it. A bloat surgery or a broken leg that emptied the account is not the last surprise a Golden will offer. If insurance paid a share, put that share back. If it did not, the waiting-period and pre-existing articles are worth rereading before you buy a policy in the parking lot. A new policy will not rewind the diagnosis you just received.",
        "Tell your veterinarian if cost is the barrier to the next step. Clinics vary in what they can stage. Asking is better than disappearing. The end-of-life article says the same thing about comfort. A fund is for care. It is not a score of whether you deserve the dog.",
      ],
      links: [
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
        { href: "/library/insurance-waiting-periods", label: "Pet insurance waiting periods" },
      ],
    },
  ],
};
