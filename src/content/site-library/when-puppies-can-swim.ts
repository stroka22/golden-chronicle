import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whenPuppiesCanSwim: LibraryArticle = {
  slug: "when-puppies-can-swim",
  title: "When a Golden puppy can swim",
  description:
    "How the swimming article introduces a puppy to water: a vest, an exit, a short warm paddle, and no age in weeks invented here.",
  stage: "puppy",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["swimming-safety", "ear-infections", "exercise-needs", "harmful-algae"],
  sources: [s.akcSwimming, s.akcLargeBreed],
  faqs: [
    {
      question: "At what age can a Golden puppy swim?",
      answer:
        "This page will not invent a week. The swimming article says puppies can be introduced gently and should not swim for exercise the way an adult might. Short, warm, supervised paddles. If the puppy shivers, leave. Ask your veterinarian if this puppy has a reason to wait.",
    },
    {
      question: "Should I throw him in so he learns?",
      answer:
        "No. The American Kennel Club’s swimming guidance, as the swimming article uses it, starts with a vest and an entry the dog chooses. Tossing a puppy off a dock can create a dog who fears water or a dog who panics and climbs you. Teach the exit before the middle.",
    },
    {
      question: "Does a retriever puppy already know how?",
      answer:
        "A bloodline is not a lesson. Many Goldens love water. Many is not all, and a puppy who has never seen a pool does not inherit a map of the steps. Stay in the water with them. Do not pull them in.",
    },
    {
      question: "What about ears and lakes?",
      answer:
        "Swimming is one reason ear infections show up, which the ear article already says. Rinse and dry what you can see. Natural water adds the algae article and the wildlife cautions in the swimming article. A puppy does not get a longer session because the lake looks calm.",
    },
  ],
  sections: [
    {
      heading: "Gentle, short, and not a workout",
      paragraphs: [
        "The swimming-safety article is the full set of rules. The puppy paragraph is the one people skip: puppies can be introduced gently and should not be asked to swim for exercise the way an adult might. Growth plates, cold, and exhaustion are the reasons it gives for short, warm, supervised paddles. If the puppy shivers, you leave. There is another day.",
        "The exercise articles are why this is not a conditioning session. The AKC large-breed guidance they cite treats repetitive impact while a puppy is growing as something to avoid. A swim that continues until the puppy is spent is that problem in the water. End while it is still a game.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/knowledge/exercise-while-growing", label: "Exercise while growing" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "The exit, the vest, and a person in the water",
      paragraphs: [
        "The AKC approach the swimming article follows is a flotation vest, fitted at home first, and a first experience that is fun rather than scary. Show the steps or the ramp before you care about distance. A puppy who can paddle and cannot climb out is not a safe swimmer. Practice the exit while they are fresh.",
        "Do not pull the puppy into water they are refusing. Start where they can stand. You are in the water, not on the deck with a phone. A home pool still needs a person whose job is the puppy, or the puppy is inside. Solar covers are not a surface. That warning is already in the swimming article, and a small dog is easier to lose under one.",
      ],
      links: [
        { href: "/library/puppy-proofing", label: "Puppy-proofing a house" },
        { href: "/library/heat-safety-in-florida", label: "Heat safety in Florida" },
      ],
    },
    {
      heading: "Afterward",
      paragraphs: [
        "Rinse the coat with fresh water. Dry the ears you can see without pushing anything down the canal. The ear-infection article is why a swimmer’s ear is a veterinary look when it smells or the puppy shakes and scratches. One paddle does not mean the ears are a project. Ignoring a smelly ear does.",
        "Lakes, canals, and ponds add current, drop-offs, and, in warm months, harmful algae. The algae article is the posted warning you obey. The swimming article’s wildlife cautions apply to a puppy who will wade at the edge. Keep the first swims in water you would put your own face in, and keep them short.",
      ],
      links: [
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/library/harmful-algae", label: "Algae and lakes" },
      ],
    },
  ],
};
