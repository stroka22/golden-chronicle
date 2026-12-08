import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const coOwnership: LibraryArticle = {
  slug: "co-ownership",
  title: "Co-ownership and breeding rights",
  description:
    "Why a shared registration is a contract you read before you pay, not a compliment.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["breeder-contracts", "akc-registration", "grca-code-of-ethics", "parent-health-tests"],
  sources: [s.grcaEthics, s.akcLimited],
  faqs: [
    {
      question: "Is co-ownership a sign of a good breeder?",
      answer:
        "No. It means more than one person has an interest in the dog. Sometimes that is a mentor keeping a breeding right. Sometimes it is a way to control a dog you thought you bought. The contract is the only way to tell those apart.",
    },
    {
      question: "Does co-ownership let me breed the dog?",
      answer:
        "Only if the contract says so, and only if the registration allows offspring to be registered. Limited registration, which the AKC page describes, means offspring are not eligible for registration unless the litter owners remove the limit. A verbal “you can breed her later” is not that removal.",
    },
    {
      question: "Who pays the vet bill?",
      answer:
        "Whoever the contract names. If it is silent, assume you will argue about it later. Write down who pays, who decides surgery, and who the dog lives with before anyone is attached.",
    },
  ],
  sections: [
    {
      heading: "A record and a contract",
      paragraphs: [
        "Co-ownership is two things at once: names on a registry record, and a private agreement about the dog. This page will not invent the AKC form. It will say you do not sign either one because the breeder said it was standard.",
        "GRCA’s code encourages written contracts and says members should be prepared to take a dog back or help rehome it. A co-ownership that you cannot exit is a harder promise than a pet sale. Read the exit before you read the price.",
      ],
      links: [{ href: "/library/breeder-contracts", label: "Breeder contracts" }],
    },
    {
      heading: "Breeding rights are specific",
      paragraphs: [
        "Ask who chooses the mate, who keeps which puppy, who pays the clearances, and what happens if the dog fails a hip or an eye exam. GRCA’s screening list is still hips, elbows, heart, and eyes. A co-owner title does not perform them.",
        "The AKC limited-registration page says a limited dog’s offspring are not eligible for registration, and that only the original litter owners can apply to remove the limit. If you were promised breeding rights, the paper has to match the promise.",
      ],
      links: [
        { href: "/library/akc-registration", label: "AKC registration" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
    {
      heading: "A pet home can refuse",
      paragraphs: [
        "If you want a companion and not a breeding program, say so. A breeder can sell on a limited registration without making you a co-owner. Co-ownership is extra. You may decline it and walk away.",
        "The code’s maturity line is about two years, and final orthopedic numbers wait until 24 months. Do not agree to breed a young dog because a co-ownership clock is running.",
      ],
      links: [{ href: "/library/grca-code-of-ethics", label: "The GRCA code" }],
    },
  ],
};
