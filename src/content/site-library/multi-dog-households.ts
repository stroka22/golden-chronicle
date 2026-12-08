import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const multiDogHouseholds: LibraryArticle = {
  slug: "multi-dog-households",
  title: "Multi-dog households",
  description:
    "A second Golden is a second dog: another outing, another training plan, and not a treatment for the first dog’s distress.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["one-or-two-goldens", "resource-guarding", "separation-anxiety", "goldens-and-cats"],
  sources: [s.akcRightForYou, s.avsabHumaneTraining],
  faqs: [
    {
      question: "Will a second dog cure separation anxiety?",
      answer:
        "No. The separation article is distress when you leave. Another dog can become a second panicked animal, or a roommate the first dog guards. Treat the panic. Do not add a puppy as the medicine.",
    },
    {
      question: "Should they share bowls and chews?",
      answer:
        "Not at the start, and not if either dog stiffens. The resource-guarding article is why meals and long chews happen apart. A friendly breed is not a promise about food.",
    },
    {
      question: "How do I introduce them?",
      answer:
        "Neutral ground if you can, leashes, and a short first meeting you can end. Parallel walks. Separate crates. The resident-dog article is the version when one dog already lives there. Do not put them in a room to “sort it out.”",
    },
    {
      question: "Two puppies at once?",
      answer:
        "That is its own article. Two untrained puppies practice on each other. It is a harder first year, not a shortcut. Read that page before you take littermates because they look sad apart.",
    },
  ],
  sections: [
    {
      heading: "Two dogs, two of the work",
      paragraphs: [
        "The AKC’s fit-for-you guide describes one Golden as an active, social dog who gets bored without a real day. A second Golden does not split that job in half. You still walk, train, and brush each of them. They may play, and play is not a substitute for the outing you owe or for the settle skill each dog needs when the other is asleep.",
        "Cost, space, and time are the honest filter. This page will not quote a price. It will say the crate, the vet, and the training class happen twice. If the first dog’s week is already thin, the second dog makes it thinner.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/can-goldens-be-left-alone", label: "Can Goldens be left alone?" },
      ],
    },
    {
      heading: "Resources and rest",
      paragraphs: [
        "Feed apart. Chew apart. Give each dog a bed the other can be kept off. AVSAB’s reward-based approach still applies: pay calm near each other, and do not punish a growl by forcing the dogs together. A growl over a toy is information. The guarding article is what to do with it.",
        "A dog who cannot leave the game will practice rude play until someone is hurt. End the session while it is still play. Separate crates at night are reasonable for years, not a failure of bonding. The cat article’s rule is the same idea: unsupervised is a later privilege.",
      ],
      links: [
        { href: "/library/resource-guarding", label: "Resource guarding" },
        { href: "/library/goldens-and-cats", label: "Living with a cat" },
      ],
    },
    {
      heading: "When the house is already tense",
      paragraphs: [
        "Fights, a dog who cannot walk past the other, or a new limp after play are a veterinary visit and a management reset the same day. Separate them when you cannot watch. The hire-a-trainer article is the referral if you are afraid. Do not wait for them to “work it out” unsupervised.",
        "If you are deciding whether to add a dog, meet the adults and picture the worst week, not the photo. The one-or-two article is that decision. A second Golden can be a joy. It is not a tool.",
      ],
      links: [
        { href: "/library/one-or-two-goldens", label: "One Golden or two" },
        { href: "/library/when-to-hire-a-trainer", label: "When to hire a trainer" },
        { href: "/library/two-puppies-at-once", label: "Two puppies at once" },
      ],
    },
  ],
};
