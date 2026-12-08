import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const trainedRetrieve: LibraryArticle = {
  slug: "trained-retrieve",
  title: "A trained retrieve",
  description:
    "Hold, carry, and give it back on a cue. How that differs from a game of fetch, and when live birds are a hunt-test question.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["drop-it-and-leave-it", "hunt-tests", "training-basics", "marker-training"],
  sources: [s.akcDropIt, s.akcStandard, s.akcHuntJoin],
  faqs: [
    {
      question: "Is fetch the same as a trained retrieve?",
      answer:
        "No. Fetch is a game the dog may quit. A trained retrieve is a cue to take an object, carry it, and release it into your hand. The release is the part most pet dogs never practice.",
    },
    {
      question: "Should I start with a live bird?",
      answer:
        "No. The hunt-test article is where live flyers enter, and only at the levels that require them. A pet retrieve starts with a bumper or a toy the dog already likes.",
    },
    {
      question: "What if the dog will not give it up?",
      answer:
        "That is the drop-it skill, taught as a trade, not a chase. Chasing the dog for the toy teaches keep-away.",
    },
  ],
  sections: [
    {
      heading: "The pieces of the skill",
      paragraphs: [
        "The AKC standard describes the Golden Retriever as primarily a hunting dog. A family retrieve is a small piece of that job: the dog takes an object, holds it without chewing it to bits, carries it to you, and lets go.",
        "The AKC teaches “drop it” as a trade, not as a grab. Mark the moment the object lands in your hand. If you only throw and hope, you have a game, and the dog sets the rules.",
      ],
      links: [
        { href: "/library/drop-it-and-leave-it", label: "Drop it and leave it" },
        { href: "/library/marker-training", label: "Marker training" },
      ],
    },
    {
      heading: "Keep it short",
      paragraphs: [
        "A few clean repetitions beat a long session that ends in a stolen bumper. Stop while the dog still wants another throw. A puppy’s growth plates and a hot day still limit how far you throw and how long you stay out. The overexercise article is the limit.",
        "Do not use a retrieve to wear out a dog who is already frantic. Calm the dog first. A retrieve on top of zoomies becomes a chase.",
      ],
      links: [{ href: "/library/overexercise", label: "Overexercise" }],
    },
    {
      heading: "When it becomes a sport",
      paragraphs: [
        "The hunt-test article covers AKC retriever hunting tests: qualifying scores, age, and the live-bird requirements at the higher levels. A backyard bumper is not a Junior Hunter title, and it does not have to be.",
        "If the dog guards the toy, stop the game and read the resource-guarding article. A retrieve that ends in a growl is a safety problem, not a training plateau.",
      ],
      links: [
        { href: "/library/hunt-tests", label: "Hunt tests" },
        { href: "/library/resource-guarding", label: "Resource guarding" },
      ],
    },
  ],
};
