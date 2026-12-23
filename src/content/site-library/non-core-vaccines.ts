import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const nonCoreVaccines: LibraryArticle = {
  slug: "non-core-vaccines",
  title: "Non-core vaccines",
  description:
    "Why Bordetella, Lyme, and influenza are lifestyle vaccines, and why leptospirosis is not on that list after the AAHA update the core article already describes.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["core-vaccines", "tick-season", "boarding-vs-sitter", "socialization-and-vaccines"],
  sources: [s.aahaCore],
  faqs: [
    {
      question: "Is leptospirosis non-core?",
      answer:
        "Not in the way this site describes the current AAHA guidelines. The core-vaccine article says the 2024 update added leptospirosis to the vaccines recommended for all dogs, alongside distemper, adenovirus, parvovirus, and rabies. Ask your veterinarian how they apply that. Do not copy an older list that still files lepto with the optional shots.",
    },
    {
      question: "Which vaccines are the lifestyle ones?",
      answer:
        "AAHA’s noncore examples, as the core article already names them, include Bordetella, Lyme, and canine influenza. They depend on where the dog lives and what the dog does: boarding, classes, dog parks, or a tick-heavy county. Your clinic’s recommendation is the one that counts.",
    },
    {
      question: "Does a Lyme vaccine replace tick prevention?",
      answer:
        "No. The core article and the tick article both say a Lyme vaccine, where your veterinarian recommends one, does not replace a tick preventive. Ticks carry more than one disease, and a vaccine is not a force field.",
    },
    {
      question: "The boarding kennel requires Bordetella. Is that the same as core?",
      answer:
        "It is a requirement of that place, which is a reason to give it if you will board or take a class, not a reason to call it core. Ask how far ahead they want it, and tell your veterinarian. The boarding article is the rest of choosing a place. Do not start a series the night before drop-off and hope the timing works.",
    },
  ],
  sections: [
    {
      heading: "Core is already a different article",
      paragraphs: [
        "The core-vaccine page is distemper, adenovirus, parvovirus, rabies, and leptospirosis as AAHA’s guidelines present them after the 2024 update that moved leptospirosis onto the recommended-for-all-dogs list. This page will not repeat the puppy series. It is the vaccines that are not on that list because not every dog’s life includes the risk.",
        "AAHA sorts those as noncore. The examples already named on this site are Bordetella, Lyme, and influenza. “Noncore” means discuss it. It does not mean skip it, and it does not mean give every one because a chart online listed them.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for Golden Retrievers" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
    {
      heading: "Match the shot to the week",
      paragraphs: [
        "A Golden who will take a class, board, or use a daycare is the dog people vaccinate against kennel cough for. Bordetella is the name you will hear. Ask your veterinarian which product they use and when it needs to be given before the first day. A kennel’s form is a clue. It is not a prescription written for this puppy’s whole life.",
        "Influenza is the same kind of question: exposure to other dogs, and whether that virus is a concern where you live this year. Lyme is a question about ticks. The tick-season article is why prevention still matters if you vaccinate. Copying a schedule from a forum in another climate is how dogs get the wrong plan. That sentence is already on the core page because it is the whole point.",
      ],
      links: [
        { href: "/library/boarding-vs-sitter", label: "Boarding versus a sitter" },
        { href: "/library/tick-season", label: "Tick season and Golden Retrievers" },
        { href: "/library/socialization-and-vaccines", label: "Socialization during the vaccine series" },
      ],
    },
    {
      heading: "What to ask, and what not to stack on your own",
      paragraphs: [
        "At the wellness visit, ask which noncore vaccines they recommend for this county and this dog, which ones they do not, and when the next one is due. Write it down. A puppy in the middle of the core series should not collect extra shots because a neighbor’s dog had them. Your veterinarian can say whether a given week is a reasonable time.",
        "Reactions are a reason to call the clinic, not a reason to diagnose from a search. This page will not list drug names or doses. If the dog is vomiting, collapsing, or having trouble breathing after a vaccine, that is the same urgent call as any other collapse. The collapse article is the car, not a wait in the parking lot.",
      ],
      links: [
        { href: "/library/wellness-visit-checklist", label: "How to use a wellness visit" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
      ],
    },
  ],
};
