import { sources } from "@/content/sources";
import type { Article } from "@/content/types";

export const puppySocialization: Article = {
  slug: "puppy-socialization",
  title: "Puppy socialization: the early window",
  summary:
    "Gentle, positive experiences with people, places, and sounds in the first months help a Golden grow into a steady adult. Here is how to do it safely while vaccines are still under way.",
  stage: "puppy",
  reviewed: "2026-12-08",
  readingMinutes: 2,
  sections: [
    {
      heading: "Why the early months matter",
      paragraphs: [
        "The American Kennel Club (AKC) advises gently exposing a Golden puppy to a wide variety of people, places, and situations between the ages of seven weeks and four months. Experiences in this window help a puppy grow into a well-adjusted, well-mannered adult.",
        "Goldens are famously friendly, but friendliness still needs practice. A puppy who learns early that the world is safe and interesting is better prepared for vet visits, grooming, travel, and everything else a long life brings.",
      ],
    },
    {
      heading: "Quality matters more than quantity",
      paragraphs: [
        "Socialization is not about meeting as many people or dogs as possible. It is about pleasant, low-pressure experiences, at a distance your puppy is comfortable with.",
        "Let your puppy choose to approach. Pair new sights and sounds with treats or play. If your puppy hides, freezes, or tries to leave, calmly move farther away and try again another day. A short, happy outing is worth more than a long, overwhelming one.",
      ],
    },
    {
      heading: "Safe exposure before vaccines are complete",
      paragraphs: [
        "Your puppy is not fully protected until the vaccine series your veterinarian recommends is complete. That does not mean staying home; it means choosing situations wisely, with your vet’s guidance.",
        "Ask your vet which places and dogs are reasonable for your puppy right now. Places where many unknown dogs come and go, such as dog parks, are worth discussing before your puppy’s vaccines are finished. Meanwhile, you can carry your puppy to watch the world, sit together on a bench outside a shop, take short car rides, and invite healthy, vaccinated adult dogs you know to visit.",
      ],
    },
    {
      heading: "A starter list",
      paragraphs: ["Over the first months, aim for calm, positive meetings with:"],
      bullets: [
        "people of different ages and looks, including people wearing hats or carrying umbrellas, and children who are supervised;",
        "different surfaces, such as grass, gravel, tile, and a few steps;",
        "everyday sounds, such as the vacuum, the doorbell, traffic, and recorded thunder played quietly;",
        "gentle handling of paws, ears, mouth, and tail, which helps with future vet visits and grooming;",
        "brushing, a bath, and the car;",
        "short periods alone, so your puppy learns that you always come back.",
      ],
    },
    {
      heading: "Puppy classes",
      paragraphs: [
        "AKC recommends puppy training classes as part of the socialization process; they also help owners recognize and correct habits early. Look for a class that uses reward-based methods, keeps groups small, and asks for vaccination records.",
      ],
    },
  ],
  sources: [sources.akcGolden, sources.avmaPetOwners],
  links: [
    {
      href: "/library/separation-anxiety",
      label: "Separation anxiety in Golden Retrievers",
      description: "How short, calm time alone differs from panic when you leave, and when to call a veterinarian or a behavior specialist.",
    },
    {
      href: "/library/goldens-and-children",
      label: "Golden Retrievers and children",
      description: "Friendliness is the breed’s aim. Supervision, and a dog who can walk away, are what keep children safe.",
    },
    {
      href: "/library/socialization-and-vaccines",
      label: "Socialization during the vaccine series",
      description: "Why behavior specialists want puppies out in the world before the last shot, and which places to skip.",
    },
  ],
};
