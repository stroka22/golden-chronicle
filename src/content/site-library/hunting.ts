import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const hunting: LibraryArticle = {
  slug: "hunting",
  title: "Hunting with a Golden Retriever",
  description:
    "The breed standard’s hunting dog, the AKC retriever tests that score that job, and why this page will not teach wingshooting.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["hunt-tests", "field-and-show-golden-retrievers", "trained-retrieve", "noise-fear"],
  sources: [s.akcStandard, s.akcHuntJoin, s.akcRetrievers],
  faqs: [
    {
      question: "Is a Golden an upland dog or a waterfowl dog?",
      answer:
        "The AKC standard calls the breed primarily a hunting dog. The structured sport this site can describe from the regulations is the retriever hunt test and the field trial, which score retrieves. This page will not invent a separate upland rulebook or a list of birds.",
    },
    {
      question: "Can I start a puppy on gunfire?",
      answer:
        "No. Gunfire is a loud noise. The noise-fear article is how fear of sound gets worse when you flood a dog. A hunt test also has an age: six months is the entry minimum, not a readiness date.",
    },
    {
      question: "Do I need a title before a real hunt?",
      answer:
        "A title is not a hunting license, and a license is not a title. Land, seasons, and firearms are the law where you are. This site will not summarize them.",
    },
  ],
  sections: [
    {
      heading: "The job in the standard",
      paragraphs: [
        "The AKC breed standard says a Golden Retriever is primarily a hunting dog and should be shown in hard working condition. That sentence is about purpose and condition. It is not a permission slip to take a puppy into the field, and it is not a second breed called a field Golden. The field-and-show article is that split.",
        "Carrying a bumper to your hand is the pet-sized piece of the same job. The trained-retrieve article is how to teach the give-back. A game of keep-away is not a retrieve.",
      ],
      links: [
        { href: "/library/field-and-show-golden-retrievers", label: "Field and show" },
        { href: "/library/trained-retrieve", label: "A trained retrieve" },
      ],
    },
    {
      heading: "The test that is already written down",
      paragraphs: [
        "AKC retriever hunting tests award a qualifying score when the dog meets the standard for that level. Field trials place dogs against one another. The hunt-test article has the ages, the title counts, and the live-bird requirement at Senior and Master. Read that page before you enter. This page will not reprint the regulations.",
        "A walk in bird cover with a pet Golden is not those events. It is also not a reason to skip leash laws, heat limits, or the growth-plate limits on a young dog.",
      ],
      links: [
        { href: "/library/hunt-tests", label: "Hunt tests" },
        { href: "/library/overexercise", label: "Overexercise" },
      ],
    },
    {
      heading: "What this site will not teach",
      paragraphs: [
        "Firearm handling, seasons, and where you may hunt are not dog-training topics. Learn them from the agency that enforces them. Do not buy a “hunting Golden” story from a seller who will not show parent clearances. The parents’ hips, elbows, eyes, and heart still matter if the dog’s job is a marsh.",
        "If the dog is afraid of thunder or trucks, do not add a shotgun to find out. The noise article is the stop.",
      ],
      links: [
        { href: "/library/noise-fear", label: "Noise fear" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
  ],
};
