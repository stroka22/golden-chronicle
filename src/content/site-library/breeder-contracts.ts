import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const breederContracts: LibraryArticle = {
  slug: "breeder-contracts",
  title: "Breeder contracts and health guarantees",
  description:
    "What GRCA’s code says a contract can and cannot be, and why you read it before you pay.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grca-code-of-ethics", "breeder-visit-questions", "spay-and-neuter-timing", "parent-health-tests"],
  sources: [s.grcaEthics],
  faqs: [
    {
      question: "Does a contract mean the breeder is responsible?",
      answer:
        "A written contract is what GRCA’s code encourages. It is not proof the person follows the rest of the code. Look up the parents’ hips, elbows, eyes, and heart anyway. A pretty guarantee stapled to a puppy with no public clearances is a piece of paper.",
    },
    {
      question: "What is a health guarantee worth?",
      answer:
        "Read what it actually promises: which conditions, for how long, and whether the remedy is treatment, a replacement puppy, or nothing if you already love the dog. Many guarantees are narrow. Ask your veterinarian to look at vague wording before you sign. This page will not call a guarantee a warranty of a healthy life.",
    },
    {
      question: "Can the contract force a spay date?",
      answer:
        "It can try. GRCA notes that early and later neutering each carry a mix of health effects, and the spay article says to check that the contract does not lock a choice you do not want. If you want the veterinarian to pick the month, the contract has to allow that. Negotiate it before you pay.",
    },
    {
      question: "What if I cannot keep the dog?",
      answer:
        "GRCA’s code says members should be prepared to take a dog back or help rehome it. Ask that question out loud and see if the contract matches the answer. A breeder who says “not my problem” after the sale is telling you who they are.",
    },
  ],
  sections: [
    {
      heading: "Read it before the money moves",
      paragraphs: [
        "GRCA’s code of ethics encourages written contracts and says members should be honest, including when a screening was not done. The contract is where those sentences become enforceable or turn out to be a mood. Ask for it by email. Read it away from the puppies. The visit-questions article is the list to hold next to the pages: clearances you can verify, a take-back plan, and no surprise fee after you have already said yes.",
        "A non-member can still offer a clear contract, and a member can offer a muddy one. The code article says records come first. Membership is not a hip grade.",
      ],
      links: [
        { href: "/library/grca-code-of-ethics", label: "The GRCA code of ethics" },
        { href: "/library/breeder-visit-questions", label: "Questions to ask a Golden breeder" },
      ],
    },
    {
      heading: "Health language is specific or it is decoration",
      paragraphs: [
        "A guarantee that names hips, eyes, or a hereditary disease should say how the condition is diagnosed and what the breeder will do. “We guarantee health” is not a condition. The parent-test article is the screenings you should already have seen. A contract cannot create a clearance that was never done.",
        "Cancer, allergies, and ears are not what those orthopedic and eye forms promise. The why-cancer article is that limit. A guarantee that implies otherwise is marketing. Ask the veterinarian what the paragraph would mean if the dog got sick in year two.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/why-cancer", label: "Why do Goldens get cancer?" },
      ],
    },
    {
      heading: "The clauses that surprise people",
      paragraphs: [
        "Spay or neuter by a date, limited registration, a ban on breeding you already intended to honor, and a requirement to return the dog rather than rehome with a friend. Some of those are reasonable. A date that overrides your veterinarian is the spay article’s warning. Limited registration is an AKC status, not a medical one. Ask what happens if you move, if the dog bites, or if you die. Grim, and the right time to ask.",
        "Do not sign in the driveway. Do not pay a “hold” you do not understand. The scam article is the listing that adds fees after you have sent money. A real contract is boring, readable, and available before you are holding the puppy.",
      ],
      links: [
        { href: "/library/spay-and-neuter-timing", label: "Spay and neuter timing" },
        { href: "/library/puppy-scams", label: "Puppy scams" },
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
      ],
    },
  ],
};
