import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenVsAustralianShepherd: LibraryArticle = {
  slug: "golden-vs-australian-shepherd",
  title: "Golden Retriever vs Australian Shepherd",
  description:
    "A retriever and a herding breed are different jobs. What the Golden standard actually says, and what this page will not invent about Aussies.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["golden-retriever-vs-labrador", "exercise-needs", "grooming-and-shedding", "apartment-dogs"],
  sources: [s.akcStandard, s.akcAussie, s.akcRightForYou],
  faqs: [
    {
      question: "Is an Australian Shepherd a herding Golden?",
      answer:
        "No. The AKC lists the Australian Shepherd as its own breed. A Golden is a retriever. Read each standard. Do not pick the breed from a coat color or from a “high energy” label that both ads use.",
    },
    {
      question: "Which sheds less?",
      answer:
        "This page will not say. The Golden standard describes a dense coat with an undercoat and feathering, and Goldens shed. What an Australian Shepherd’s coat does is in that standard, not in a Golden article. Short or long is not a hypoallergenic claim for either breed.",
    },
    {
      question: "Are the health tests the same?",
      answer:
        "No. Golden parents, under the GRCA code, need hips, elbows, heart, and eyes. An Australian Shepherd buyer should read that parent club’s list, including whatever eye and genetic tests that club publishes. Do not copy one list onto the other.",
    },
  ],
  sections: [
    {
      heading: "Retriever work is not herding work",
      paragraphs: [
        "The Golden standard calls the breed primarily a hunting dog, shown in hard working condition, with a kindly, eager, self-confident temperament. Carrying objects is part of that history. An Australian Shepherd is a different AKC breed, developed for a different job. A family can love either. The daily work is not interchangeable just because both need a walk.",
        "Meet adult dogs of the breed you think you want. A puppy’s nap is not the adult schedule. The exercise article is the Golden version.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs" },
        { href: "/library/field-and-show-golden-retrievers", label: "What the Golden standard is for" },
      ],
    },
    {
      heading: "Numbers this page will quote",
      paragraphs: [
        "Golden males in the standard are 23 to 24 inches and 65 to 75 pounds. Females are 21½ to 22½ inches and 55 to 65 pounds. The AKC’s “right for you” article says most pets are about 55 to 75 pounds and typically live about 10 to 12 years. Those figures are Goldens only.",
        "This page will not print an Australian Shepherd height, weight, color list, or lifespan. The AKC breed page is where those sentences live. If a comparison chart online has no source under the Aussie column, ignore the column.",
      ],
      links: [{ href: "/library/how-big-do-goldens-get", label: "How big do Goldens get?" }],
    },
    {
      heading: "Coat, apartment, and tests",
      paragraphs: [
        "Goldens are not hypoallergenic, and neither is “a dog with less hair” as a category. The shedding article is the Golden coat. The apartment article is why a retriever’s size and energy are a floor-plan question. Ask the same question of the herding breed with that breed’s own sources.",
        "Parent tests stay with the club. The Golden list is hips, elbows, heart, and eyes. Eye color and merle patterns are not a Golden topic, and this page will not explain them from memory.",
      ],
      links: [
        { href: "/library/are-goldens-hypoallergenic", label: "Are Goldens hypoallergenic?" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
  ],
};
