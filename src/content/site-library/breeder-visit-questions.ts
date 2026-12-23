import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const breederVisitQuestions: LibraryArticle = {
  slug: "breeder-visit-questions",
  title: "Questions for a breeder visit",
  description:
    "What to ask before you are holding a puppy, using the questions GRCA already tells buyers to start with.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grca-code-of-ethics", "ofa-lookup", "choosing-a-breeder-or-rescue", "puppy-listing-red-flags"],
  sources: [s.grcaParents, s.grcaEthics],
  faqs: [
    {
      question: "When should I ask?",
      answer:
        "Before the visit if you can, and again while you are there. GRCA’s selecting-a-breeder materials say a cute puppy is a bad time to start the questions. Write them down. A good breeder will have heard them before.",
    },
    {
      question: "What is the first health question?",
      answer:
        "Can you give me the registered names and numbers for both parents so I can look up hips, elbows, eyes, and heart? If the answer is no, the rest of the visit is a social call, not a purchase.",
    },
    {
      question: "Should I meet the dam?",
      answer:
        "Yes, if she lives there. You are looking at temperament and at how the dogs live, not at a wheel of puppies brought to a parking lot. If the sire lives elsewhere, you should still be able to see his records. A photograph is not a clearance.",
    },
    {
      question: "What belongs in the contract?",
      answer:
        "What the price includes, the health warranty in plain language, the return policy, and any spay or neuter timing. The spay article is why that clause is a medical conversation, not a surprise at five months. Read it before you pay a deposit.",
    },
  ],
  sections: [
    {
      heading: "Questions the club already wrote down",
      paragraphs: [
        "GRCA’s buyer materials ask whether both parents’ hip, elbow, eye, and heart results can be checked, whether there is a written contract you can read first, whether the breeder belongs to GRCA or a local Golden club, how the puppies are socialized, how many litters the person has in a typical year, and whether you may visit and meet the dogs. They also tell you to ask about temperament, skin, digestion, seizures, lameness, eyes, and ichthyosis or PRA in the parents and close relatives.",
        "A good breeder asks you questions too: who is home, who else lives there, what the dog will do all day. An interview that only runs one direction is a sale.",
      ],
      links: [
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/grca-code-of-ethics", label: "The GRCA Code of Ethics" },
      ],
    },
    {
      heading: "What to notice while you are standing there",
      paragraphs: [
        "Where the dogs live. Whether you can see more than the puppy pen. Whether the adult dogs approach or hide. Clean is not the same as sterile, and a messy mudroom is not a puppy mill. Dogs you are not allowed to meet, a barn you are not allowed to enter, and a meeting spot that is not where the dogs live are the problem.",
        "Ask what happens if you cannot keep the dog. The code says a member should be prepared to take the dog back or help rehome it. Ask what “help” means. A sentence in the contract is better than a mood.",
      ],
      links: [
        { href: "/library/puppy-listing-red-flags", label: "Red flags in a puppy listing" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
      ],
    },
    {
      heading: "After you leave",
      paragraphs: [
        "Look the parents up before you send money. Compare what you were told with what OFA shows. Ask your veterinarian to look at the contract’s health warranty if the wording is vague. The first-year cost article is the other list: vaccines, prevention, and an emergency plan, which the purchase price does not include.",
        "If the visit felt rushed and the puppy is available today to anyone with a deposit, that is information. The rescue-versus-breeder article is the other path, not a consolation prize.",
      ],
      links: [
        { href: "/library/rescue-vs-breeder", label: "Rescue or a breeder" },
        { href: "/library/first-year-vet-costs", label: "First-year veterinary costs" },
        { href: "/library/spay-and-neuter-timing", label: "Spay and neuter timing" },
      ],
    },
  ],
};
