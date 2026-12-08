import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const findingAGoldenInCanada: LibraryArticle = {
  slug: "finding-a-golden-in-canada",
  title: "Finding a Golden in Canada",
  description:
    "Why the Golden Retriever Club of Canada is the national club, and why a U.S. CARE list is not a Canadian rescue directory.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grca-care", "parent-health-tests", "importing-a-puppy", "choosing-a-breeder-or-rescue"],
  sources: [s.grccHome, s.grcaCare],
  faqs: [
    {
      question: "Is GRCC the same as GRCA?",
      answer:
        "No. The Golden Retriever Club of Canada says it is the national breed club recognized by the Canadian Kennel Club. GRCA is the AKC parent club in the United States. CARE is GRCA’s list of affiliated U.S. rescues. A Canadian search does not start by copying that list.",
    },
    {
      question: "Are the health tests the same letters?",
      answer:
        "Not automatically. The parent-test article is the GRCA list used in the United States: hips, elbows, heart, and eyes, on that timetable. A Canadian breeder may use Canadian Kennel Club or other registries. Ask which certificate you are being shown. “We do not use OFA” is not the same sentence as “we do not test.”",
    },
    {
      question: "Will this page list Canadian rescues?",
      answer:
        "No. A directory this site has not checked would be an invented list. Start at the club’s own site and at rescues you can read yourself. The CARE article explains what a U.S. affiliation is, so you do not treat it as a Canadian license.",
    },
  ],
  sections: [
    {
      heading: "The Canadian club",
      paragraphs: [
        "The Golden Retriever Club of Canada describes itself as the national breed club, recognized by the Canadian Kennel Club, devoted to the breed. Its site is where Canadian membership, breeder information, and the club’s own events are published. This page will not copy a breeder roster from that site. Rosters change, and a name on a list is not a clearance.",
        "The history page on this site records the breed’s early years in Canada. Recognition dates are there. They do not pick a puppy.",
      ],
      links: [{ href: "/history/arrival-in-north-america", label: "Arrival in North America" }],
    },
    {
      heading: "CARE is a U.S. list",
      paragraphs: [
        "GRCA CARE publishes criteria and a list of affiliated Golden rescues. The CARE article is how that affiliation works, and what it does not guarantee. It is not a map of Canada. A group that rescues Goldens in a Canadian province should be read on its own site.",
        "If you are bringing a dog across the border, the importing article is the warning: government rules change, and this site will not reprint them. A club listing is not an import permit.",
      ],
      links: [
        { href: "/library/grca-care", label: "GRCA CARE" },
        { href: "/library/importing-a-puppy", label: "Importing a puppy" },
      ],
    },
    {
      heading: "The questions that do travel",
      paragraphs: [
        "Meet the puppy with the mother if you can. Ask for hips, elbows, heart, and eyes in whatever form that club uses, and look them up. Read the contract before you pay. The choosing article is that visit, written for a U.S. reader and still the right questions.",
        "Do not pay a shipping broker who appears after you have said yes. The puppy-scam article is that pattern, and distance makes it easier.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or rescue" },
        { href: "/library/puppy-scams", label: "Puppy scams" },
      ],
    },
  ],
};
