import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenVsStandardPoodle: LibraryArticle = {
  slug: "golden-vs-standard-poodle",
  title: "Golden Retriever vs Standard Poodle",
  description:
    "Two different breeds. A Golden’s double coat sheds. A Poodle’s curly coat is not a hypoallergenic guarantee, and a cross is neither dog.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["are-goldens-hypoallergenic", "golden-retriever-vs-goldendoodle", "grooming-and-shedding", "how-big-do-goldens-get"],
  sources: [s.akcStandard, s.akcHypoallergenic, s.akcGrooming, s.merckAdrenal],
  faqs: [
    {
      question: "Is a Standard Poodle the non-shedding Golden?",
      answer:
        "No. They are different breeds. The Golden standard describes a dense, water-repellent double coat with feathering. The AKC says there is no completely hypoallergenic dog, and that allergy can be to dander and saliva, not only to hair on the floor. A curly coat that is clipped is a different grooming job. It is not a medical clearance.",
    },
    {
      question: "Which is bigger?",
      answer:
        "This page quotes the Golden standard only: males 23 to 24 inches and 65 to 75 pounds, females 21½ to 22½ inches and 55 to 65 pounds. A Standard Poodle is a large dog too. Read that breed’s own standard for its height and weight instead of trusting a comparison chart. Many pets of both breeds fall outside the show ideal.",
    },
    {
      question: "Do Poodles avoid the Golden’s health list?",
      answer:
        "They have their own. Merck’s adrenal-gland page says Addison’s disease may be inherited in Standard Poodles, among other breeds, and that it can be seen in any breed. Goldens have the orthopedic and cancer conversation in the common-health article. Neither list makes the other breed the safe one.",
    },
    {
      question: "Is a Goldendoodle the compromise?",
      answer:
        "A cross is a third animal, with no standard of its own. The Goldendoodle article is why the coat cannot be promised and why “hypoallergenic” is marketing. If you want a Golden, get a Golden. If you want a Poodle, get a Poodle.",
    },
  ],
  sections: [
    {
      heading: "Start with the coat, because that is why people compare them",
      paragraphs: [
        "The search usually means “I want a friendly dog and I do not want hair.” A Golden Retriever’s coat, in the AKC standard and the grooming guide, is a dense, water-repellent double coat with a good undercoat and moderate feathering. It sheds through the year and blows the undercoat. That is not a grooming failure.",
        "A Poodle’s coat is a different material and a different calendar: curly hair that is traditionally clipped, not a Golden coat with the feathering scissored off. The AKC’s hypoallergenic article still applies to both. There is no completely hypoallergenic dog. Dander and saliva are part of the allergy, not only the hair you can see. Spend time with adult dogs of the breed you think you want, with the allergic person in the room.",
      ],
      links: [
        { href: "/library/are-goldens-hypoallergenic", label: "Are Golden Retrievers hypoallergenic?" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
    {
      heading: "Size and work are not interchangeable",
      paragraphs: [
        "A Golden in the standard is a substantial dog, in the ranges above. The size article is the pet-owner version: most Goldens weigh between 55 and 75 pounds. A Standard Poodle is not a small substitute. If the household needs a dog who can be lifted every day, neither breed is the automatic answer. Read the Poodle standard yourself before you decide the curly dog is the lighter one.",
        "Both breeds are active and people-oriented in the way their clubs describe them. That is not a score this site can cite for “easier.” Meet adults. Ask about barking, grooming appointments, and what a real week of exercise looks like. The Golden exercise article is the outing this breed expects. A Poodle owner should ask the same question of that breed.",
      ],
      links: [
        { href: "/library/how-big-do-goldens-get", label: "How big do Golden Retrievers get?" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "Health lists are not a winner",
      paragraphs: [
        "Merck’s owner page on adrenal disorders says Addison’s disease, a deficiency of adrenal hormones, may be inherited in Standard Poodles and several other breeds it names, and that the disease can be seen in any breed. Goldens are not on that particular sentence. Goldens have a different published list: hips, elbows, eyes, heart, and the cancer conversation GRCA keeps in the open. Trading one breed’s list for the other’s is not safety.",
        "A Goldendoodle inherits neither warranty. The doodle article is the cross. Buy the breed you can name, from people who can show health records for that breed, or adopt an adult whose veterinary history you can read.",
      ],
      links: [
        { href: "/library/addisons-disease", label: "Addison’s disease" },
        { href: "/library/golden-retriever-vs-goldendoodle", label: "Golden Retriever vs Goldendoodle" },
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
      ],
    },
  ],
};
