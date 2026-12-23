import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const winterExercise: LibraryArticle = {
  slug: "winter-exercise",
  title: "Cold-weather exercise",
  description:
    "The ASPCA’s test for whether it is too cold, and why a Golden’s coat is not permission to stay out until someone is shivering.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["winter-paws", "exercise-needs", "overexercise", "antifreeze-and-ice-melt"],
  sources: [s.aspcaCold, s.akcRightForYou],
  faqs: [
    {
      question: "Do Goldens need less exercise in winter?",
      answer:
        "They still need a real day. The AKC’s fit-for-you guide says that without enough activity they get bored. Cold changes the shape of the outing, not the fact of it. Shorter trips, a dry coat, and a turnaround when the dog lifts a foot are the adjustment. A week of nothing because it is January is how January becomes destruction.",
    },
    {
      question: "How cold is too cold?",
      answer:
        "The ASPCA’s cold-weather guidance, as the winter-paws article uses it, starts with a blunt test: if it is too cold for you, it is probably too cold for the pet. Dogs left outside can freeze. Turn around if the dog is lifting feet, shivering, or refusing to move. This page will not add a degree chart the sources did not give.",
    },
    {
      question: "Should I shave him so he dries faster?",
      answer:
        "No. The ASPCA says not to shave a dog down to the skin in winter because the coat is insulation. Trim only enough to keep ice and salt from packing in the feathering, including between the toes. The grooming article is why a full clip is not winter care.",
    },
    {
      question: "Are sidewalks the main hazard?",
      answer:
        "Salt, ice balls, and de-icer are the paw article. Antifreeze is a separate emergency. A Golden who drinks a thaw puddle is not being funny. Move on, and call if the dog vomits, drools, or acts drunk after a salted walk.",
    },
  ],
  sections: [
    {
      heading: "A coat is not a parka you can ignore",
      paragraphs: [
        "Goldens handle ordinary cold better than a short-haired dog, and they still pack ice between the toes and salt into the feathering. The ASPCA’s test is the one to use: if it is too cold for you, it is probably too cold for the pet. Do not leave the dog outside. A car in cold weather holds the cold the way a summer car holds the heat. Do not leave the dog in it.",
        "The same guidance says not to shave the coat for winter. The coat is warmth. Trim for ice and salt, especially between the pads. That is the winter-paws article. Exercise still happens. It happens in a body that can feel its feet.",
      ],
      links: [
        { href: "/library/do-golden-retrievers-need-a-winter-coat", label: "Do Golden Retrievers need a winter coat?" },
        { href: "/library/winter-paws", label: "Winter paws, salt, and ice melt" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "Shorter, drier, and finished",
      paragraphs: [
        "A bored Golden still needs an outing. Split it. Two shorter walks beat one heroic loop that ends in a shiver. Turn around when the dog lifts a foot or refuses to move, which is the paw article’s rule and it applies to cold as well as salt. Towel the dog when you come in, including the belly and the feet. Repeated trips from a heated room into wet cold can leave skin itchy. That is the ASPCA’s note, not a reason to skip the walk entirely.",
        "Puppies and seniors get less credit for “they’re a retriever.” A short sniff and the mental-exercise article may be the whole session. Soreness the next day is the overexercise article. Cold does not make a limp normal.",
      ],
      links: [
        { href: "/library/mental-exercise", label: "Mental exercise" },
        { href: "/library/overexercise", label: "Rest days and overdoing it" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "What is on the ground",
      paragraphs: [
        "Wash feet and belly after salted sidewalks. Pull snowballs out of the pads. The ASPCA says there is no labeling rule that makes a de-icer pet-safe. Rock salt can irritate paws and, if licked, can drive sodium dangerously high. The antifreeze article is the sweet spill in the garage, which is not ice melt and is an emergency.",
        "Identification stays on the collar. A dog who bolts from a noise in the dark is harder to find in snow. The microchip article is the registry. A winter walk is still a walk where a leash can snap.",
      ],
      links: [
        { href: "/library/antifreeze-and-ice-melt", label: "Antifreeze and ice melt" },
        { href: "/library/microchips", label: "Microchips" },
      ],
    },
  ],
};
