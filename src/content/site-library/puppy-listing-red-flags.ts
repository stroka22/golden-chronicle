import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyListingRedFlags: LibraryArticle = {
  slug: "puppy-listing-red-flags",
  title: "Red flags in a puppy listing",
  description:
    "The public signs a Golden listing is skipping the checks GRCA tells buyers to do, before you send a deposit.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["puppy-scams", "breeder-visit-questions", "ofa-lookup", "choosing-a-breeder-or-rescue"],
  sources: [s.grcaEthics, s.grcaParents],
  faqs: [
    {
      question: "Is a low price the red flag?",
      answer:
        "Price is a weak signal. This site does not publish a fair puppy price, because a high fee is not proof of health testing and a low fee is not proof of abuse. The records are the flag. No parent names, no visit, and a puppy who must be paid for today are the problems.",
    },
    {
      question: "The ad says the puppy is already health certified. Is that good?",
      answer:
        "Final hip and elbow certification waits until 24 months. An eight-week-old puppy does not have it. A listing that says otherwise is using the words wrong. Parents can be certified. Puppies cannot be finished.",
    },
    {
      question: "They will ship the puppy and I never have to visit. Is that normal?",
      answer:
        "GRCA’s buyer questions include whether you may visit and meet the dogs. A refusal, or a meeting only in a parking lot, is a reason to stop. Shipping can be legitimate after you have met the adults and read the records. It is not a substitute for those steps.",
    },
    {
      question: "What about “rare cream” or “Canadian” in the title?",
      answer:
        "Those words are marketing, covered in the color articles. They are not health tests. A color adjective on top of missing OFA names is still a missing record.",
    },
  ],
  sections: [
    {
      heading: "No names, no visit, no contract",
      paragraphs: [
        "GRCA tells buyers to check both parents in a public database and to read a contract before they agree. A listing that offers neither is not “private about the dogs.” It is unverifiable. Ask once for the registered names. If the answer is a story about papers being processed, wait until the names exist.",
        "The code says members should not sell at auction or to brokers or commercial dealers. A puppy in a pet-store window, a parking-lot handoff, or a broker who “places” for many breeds is the situation that sentence is about. Multiple breeds, puppies always available, and no mother on the premises are the same pattern.",
      ],
      links: [
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
        { href: "/library/grca-code-of-ethics", label: "The GRCA Code of Ethics" },
      ],
    },
    {
      heading: "Pressure, payment, and the health fairy tale",
      paragraphs: [
        "A deposit required today, a price that drops if you pay in cash tonight, or a wire to a person you have not met is the scam article as much as this one. Read the contract. A warranty that pays you only if you return the dog is a weak promise, because most people will not give the dog back. Silence about health in the parents and their relatives is the opposite of the disclosure the code asks for.",
        "“Vet checked” at the breeder’s clinic, with no written record you can take to your own veterinarian, is not a clearance. The first veterinary visit is yours. The choosing article says a contract that forbids your own veterinarian is a problem.",
      ],
      links: [
        { href: "/library/puppy-scams", label: "Scam puppy ads" },
        { href: "/library/breeder-visit-questions", label: "Questions for a breeder visit" },
      ],
    },
    {
      heading: "What a careful listing looks like instead",
      paragraphs: [
        "Parents’ registered names. Dates you can check. An invitation to visit. A contract you can read first. A sentence about what happens if you cannot keep the dog. Fewer adjectives. The field-and-show article and the color articles are for after the records exist, not instead of them.",
        "If the listing fails this list, the rescue path is a real alternative, not a lecture. The rescue-versus-breeder article is that choice. A sad photo is not a reason to skip the names.",
      ],
      links: [
        { href: "/library/rescue-vs-breeder", label: "Rescue or a breeder" },
        { href: "/library/english-cream-golden-retrievers", label: "English Cream Golden Retrievers" },
      ],
    },
  ],
};
