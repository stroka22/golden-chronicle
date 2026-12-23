import { sources } from "@/content/sources";
import type { GuideChapter } from "@/content/types";

export const trainingAndSocialization: GuideChapter = {
  slug: "training-and-socialization",
  chapter: 8,
  title: "Training and socialization",
  summary:
    "Kind, consistent training from the first day, gentle socialization in the early weeks, and puppy classes that help you both.",
  reviewed: "2026-12-08",
  readingMinutes: 2,
  healthNote: false,
  sections: [
    {
      heading: "Training starts on day one",
      paragraphs: [
        "Goldens are eager, food-motivated, and quick to learn. That makes them a joy to train, and it also means they pick up unwanted habits as quickly as good ones. Every interaction teaches something, so reward what you like with treats, toys, and praise, and calmly prevent or redirect what you do not.",
        "Keep sessions short, just a few minutes at a time, and finish while your puppy is still keen. Several tiny sessions a day work far better than one long one.",
      ],
    },
    {
      heading: "Foundations worth teaching",
      paragraphs: [],
      bullets: [
        "Their name, and coming when called, made worth their while every time.",
        "Sit, down, and settling calmly on a mat.",
        "Walking on a loose leash, practiced at home before the street.",
        "Trading or dropping an item for a reward, which suits a retriever’s busy mouth.",
        "Calm handling of paws, ears, and mouth, for grooming and vet visits.",
        "Short, happy spells alone in a safe space, so being alone never feels frightening.",
      ],
    },
    {
      heading: "Socialization, gently and safely",
      paragraphs: [
        "The American Kennel Club (AKC) recommends gently exposing a Golden puppy to a wide variety of people, places, and situations between about seven weeks and four months of age, to help them grow into a well-adjusted, well-mannered adult. The goal is calm, positive experiences, not as many as possible. Let your puppy watch from a distance, approach at their own pace, and leave whenever they want to.",
        "Until your vet says your puppy’s vaccinations allow it, avoid places where unknown dogs gather. You can still carry your puppy out to see the world, invite friendly visitors over, and arrange play with healthy, vaccinated adult dogs you know.",
      ],
    },
    {
      heading: "Puppy classes",
      paragraphs: [
        "AKC also recommends puppy training classes, which serve as part of socialization and help owners learn to recognize and correct bad habits. Look for a class that uses reward-based methods, keeps groups small, and asks for proof of vaccination, and ask your vet when your puppy can start.",
      ],
    },
    {
      heading: "When to ask for help",
      paragraphs: [
        "If your puppy seems frightened, growls, or struggles to be left alone, ask for help early. Your veterinarian can check for pain or illness and refer you to a qualified trainer or behavior professional. Problems are easiest to solve while they are small.",
      ],
    },
  ],
  sources: [sources.akcGolden],
  library: ["puppy-socialization", "teething-and-mouthing", "training-the-teenage-golden"],
  links: [
    {
      href: "/library/recall",
      label: "Recall for a Golden who loves everyone",
      description: "How to teach come when people and other dogs are more interesting than you.",
    },
    {
      href: "/library/separation-anxiety",
      label: "Separation anxiety in Golden Retrievers",
      description: "Why short, happy time alone is different from panic, and when to ask for help.",
    },
    {
      href: "/library/bite-inhibition",
      label: "Mouthing and bite inhibition after teething",
      description: "What changes once the adult teeth are in and the mouth is still on skin.",
    },
  ],
};
