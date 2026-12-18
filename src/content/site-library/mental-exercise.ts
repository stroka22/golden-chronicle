import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const mentalExercise: LibraryArticle = {
  slug: "mental-exercise",
  title: "Mental exercise",
  description:
    "What the AKC counts besides mileage: short training, sniffing, food puzzles, and a retrieve that ends before the dog is frantic.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "settle-and-place", "overexercise", "training-basics"],
  sources: [s.akcAdolescent, s.akcRightForYou],
  faqs: [
    {
      question: "Does a tired Golden need another mile?",
      answer:
        "Not if the dog is already glassy. The AKC’s adolescent guidance says fetch, walks, classes, puzzle toys, and short training are the mental work, and that “a tired dog is a good dog” is only half the sentence. A dog run until frantic is overstimulated. The overexercise article is that half.",
    },
    {
      question: "What counts on a day you cannot walk far?",
      answer:
        "Ten minutes of sit, down, place, and a find-the-treat game, which the exercise article already names. A scatter of food in the grass. A retrieve in the hallway that you end. Sniffing on a short leash. Weather and growth plates can cancel mileage. They do not cancel a brain.",
    },
    {
      question: "Are puzzle toys enough for a Golden?",
      answer:
        "They are one piece. The AKC’s fit-for-you guide still describes an active dog who gets bored without enough activity, and boredom shows up as chewing, barking, and a dog who cannot settle. A puzzle does not replace the outing. It can take the edge off the hour the outing cannot happen.",
    },
    {
      question: "Can I feed the whole meal from a toy?",
      answer:
        "You can use part of the measured food, which is how the feeding articles keep treats inside the day. Supervise a toy the dog might break or swallow. The chew article is why a hard object is not a puzzle. Do not add a second dinner because the toy looked small.",
    },
  ],
  sections: [
    {
      heading: "Work that is not mileage",
      paragraphs: [
        "Golden Retrievers were developed to find and carry things with a person. The modern dog still wants a job. The AKC’s adolescent page lists fetch, walks, classes, puzzle toys, and short training as that work. The exercise article adds a food scatter and a hallway retrieve, and it says ten minutes of cues can matter on a day the weather cancels the long walk.",
        "Mental exercise is not a replacement for movement in a healthy adult, and movement is not a replacement for a dog who has never been asked to think. Both fit in a day. Neither has to be heroic.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/training-basics", label: "Training basics" },
      ],
    },
    {
      heading: "Short, paid, and finished",
      paragraphs: [
        "A session that ends while the dog still wants a little more is the pattern the exercise articles use for puppies and it works for brains at any age. Mark the moment, pay it, release. The settle article is the off switch after the puzzle, not another puzzle. A Golden will keep offering if you keep paying the frantic version.",
        "Nose work can be a handful of treats in a towel or in the grass. It does not require a sport title. The scent is the point. Clean the hands and the floor so the dog is not rehearsing counter surfing for the rest of the night.",
      ],
      links: [
        { href: "/library/settle-and-place", label: "Settle and place" },
        { href: "/library/best-puzzle-toys-for-golden-retrievers", label: "Best puzzle toys for Golden Retrievers" },
        { href: "/library/golden-retriever-bored", label: "Golden Retriever bored? How to keep a Golden entertained" },
        { href: "/library/force-free-training", label: "Force-free training, what the words mean" },
      ],
    },
    {
      heading: "Puppies, sore dogs, and hot days",
      paragraphs: [
        "A puppy’s joints are the reason not to “tire him out” with stairs and ball. A sniff and a short cue session are the legal substitute. The nap article is why an overtired puppy bites instead of learning. Seniors and dogs in pain get the same idea at a lower dose: a find-it game on a mat may be the whole outing. Ask the veterinarian if the dog is lame.",
        "Heat cancels the long walk and does not cancel water, shade, and a quiet cue in the house. The summer article is the temperature. A puzzle in a hot car is not enrichment.",
      ],
      links: [
        { href: "/library/overexercise", label: "Rest days and overdoing it" },
        { href: "/library/puppy-naps", label: "Sleep and overtired puppies" },
        { href: "/library/summer-heat", label: "Summer heat beyond Florida" },
      ],
    },
  ],
};
