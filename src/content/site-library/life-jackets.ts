import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const lifeJackets: LibraryArticle = {
  slug: "life-jackets",
  title: "Life jackets for a Golden",
  description:
    "Why the AKC treats a canine life jacket as the first piece of swimming gear, and how to fit one before the dog needs it.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["swimming-safety", "when-puppies-can-swim", "dock-diving", "do-goldens-like-water"],
  sources: [s.akcSwimming],
  faqs: [
    {
      question: "Does a retriever need a life jacket?",
      answer:
        "The swimming article, using the AKC, treats a canine life jacket as the first piece of equipment, not as a crutch for a weak swimmer only. Many Goldens swim well. A jacket is flotation and a handle when they do not. Liking water is not a reason to skip it on a boat or in open water.",
    },
    {
      question: "How should it fit?",
      answer:
        "Fit it at home. The AKC guidance the swimming article follows says a loose vest rides up over the head and a tight one changes the stroke and rubs. Let the dog wear it indoors with treats before it means “we are going in.” You should be able to grab a handle without the dog backing out of it.",
    },
    {
      question: "Is a jacket enough?",
      answer:
        "No. Someone watches. The dog knows an exit. The session ends before exhaustion. A jacket does not replace a fence around a pool, and it does not make a solar cover a surface. The swimming article is the rest of that list.",
    },
    {
      question: "What about a puppy?",
      answer:
        "A puppy can wear a fitted vest for a short, supervised introduction. They should not swim for exercise like an adult. If they shiver, leave. The puppy-swim article is that limit. A vest is not a cue to throw them in.",
    },
  ],
  sections: [
    {
      heading: "Flotation before bravery",
      paragraphs: [
        "The American Kennel Club’s swimming guidance, as this site uses it, starts with a life jacket and an entry the dog chooses. Jackets that cover more of the dog help with flotation and visibility on boats. Lighter vests are described as more comfortable for calm pool time. Either way, the fit happens in the living room. A Golden who first meets the vest at the dock is meeting two scary things at once.",
        "This page will not name a brand or a size chart. Measure the dog. A jacket that fit at one year may not fit at three. Recheck it the way you recheck a harness.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/do-goldens-like-water", label: "Do Goldens like water?" },
      ],
    },
    {
      heading: "Boats and water the dog cannot climb out of",
      paragraphs: [
        "On a boat, the swimming article says the vest stays on. A Golden who falls from a moving boat is a large body in a wake, and many ladders are a poor fit for a dog. Practice boarding from the platform while you are still tied to the dock. The handle on the jacket is how you lift, not a decoration.",
        "Canals, bulkheads, and pool edges without steps are where dogs drown in sight of people. Show the exit. A jacket gives you time. It does not teach the steps. Repeat the exit at the start of the season while the dog is fresh.",
      ],
      links: [
        { href: "/library/dock-diving", label: "Dock diving with a Golden Retriever" },
        { href: "/library/harmful-algae", label: "Algae and lakes" },
      ],
    },
    {
      heading: "What the jacket does not do",
      paragraphs: [
        "It does not make cold water warm, or algae safe, or a tired dog a good decision-maker. End the swim while it is a game. Dry the ears you can see. The ear article is the swimmer who smells later. If the dog shivers or stops using the tail after cold water, the swimming article says that dog should see a veterinarian.",
        "Do not use the jacket as a reason to throw a dog in “to cool off.” Heatstroke first aid is not a panicked plunge. The heat article is shade, and a hospital if the dog is in distress. The vest can come on for a controlled swim another day.",
      ],
      links: [
        { href: "/library/when-puppies-can-swim", label: "When a Golden puppy can swim" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/library/heat-safety-in-florida", label: "Heat safety for Goldens in Florida" },
      ],
    },
  ],
};
