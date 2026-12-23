import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const overexercise: LibraryArticle = {
  slug: "overexercise",
  title: "Rest days and overdoing it",
  description:
    "How to tell a satisfied Golden from a frantic one, and why the next-day limp is a call rather than a reason to push through.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "mental-exercise", "puppy-limping", "heat-safety-in-florida"],
  sources: [s.akcLargeBreed, s.akcAdolescent, s.akcRightForYou],
  faqs: [
    {
      question: "How do I know we did too much?",
      answer:
        "The exercise article’s signs are a dog who lags, sits down, or looks frantic during the outing, and soreness the next morning, a head bob, or a reluctance to jump into the car. Willingness during the fun is not a clearance. Goldens often keep going. You stop.",
    },
    {
      question: "Is a rest day laziness?",
      answer:
        "No. A day after a long hike, after daycare, or after the dog is visibly sore is a short leash walk to toilet and a quiet house. The mental-exercise article is what you can still do. Another ball session is not rest.",
    },
    {
      question: "Puppies need to be tired out, right?",
      answer:
        "The AKC large-breed guidance says repetitive impact is thought to stress growth plates, which often fuse around 16 to 18 months. The adolescent page says a dog run until frantic is overstimulated, not settled. Stop while the puppy still wants a little more. A bitey evening is often the overtime.",
    },
    {
      question: "He is limping the next day. Do we walk it off?",
      answer:
        "No. Rest and call. The limping article is the puppy version and the same idea for an adult. Tell the clinic what you did. Do not add a supplement and repeat the outing.",
    },
  ],
  sections: [
    {
      heading: "Enthusiasm is not a training plan",
      paragraphs: [
        "The AKC describes a Golden as an active dog who gets bored without enough to do. That sentence is why people overcorrect into exhaustion. Boredom is real. So is a dog who was fine at mile one and should have stopped at mile two. The exercise article says to build distance gradually, watch the dog rather than the app, and treat next-day soreness as a reason to rest and call.",
        "Happy trotting and interest in the environment are the good signs that article names. Lagging, frantic fetching, and a dog who cannot settle afterward are the stop. End while they still want a little more. That line is for hikes and for ball.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/exercise-by-age", label: "Daily exercise by age" },
      ],
    },
    {
      heading: "Who should not “keep up”",
      paragraphs: [
        "Puppies, dogs with known hip or elbow disease, dogs the day after a long outing, and dogs in the heat. Growth plates, arthritis, and hot pavement are separate articles. A senior who hesitates at the car is giving you the limit. Do not use last year’s route as this year’s duty.",
        "Daycare and a group hike on the same day is two outings. The daycare article says the evening can already be too much. Come home and settle. The mental article is a sniff or a short cue, not a second workout.",
      ],
      links: [
        { href: "/library/stairs-and-growth-plates", label: "Stairs and growth plates" },
        { href: "/library/arthritis", label: "Arthritis in dogs" },
        { href: "/library/summer-heat", label: "Summer heat beyond Florida" },
      ],
    },
    {
      heading: "The day after",
      paragraphs: [
        "A quiet walk to toilet, water, and a look at the feet and the gait. If the dog is lame, call. If the dog is merely sleepy and sound, let them be sleepy. Do not “loosen them up” with the same fetch that caused the day. Pain that lingers is the pain-signs list, not a character flaw.",
        "Write what you did when a limp shows up, so the clinic hears distance and surface, not “we had a great day.” A rest day you planned is easier than a rest month you earned.",
      ],
      links: [
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/mental-exercise", label: "Mental exercise" },
      ],
    },
  ],
};
