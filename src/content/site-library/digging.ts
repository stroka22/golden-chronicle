import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const digging: LibraryArticle = {
  slug: "digging",
  title: "Digging",
  description:
    "Why this page will not rank the reasons a Golden digs, and why a crater found later is not a punishment moment.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["force-free-training", "mental-exercise", "summer-heat", "counter-surfing"],
  sources: [s.avsabHumaneTraining],
  faqs: [
    {
      question: "Why do Goldens dig?",
      answer:
        "This page will not publish a ranking. Boredom, a cool patch of soil, a smell, and a dog who was left in a yard too long are all stories people tell. None of them is a census. Watch this dog before you pick a motive.",
    },
    {
      question: "Should I fill the hole with the dog’s droppings?",
      answer:
        "No. That is a punishment recipe. The American Veterinary Society of Animal Behavior’s 2021 position is that reward-based methods are the ones to use for unwanted behavior, and that there is no evidence aversives are necessary. A hole you found an hour later is also too late for the dog to connect it to the digging.",
    },
    {
      question: "Is digging an emergency?",
      answer:
        "The hole is not. A dog who is frantic, panting, and digging at a fence in the heat might be. The summer-heat article is that dog. A dog who suddenly digs and also seems painful or is eating dirt needs a veterinary call, not a longer yard time.",
    },
  ],
  sections: [
    {
      heading: "Manage the yard before you lecture it",
      paragraphs: [
        "A Golden with nothing to do and a soft bed of mulch will often make a hole. Supervision, a fence around the garden you care about, and a legal chew are the first tools. Do not leave a young dog in a yard as the day’s exercise. The exercise article is the outing. The yard is not a substitute.",
        "If you do not see the digging, you cannot mark a better choice. Filling holes later teaches the dog that people are upset at random times. The force-free article is why this site does not add a correction on top.",
      ],
      links: [
        { href: "/library/force-free-training", label: "Force-free training" },
        { href: "/library/exercise-needs", label: "Exercise needs" },
      ],
    },
    {
      heading: "Give the mouth and the nose a job",
      paragraphs: [
        "A retriever was built to carry and to use a nose. A short training session, a scatter of kibble in the grass, or a stuffed toy can use that up more fairly than an empty afternoon. The mental-exercise article is the indoor version when the yard is the problem.",
        "Do not bury chicken bones or leave a compost pile as the “job.” The bones article is the broken-tooth half of that idea.",
      ],
      links: [
        { href: "/library/mental-exercise", label: "Mental exercise" },
        { href: "/library/bones-and-chews", label: "Bones and chews" },
      ],
    },
    {
      heading: "When the digging is a clue",
      paragraphs: [
        "New, frantic digging on a hot day, with heavy panting, is not a hobby. Bring the dog in. The heat article is the limit. Digging at the same time as vomiting, a swollen belly, or collapse is the emergency page, not a training page.",
        "If the dog is also escaping, the fence is a safety problem. A taller lecture will not hold a dog who has already learned the gap.",
      ],
      links: [
        { href: "/library/summer-heat", label: "Summer heat" },
        { href: "/library/collapse-emergencies", label: "Collapse" },
      ],
    },
  ],
};
