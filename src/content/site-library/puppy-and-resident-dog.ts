import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyAndResidentDog: LibraryArticle = {
  slug: "puppy-and-resident-dog",
  title: "A puppy and a resident dog",
  description:
    "How to bring a Golden puppy home to a dog who already lives there, without making the resident dog compete or parent.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["multi-dog-households", "puppy-weeks-8-to-10", "resource-guarding", "two-puppies-at-once"],
  sources: [s.avsabHumaneTraining, s.akcRightForYou],
  faqs: [
    {
      question: "Should the older dog teach the puppy?",
      answer:
        "No. You teach the puppy. The resident dog is allowed to leave, to keep a chew, and to skip the game. An older Golden is not a trainer, and a growl that says “enough” is information. Do not punish that growl by forcing them back together.",
    },
    {
      question: "Where should they meet?",
      answer:
        "A neutral walk, if the resident is sound enough, beats a puppy exploding into the resident’s living room. Leashes. Short. End while both can still take food or look relaxed. Then separate rest. The multi-dog article is the same first week.",
    },
    {
      question: "The puppy will not leave the older dog alone.",
      answer:
        "That is your job to interrupt. A pen or a crate gives the resident a door. Pick the puppy up or leash the puppy out of the older dog’s bed. Do not wait for the older dog to snarl the lesson. AVSAB’s approach is to arrange the environment and reinforce the calm, not to let them “sort it out.”",
    },
    {
      question: "The older dog is stiff or elderly.",
      answer:
        "Then the puppy’s play is a pain risk. The arthritis and pain articles are that dog. Shorter overlaps, more separation, and a veterinarian if the resident starts limping or hiding. A puppy is not a fountain of youth.",
    },
  ],
  sections: [
    {
      heading: "The resident dog had a life first",
      paragraphs: [
        "A new Golden puppy is a disruption with teeth. The dog who already lives in the house did not ask for a full-time toddler. Keep the resident’s walk, bed, and chew. The AKC’s picture of a Golden is an active dog; the resident may also be older than that picture. Match the introduction to the dog you have, not to a highlight of two puppies playing.",
        "Give the puppy the weeks-8-to-10 plan: sleep, toilet, short training. Do not hand that whole plan to the other dog. You are the constant. The other dog is allowed to opt out.",
      ],
      links: [
        { href: "/library/puppy-weeks-8-to-10", label: "A Golden puppy at 8 to 10 weeks" },
        { href: "/library/multi-dog-households", label: "Multi-dog households" },
      ],
    },
    {
      heading: "Separate resources, shared calm",
      paragraphs: [
        "Feed in different rooms. Chews happen where the other dog cannot reach them. The guarding article is why a friendly adult can still snarl over a bone when a puppy arrives. Baby gates are management, which AVSAB treats as part of training, not as a failure.",
        "Pay the resident for looking at the puppy calmly. End the session when the puppy gets rude or the adult gets stiff. A stiff body, a hard stare, or a lip lift is the stop. Do not scold the warning and then act surprised by a snap.",
      ],
      links: [
        { href: "/library/resource-guarding", label: "Resource guarding" },
        { href: "/library/force-free-training", label: "Force-free training, what the words mean" },
      ],
    },
    {
      heading: "The first month is mostly doors",
      paragraphs: [
        "Unsupervised time is a later privilege, the same rule as the cat article. Crates and pens mean you can leave the house without hoping. Film a short overlap if you are unsure whether the play is play. If you are afraid, separate them and use the hire-a-trainer article.",
        "A second puppy is not required to “give the first puppy a friend.” The two-puppy article is why adding another baby is the harder version. One resident and one new puppy, managed, is enough project.",
      ],
      links: [
        { href: "/library/when-to-hire-a-trainer", label: "When to hire a trainer" },
        { href: "/library/two-puppies-at-once", label: "Two puppies at once" },
        { href: "/library/arthritis", label: "Arthritis in dogs" },
      ],
    },
  ],
};
