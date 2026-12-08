import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const findingAGoldenInTheUk: LibraryArticle = {
  slug: "finding-a-golden-in-the-uk",
  title: "Finding a Golden in the United Kingdom",
  description:
    "Where the Kennel Club standard lives, and why a U.S. rescue list is not a British breed-rescue directory.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["british-vs-american", "yellow-retriever-in-britain", "grca-care", "importing-a-puppy"],
  sources: [s.kcGolden, s.grcaCare],
  faqs: [
    {
      question: "Is a British Golden a different breed?",
      answer:
        "No. The Kennel Club publishes a Golden Retriever standard, and the AKC publishes one. The British-versus-American article is about type, not a second species. Read the standard of the country where the dog will live.",
    },
    {
      question: "Will this page list UK breed rescues?",
      answer:
        "No. Naming groups this site has not checked would invent a directory. Use the Kennel Club and the breed club’s own pages, and read each rescue on its own site. GRCA CARE is a United States list.",
    },
    {
      question: "Do UK breeders use OFA?",
      answer:
        "Not as a rule you should assume. The parent-test article is the GRCA list for the United States. A British breeder should show the hip, elbow, eye, and heart schemes their club actually uses. “We do not do American tests” is not “we do not test.”",
    },
  ],
  sections: [
    {
      heading: "The Kennel Club standard",
      paragraphs: [
        "The Kennel Club publishes the breed standard for the Retriever (Golden). That document is the show description in the UK. It is not the AKC standard, and it is not a health record. The color and type articles on this site explain why cream, “English,” and “American” are not three breeds.",
        "The history page covers how the yellow retriever was recognized in Britain. Recognition is not a puppy.",
      ],
      links: [
        { href: "/library/british-vs-american", label: "British versus American type" },
        { href: "/history/recognition-in-britain", label: "Recognition in Britain" },
      ],
    },
    {
      heading: "Rescue is not the CARE list",
      paragraphs: [
        "GRCA CARE affiliates rescues under the U.S. parent club. A family in Britain should not shop that list and then import a dog to avoid reading a local group. The CARE article says what affiliation is. It does not extend the list across the Atlantic.",
        "This page will not name a UK rescue, because a named list goes stale and a wrong name sends people to a group this site has not read. Start from the Kennel Club and the breed club, then open the rescue’s own site.",
      ],
      links: [{ href: "/library/grca-care", label: "GRCA CARE" }],
    },
    {
      heading: "If the dog is crossing a border",
      paragraphs: [
        "Import rules are the government’s, and they change. The importing article refuses to reprint them. A Kennel Club paper is not an import permit. Airline crates are the airline’s rule.",
        "The questions that survive the flight are the same: parents’ health tests you can look up, a contract you read before you pay, and no extra shipping fee to a stranger. The scam article is that last one.",
      ],
      links: [
        { href: "/library/importing-a-puppy", label: "Importing a puppy" },
        { href: "/library/puppy-scams", label: "Puppy scams" },
      ],
    },
  ],
};
