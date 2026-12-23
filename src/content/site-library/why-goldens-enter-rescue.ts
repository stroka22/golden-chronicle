import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whyGoldensEnterRescue: LibraryArticle = {
  slug: "why-goldens-enter-rescue",
  title: "Why Goldens enter rescue",
  description:
    "Why this site will not publish a surrender census, and what to ask the rescue that actually has the dog.",
  metaTitle: "Why Golden Retrievers End Up in Rescue · Golden Chronicle",
  metaDescription:
    "Why do Golden Retrievers end up in rescue? Why this site won’t publish a surrender census, and questions to ask the rescue that actually has the dog.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["rehoming", "adopting-a-golden-retriever", "first-30-days-rescue", "grca-care"],
  sources: [s.grcaCare],
  faqs: [
    {
      question: "What percentage of Goldens are surrendered for behavior?",
      answer:
        "This page will not print a percentage. No source used here publishes a national census of why Golden Retrievers enter rescue, and a round number would be invented.",
    },
    {
      question: "Does “owner surrender” mean the dog is easier?",
      answer:
        "It means a person gave the dog up. It does not describe health, training, or temperament. Ask what the rescue observed.",
    },
    {
      question: "Should I avoid a dog with an unknown history?",
      answer:
        "Unknown is an honest answer. A detailed story that no one can support is worse. Plan the first month as if you are learning the dog, because you are.",
    },
  ],
  sections: [
    {
      heading: "No national ranking",
      paragraphs: [
        "People ask for the main reason Goldens land in rescue, as if one answer would tell them which dog to pick. Housing, time, a new baby, a move, medical bills, and behavior all show up in individual stories. This site will not rank them. The Golden Retriever Club of America describes CARE as a committee and a list of affiliated groups, not as a database of surrender causes.",
        "The useful sentence is the one the group can support for this dog: what they saw, what a veterinarian documented, and what they do not know.",
      ],
      links: [{ href: "/library/grca-care", label: "GRCA CARE" }],
    },
    {
      heading: "Questions that are fair",
      paragraphs: [
        "Ask why the dog is available, how long the group has known the dog, and whether a bite, a resource-guard, or a house-training gap was observed. Ask about heartworm treatment, orthopedic pain, and cancer workups the same way you would ask a breeder about hips. “Good with kids” needs the detail in the kids article, not a slogan.",
        "If you are the person who can no longer keep a Golden, the rehoming article is the careful path. A rescue is not a drop box, and a parking-lot rehome is not a rescue.",
      ],
      links: [
        { href: "/library/rehoming", label: "Rehoming" },
        { href: "/library/good-with-kids", label: "Good with kids" },
      ],
    },
    {
      heading: "After the dog comes home",
      paragraphs: [
        "The first 30 days are for decompression, not for a full training overhaul or a crowded party. A reason for surrender does not expire on the car ride. If the story was “too much energy,” read the exercise and alone-time articles before you repeat the mismatch.",
        "Rescue puppies are a separate page. A young dog from a shelter still needs the same vaccine and socialization timing as any puppy.",
      ],
      links: [
        { href: "/library/first-30-days-rescue", label: "The first 30 days" },
        { href: "/library/rescue-puppies", label: "Rescue puppies" },
      ],
    },
  ],
};
