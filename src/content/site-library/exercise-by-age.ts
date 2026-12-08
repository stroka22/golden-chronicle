import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const exerciseByAge: LibraryArticle = {
  slug: "exercise-by-age",
  title: "Daily exercise by age",
  description:
    "How Golden exercise changes from play without mileage, to adult work, to a senior week, without a minute chart this site cannot defend.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "running", "puppy-limping", "senior-golden-care"],
  sources: [s.akcLargeBreed, s.akcPuppyExercise, s.akcRunning],
  faqs: [
    {
      question: "Is there a minutes-per-month rule?",
      answer:
        "Not one this page will print. The exercise-needs article already says that if you want a number of minutes for a puppy, ask your veterinarian for this dog rather than copying a chart. Age changes the kind of exercise more reliably than it changes a stopwatch.",
    },
    {
      question: "When can a Golden start jogging?",
      answer:
        "The AKC’s puppy-exercise article puts sustained leash jogging for large breeds at about 12 to 18 months, and later for giant breeds, with a warning about hard surfaces while growth plates are soft. Its running article says that for most breeds you wait until about a year and a half. Those are ranges. Ask your veterinarian to look at this dog before you add mileage.",
    },
    {
      question: "Does an adult need a long run every day?",
      answer:
        "The exercise-needs article describes a mix: walks that matter, a chance to run or swim when it is safe, and short training or sniffing. A ten-mile Saturday does not replace Tuesday. Fetch until the dog is glassy-eyed is too much even if it was short.",
    },
    {
      question: "What changes for a senior?",
      answer:
        "Shorter, more frequent outings, softer ground, and a plan that respects pain. The pain-signs article is hesitation, lagging, and a dog who will not get in the car. Those are reasons to call, not reasons to push a former hiking route.",
    },
  ],
  sections: [
    {
      heading: "Puppies: play, naps, and no roadwork",
      paragraphs: [
        "The exercise-needs article quotes the AKC large-breed guidance: repetitive impact on hard surfaces, such as jogging on concrete, is thought to stress growth plates, and fusion is often around 16 to 18 months in large dogs. Play that the puppy can stop, on forgiving ground, is the exercise. Forced mileage is not. Stop while the puppy still wants a little more. A frantic, bitey puppy is often an overtired one.",
        "A limp is not growing pains you walk off. The puppy-limping article is the exam, and it is why you do not give a human pain tablet so the play can continue. Stairs as ordinary house life are not agility jumps. Weekend conditioning runs are the thing to skip.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/knowledge/exercise-while-growing", label: "Exercise while growing" },
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
      ],
    },
    {
      heading: "Adults: a week with a shape",
      paragraphs: [
        "A healthy adult Golden needs daily activity. The AKC describes running, hiking, swimming, and fetch as things the breed often enjoys, and the exercise article is how not to turn fetch into a shoulder injury. Build distance gradually. A dog who spent the month on the couch is not ready for your spring mileage. Happy trotting and interest in the walk are the signs to keep. Lagging, a head bob the next morning, or a refusal to jump into the car is a reason to rest and call.",
        "Heat changes the same dog. The summer-heat article is the pavement and the panting. A double coat does not get a longer run because the human is training for something. Swim only where the swimming article says the water is safe.",
      ],
      links: [
        { href: "/library/running", label: "Running with a Golden Retriever" },
        { href: "/library/repetitive-fetch", label: "Fetch, shoulders, and repetition" },
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
      ],
    },
    {
      heading: "Seniors: still a walk, not the old route by default",
      paragraphs: [
        "Many older Goldens still want to go out. The outing gets shorter, the footing gets kinder, and the day may hold two small walks instead of one long one. The senior-care article is rugs, ramps, and the stiffness people call old age. Arthritis and a cruciate history change what “a good walk” is allowed to include. Ask the clinic for the limit after any of those diagnoses.",
        "Mental work still counts and pounds the joints less. A sniffing walk, a short training game, a food scatter in the yard. The settle article is rest that is actually rest. A senior who cannot settle and also cannot walk the old loop needs the pain and cognitive articles, not a longer leash.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/arthritis", label: "Arthritis in dogs" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/cognitive-dysfunction", label: "Canine cognitive dysfunction" },
      ],
    },
  ],
};
