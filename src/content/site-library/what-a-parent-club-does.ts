import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whatAParentClubDoes: LibraryArticle = {
  slug: "what-a-parent-club-does",
  title: "What a parent club does",
  description:
    "What the Golden Retriever Club of America asks of its members, and what a club roster does not prove about a puppy.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grca-code-of-ethics", "parent-health-tests", "what-chic-means", "grca-care"],
  sources: [s.grcaEthics, s.ofaChic],
  faqs: [
    {
      question: "Is GRCA the parent club?",
      answer:
        "Yes, for the Golden Retriever in the United States. The code of ethics is what that club asks of people who join. It is a guideline for members, not a law that shuts down every other website. A non-member can still breed. The code tells you what the club expects. The records tell you what happened.",
    },
    {
      question: "Does membership mean the puppies are health tested?",
      answer:
        "No. The code article says membership means the person agreed to the code. The OFA record shows the screening. Look up the parents. A roster is not a hip grade. The parent-test article is the list the code names for dogs in the United States.",
    },
    {
      question: "What is CHIC, then?",
      answer:
        "OFA’s Canine Health Information Center number means the dog completed the screenings the parent club requires and the owner released the results, including results that are not normal. It does not mean every result was normal. The CHIC article is how to read the number instead of trusting it.",
    },
    {
      question: "Does the parent club run rescue?",
      answer:
        "GRCA CARE is the club’s rescue program, in its own article. It is not a promise that every Golden rescue in a state is a CARE group. Do not treat a logo you have not checked as the parent club’s endorsement.",
    },
  ],
  sections: [
    {
      heading: "A standard, a code, and a place to look dogs up",
      paragraphs: [
        "A parent club is the national breed club that keeps the standard and tells its members how to behave. For Golden Retrievers in the United States, that club is GRCA. It hosts the AKC standard. Its code of ethics is the document that talks about health screenings, honesty when a test was skipped, written contracts, and taking a dog back or helping to rehome it. The code article is the detail. This page is the job description.",
        "The club does not examine your puppy. It does not guarantee a member’s litter. It gives you a list and a public record, if the owner released it. Using the list is your work.",
      ],
      links: [
        { href: "/library/grca-code-of-ethics", label: "The GRCA code of ethics" },
        { href: "/library/akc-color-standard", label: "The AKC Golden color standard, in plain language" },
      ],
    },
    {
      heading: "The health list is the practical part",
      paragraphs: [
        "For breeding dogs in the United States, the code’s screenings are hips, elbows, a cardiologist’s heart evaluation, and an ophthalmologist’s eye exam, on the timetable the parent-test article repeats. OFA’s CHIC program is how a parent club’s required tests become a public number. Open the record. A CHIC number with a bad hip is still a number. It means you were allowed to see the bad hip.",
        "Cancer is not on that clearance list. The why-cancer article is the limit. A parent club that studies a disease is not a parent club that can promise a puppy will not get it.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/what-chic-means", label: "What a CHIC number is, and is not" },
        { href: "/library/why-cancer", label: "Why do Goldens get cancer?" },
      ],
    },
    {
      heading: "Membership is a question, not a trophy",
      paragraphs: [
        "Ask if the breeder is a member, and then ask for the records anyway. The code article says a non-member who shows the same records is not automatically worse than a member who will not. Local clubs exist. They are not a substitute for the database. A ribbon from a club match is not an elbow clearance.",
        "Rescue is the other half of a parent club’s public face. Read the CARE article before you treat every Golden rescue as the club’s. Education, the standard, the code, and a rescue program are the work. A webpage that only sells puppies is not that work, even if it uses the breed’s name.",
      ],
      links: [
        { href: "/library/grca-care", label: "GRCA CARE" },
        { href: "/library/breeder-visit-questions", label: "Questions to ask a Golden breeder" },
        { href: "/library/breeder-contracts", label: "Breeder contracts and health guarantees" },
        { href: "/history/the-golden-retriever-club-of-america", label: "The Golden Retriever Club of America: history" },
      ],
    },
  ],
};
