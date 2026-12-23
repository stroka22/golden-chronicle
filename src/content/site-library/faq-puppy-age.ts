import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const faqPuppyAge: LibraryArticle = {
  slug: "faq-puppy-age",
  title: "What age is a Golden a puppy?",
  description:
    "Why this site will not stamp one birthday, and which clocks the AKC, AAHA, and GRCA are actually using.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["life-stages", "when-full-grown", "when-do-goldens-calm-down", "when-is-a-golden-a-senior"],
  sources: [s.aahaLifeStage, s.akcAdolescent, s.akcLargeBreed, s.grcaEthics, s.akcRightForYou],
  faqs: [
    {
      question: "Is a Golden a puppy until one year?",
      answer:
        "Not as a rule this site will invent. On these pages, puppy means the growing dog: vaccines, house training, and bones that are not finished. Growth plates in large dogs often fuse around 16 to 18 months. One year is a party, not a medical stage.",
    },
    {
      question: "When does adolescence start?",
      answer:
        "The AKC’s adolescent page says the stretch is individual, often from about eight months toward two years. Another AKC article describes a defiant phase from 5 months through 18 months and says some dogs skip it. That is behavior. It is not the day the growth plates close.",
    },
    {
      question: "When is the dog a senior?",
      answer:
        "AAHA defines senior as the last 25 percent of estimated lifespan, not a birthday. This library files senior articles from about eight years so you can find them. The AKC’s typical Golden lifespan is about 10 to 12 years. The senior article keeps those sentences apart.",
    },
  ],
  sections: [
    {
      heading: "Several clocks",
      paragraphs: [
        "People want one age: puppy, then adult. A Golden is on more than one clock. The body is still growing well after the dog looks big. The AKC large-breed guidance puts growth-plate fusion often around 16 to 18 months in large dogs. GRCA’s code says breeding dogs are generally not mature until about two years, which is also when final hip and elbow numbers are read.",
        "The life-stages article is the filing system this site uses. Use it to find a page. Do not use it as a diagnosis.",
      ],
      links: [
        { href: "/library/life-stages", label: "Life stages" },
        { href: "/library/when-full-grown", label: "When is a Golden full grown?" },
      ],
    },
    {
      heading: "The teenage months are not a stage in the chart",
      paragraphs: [
        "Adolescence is real and uneven. The AKC describes it as often beginning around eight months and running toward two years, and a second article allows a window from 5 to 18 months that some dogs never show. The calm-down article is that behavior, including why it is not spite.",
        "A dog can be an adolescent and still have open growth plates. Do not add mileage because the dog is “acting grown.”",
      ],
      links: [{ href: "/library/when-do-goldens-calm-down", label: "When do Goldens calm down?" }],
    },
    {
      heading: "Senior is the last quarter, not a muzzle",
      paragraphs: [
        "AAHA’s life-stage guidelines define senior as the last 25 percent of a dog’s estimated lifespan through the end of life. There is no single birthday. A gray face does not set it. The senior article and the gray-muzzle article are those two different facts.",
        "If you are buying a puppy, “puppy” on a listing should mean a young dog with a vaccine record you can read, not a marketing age. Ask the birth date.",
      ],
      links: [
        { href: "/library/when-is-a-golden-a-senior", label: "When a Golden becomes a senior" },
        { href: "/library/gray-muzzle", label: "A gray muzzle" },
      ],
    },
  ],
};
