import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const nationalSpecialty: LibraryArticle = {
  slug: "national-specialty",
  heroImage: {
    src: "/images/articles/golden-retriever-conformation-show-ring-lawn.webp",
    alt: "A well-groomed show-line Golden Retriever standing stacked on a manicured lawn at an outdoor dog show with white tents behind",
    caption: "A show-line Golden posed on the lawn at an outdoor conformation show.",
  },
  title: "The national specialty",
  description:
    "What a parent-club specialty is for, and why dates and judges live on the organizer’s page.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["what-a-parent-club-does", "conformation-for-pet-owners", "golden-retriever-foundation", "field-and-show-golden-retrievers"],
  sources: [s.grcaAbout, s.akcGolden],
  faqs: [
    {
      question: "What is a national specialty?",
      answer:
        "It is the parent club’s own show, not a pet festival and not the Westminster dog show. For Goldens in the United States, the AKC names the Golden Retriever Club of America as the parent club. Dates, judges, and which performance events are offered that year are on the club’s current announcement. This page will not copy them.",
    },
    {
      question: "Can a pet owner go?",
      answer:
        "Spectators follow the host club’s rules for that year. Entering a dog is a different question: conformation entries follow AKC show rules, and a limited-registration dog cannot enter breed competition. Read the premium list before you travel.",
    },
    {
      question: "Does this site list the specialty?",
      answer:
        "The events page on this site says it will list a specialty only when it can link the organizer’s own page. Until that calendar is up, use the club’s site. A social post with a date and no organizer is not the premium.",
    },
  ],
  sections: [
    {
      heading: "The club’s show",
      paragraphs: [
        "The AKC says the Golden Retriever Club of America, founded in 1938, is the parent club. GRCA describes itself as the guardian of the breed standard and the code of ethics. A national specialty is that club’s annual conformation show, often with performance events beside it. Regional specialties are smaller versions. None of those sentences is a schedule.",
        "This site’s events page is explicit: it will list an event only when it can point at the organizer. The coming-soon note names the GRCA National Specialty and regional specialties as the kind of event that belongs there.",
      ],
      links: [
        { href: "/events", label: "Events" },
        { href: "/library/what-a-parent-club-does", label: "What a parent club does" },
      ],
    },
    {
      heading: "What you would be watching",
      paragraphs: [
        "Conformation at a specialty uses the same Golden standard as any other AKC breed ring: a hunting dog in working condition. The conformation article is why a pet does not need to enter, and why limited registration closes the breed ring.",
        "Performance events that may be held the same week, such as obedience or hunt tests, have their own articles and their own rules. Do not assume a specialty week is only a beauty contest, and do not assume your dog is entered because you bought a ticket to watch.",
      ],
      links: [{ href: "/library/conformation-for-pet-owners", label: "Conformation for pet owners" }],
    },
    {
      heading: "Not the foundation, not a health grade",
      paragraphs: [
        "A win at the national is not a hip clearance and not a grant from the Golden Retriever Foundation. Those are different organizations and different pieces of paper. The foundation article is the research and rescue fund. The parent-test article is the clearances.",
        "If you go, follow the club’s site for parking, dogs who are in season, and whether puppies are welcome. This page will not guess.",
      ],
      links: [
        { href: "/library/golden-retriever-foundation", label: "The Golden Retriever Foundation" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
  ],
};
