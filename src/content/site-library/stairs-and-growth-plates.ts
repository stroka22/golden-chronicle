import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const stairsAndGrowthPlates: LibraryArticle = {
  slug: "stairs-and-growth-plates",
  title: "Stairs and growth plates",
  description:
    "Ordinary trips up the house stairs are not agility. Repetitive impact while a large-breed puppy is growing is the thing the AKC says to ask your veterinarian about.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "when-full-grown", "puppy-limping", "exercise-by-age"],
  sources: [s.akcLargeBreed, s.akcPuppyExercise],
  faqs: [
    {
      question: "Are stairs forbidden until the growth plates close?",
      answer:
        "Not as a rule this site will invent. The exercise article already draws the line the AKC’s large-breed guidance supports: stairs in moderation, as part of ordinary house life, are not the same as agility jumps or jogging on concrete. Repetitive impact is the concern. A few steps to the yard are not a conditioning program.",
    },
    {
      question: "When do the plates close?",
      answer:
        "The AKC large-breed article says fusion is often around 16 to 18 months in large dogs, and much earlier in toy breeds. That is “often,” not a date stamped on your puppy. Ask your veterinarian before sports that involve running and jumping. The full-grown article is why looks are not a clearance.",
    },
    {
      question: "He wants to race the stairs. Can I let him?",
      answer:
        "Racing is the repetitive version. Carry him, or leash him and walk, when the flight is long or he is already frantic. Do not throw a ball up the stairs. Do not use the staircase as the evening exercise. One calm trip is house life. Twenty trips is a workout.",
    },
    {
      question: "He is limping after the stairs.",
      answer:
        "Stop the stairs and call. The limping article is why a puppy limp is not walked off. Tell the clinic what he was doing. Do not add a joint supplement and try the stairs again tomorrow.",
    },
  ],
  sections: [
    {
      heading: "The house is not a gym",
      paragraphs: [
        "The AKC’s large-breed care article, quoted in the exercise guide, says repetitive impact on hard surfaces is thought to stress growth plates in the long bones. Those plates close later in large breeds. Fusion is often around 16 to 18 months. The same article tells owners to ask their veterinarian before sports that involve running and jumping.",
        "The exercise guide’s own sentence about stairs is the one to keep: stairs in moderation, as part of ordinary house life, are not the same as agility jumps. A Golden who lives on the second floor still has to get to the door. Walk those steps. Do not turn them into the workout.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/when-full-grown", label: "When is a Golden full grown?" },
      ],
    },
    {
      heading: "What to skip while he is growing",
      paragraphs: [
        "Forced roadwork, weekend mileage, and ball throwing that does not stop are already on the do-not list. Stairs join them when they are repeated on purpose: ball up, dog down, ball up again. The AKC’s puppy-exercise article puts sustained leash jogging for large breeds at about 12 to 18 months and warns about hard surfaces while plates are soft. Concrete steps are a hard surface.",
        "A leash on the flight keeps a rush from becoming a fall. Rugs help if the landing is slick. If you can carry a small puppy for a long flight and walk him for a short one, do that. When he is too heavy to carry, you walk, you do not race.",
      ],
      links: [
        { href: "/library/exercise-by-age", label: "Daily exercise by age" },
        { href: "/library/puppy-naps", label: "Sleep and overtired puppies" },
      ],
    },
    {
      heading: "A limp ends the experiment",
      paragraphs: [
        "You cannot tell a strain from something more serious from the bottom of the stairs. The limping article is the call. Rest from fetch and from forced running until a veterinarian says otherwise. Do not “walk it out” the next morning.",
        "Seniors are a different staircase. The car-and-stairs article is the older dog who hesitates. A puppy who flies and a senior who pauses need opposite help. Neither one is fixed by pretending the stairs are nothing.",
      ],
      links: [
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/senior-car-and-stairs", label: "Helping a senior into the car" },
        { href: "/library/golden-retriever-afraid-of-stairs", label: "Golden Retriever afraid of stairs" },
      ],
    },
  ],
};
