import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const howBigDoGoldensGet: LibraryArticle = {
  slug: "how-big-do-goldens-get",
  title: "How big do Golden Retrievers get?",
  description:
    "The AKC standard’s height and weight for males and females, and why a pet can sit outside those numbers without becoming a different breed.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["male-vs-female", "body-condition-score", "large-breed-puppy-food", "when-is-a-golden-a-senior"],
  sources: [s.akcStandard, s.akcRightForYou],
  faqs: [
    {
      question: "How tall and how heavy?",
      answer:
        "The AKC Golden standard lists males at 23 to 24 inches at the withers and 65 to 75 pounds, and females at 21½ to 22½ inches and 55 to 65 pounds. The AKC’s guide for pet owners rounds the same idea: most Goldens weigh between 55 and 75 pounds. Those are the ideal, not a promise about one puppy.",
    },
    {
      question: "When do they stop growing?",
      answer:
        "This page will not name a birthday. The exercise articles, citing AKC large-breed guidance, say growth plates in large dogs often fuse around 16 to 18 months, and that you should ask your veterinarian before sports that involve running and jumping. Height can finish before the dog looks filled out. Weight after that is food, not growth.",
    },
    {
      question: "My dog is over 75 pounds. Is that the standard?",
      answer:
        "The standard describes the show ideal. Many pets fall outside it. Extra pounds are not a bigger breed and they are not harmless. The body-condition article is how to feel ribs and see a waist. Tell the clinic the number on the scale. Do not call fat “the breed.”",
    },
    {
      question: "Are males always bigger?",
      answer:
        "The standard’s ranges say males are taller and heavier as a group. Individuals overlap. A light male and a heavy female are both ordinary pets. The male-and-female article is why sex is a poor way to shop for size or temperament.",
    },
  ],
  sections: [
    {
      heading: "The numbers in the standard",
      paragraphs: [
        "For a Golden, the AKC standard says males stand 23 to 24 inches at the withers and weigh 65 to 75 pounds. Females stand 21½ to 22½ inches and weigh 55 to 65 pounds. More than an inch off the height standard is a disqualification in the ring. The AKC’s 2026 “right for you” article tells pet owners the practical band: most Goldens weigh between 55 and 75 pounds.",
        "A puppy’s paws do not predict the adult inside those bands. If you need a small dog, this is not the breed. A Golden who leans on you is a large animal being affectionate. The children article is why that matters in a house with little kids.",
      ],
      links: [
        { href: "/library/male-vs-female", label: "Male vs female Golden Retrievers" },
        { href: "/library/good-with-kids", label: "Are Golden Retrievers good with kids?" },
      ],
    },
    {
      heading: "Growing is not the same as getting heavy",
      paragraphs: [
        "Large-breed puppies are fed to grow steadily, not to look impressive. The puppy-food article is why extra calcium and a “growth” supplement are a question for the veterinarian, not a bowl you add because the dog looks lanky. Feel the ribs. A coat hides fat.",
        "The exercise articles say repetitive impact, such as jogging on concrete, is thought to stress growth plates, and that fusion is often around 16 to 18 months in large dogs. Ask your own veterinarian before you turn a chart into mileage. A dog who has reached the standard’s weight and still cannot feel a waist is not unfinished. The dog is overfed.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/body-condition-score", label: "Body condition score" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "Size is a housing question",
      paragraphs: [
        "A crate, a car, a bed, and a lap are all sized for an adult in the standard’s range, not for the eight-week-old you can carry. The car-safety article is the restraint that still has to fit at seventy pounds. The crate guidance used on the travel page is the same idea: the adult must be able to stand, turn, and lie down.",
        "If the adult dogs in a breeder’s house are far outside these numbers, ask why. A line of very heavy dogs is a question about condition and about what the scale will say at three years old. It is not a feature.",
      ],
      links: [
        { href: "/library/car-harnesses", label: "Car safety and restraints" },
        { href: "/library/obesity", label: "Obesity as a disease" },
      ],
    },
  ],
};
