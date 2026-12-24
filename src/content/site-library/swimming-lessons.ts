import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const swimmingLessons: LibraryArticle = {
  slug: "swimming-lessons",
  title: "Swimming lessons for a Golden",
  description:
    "What a swimming lesson is allowed to be: a vest, an exit, a choice to get in, and a session that ends while it is still a game.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["swimming-safety", "when-puppies-can-swim", "life-jackets", "do-goldens-like-water"],
  sources: [s.akcSwimming],
  faqs: [
    {
      question: "Does a Golden need lessons?",
      answer:
        "Many swim. Many is not all, and a bloodline is not a lesson. The swimming article says to teach the exit before the middle. A class can help if it follows that order. A class that throws dogs in is not a lesson. It is the thing the AKC approach is built to avoid.",
    },
    {
      question: "What should the first session include?",
      answer:
        "A life jacket fitted at home first, a place where the dog can stand, a person in the water, and an exit the dog practices while fresh. Do not pull the dog in. End while it is still a game. The life-jacket article is the fit. The vest is not a reason to skip the exit.",
    },
    {
      question: "Can a puppy take the same class as an adult?",
      answer:
        "Not the exercise version. Puppies can be introduced gently and should not swim for conditioning the way an adult might. Short, warm, supervised. If the puppy shivers, leave. The puppy-swim article is that limit. Ask the instructor whether the class is introduction or laps.",
    },
    {
      question: "What if he hates it?",
      answer:
        "Stop. A Golden is allowed not to love water. Forcing a retrieve off a dock teaches panic. Shallow water he chooses is a complete lesson. You do not need a certificate.",
    },
  ],
  sections: [
    {
      heading: "A lesson is the exit, then the middle",
      paragraphs: [
        "The American Kennel Club’s swimming guidance, as the swimming-safety article uses it, starts with a flotation vest and an entry the dog chooses. Pools, canals, and boat ladders are where dogs drown in sight of people because they can paddle and cannot find the steps. A useful lesson shows the steps, practices climbing out while the dog is fresh, and repeats that until it is boring. Distance comes after.",
        "Fit the jacket at home with treats. A loose vest rides up. A tight one changes the stroke. The life-jacket article is that fitting. The first day at the water is a bad day to meet the vest.",
      ],
      links: [
        { href: "/library/golden-retriever-afraid-of-water", label: "Golden Retriever afraid of water" },
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/life-jackets", label: "Life jackets for a Golden" },
      ],
    },
    {
      heading: "How to recognize a bad class",
      paragraphs: [
        "Dogs thrown in. No one in the water. No practiced exit. A group so large that your dog is not watched. A promise that every retriever will swim by the end of the hour. Those are not the AKC approach. You can leave. Your dog does not owe a stranger a retrieve.",
        "Ask what they do when a dog refuses. The right answer is stop, not a push. Ask whether life jackets are required in water the dog cannot stand in. Ask how they end the session. “Until they’re tired” is the wrong end. Tired dogs in water make poor decisions, which the swimming article already says.",
      ],
      links: [
        { href: "/library/do-goldens-like-water", label: "Do Goldens like water?" },
        { href: "/library/when-puppies-can-swim", label: "When a Golden puppy can swim" },
      ],
    },
    {
      heading: "After the lesson",
      paragraphs: [
        "Rinse the coat. Dry the ears you can see. One class does not mean the ears are fine forever. The ear article is the swimmer who smells later. Lakes add the algae article. A pool with a cover is not a surface the dog may walk on.",
        "You can also teach this yourself in shallow water if you will follow the same rules: vest, exit, choice, short. A lesson is optional. The exit is not.",
      ],
      links: [
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/library/harmful-algae", label: "Algae and lakes" },
      ],
    },
  ],
};
