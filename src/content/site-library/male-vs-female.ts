import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const maleVsFemale: LibraryArticle = {
  slug: "male-vs-female",
  title: "Male vs female Golden Retrievers",
  description:
    "The standard’s size difference, what Merck says about marking, and why sex is a poor way to shop for temperament.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["how-big-do-goldens-get", "spay-and-neuter-timing", "house-training-an-adult", "good-with-kids"],
  sources: [s.akcStandard, s.merckBehavior],
  faqs: [
    {
      question: "Are males bigger?",
      answer:
        "As a group, in the AKC standard. Males are listed at 23 to 24 inches and 65 to 75 pounds. Females are listed at 21½ to 22½ inches and 55 to 65 pounds. Individual pets overlap. A heavy female and a light male are both ordinary. Do not pick a sex to get a specific weight.",
    },
    {
      question: "Are females calmer or easier?",
      answer:
        "This page will not say that. The sources do not score temperament by sex. The standard’s friendly, reliable temperament is the breed aim for both. Meet the individual dog. A story that “females are sweeter” is how people excuse skipping that visit.",
    },
    {
      question: "Do males mark more?",
      answer:
        "Merck says marking is most often seen in intact males and also occurs in females, including females in heat, and in neutered dogs of both sexes. The posture it describes is a raised or partly raised leg on a vertical surface. A full squat that empties the bladder is a different problem. Neutering can reduce marking in many intact males. It is not a training plan, and the timing article is why the surgery date is a veterinary decision.",
    },
    {
      question: "Which is better with kids?",
      answer:
        "Neither, as a rule. The children article is supervision, size, and the individual dog. Sex does not replace an adult in the room.",
    },
  ],
  sections: [
    {
      heading: "Size is the difference the standard actually prints",
      paragraphs: [
        "The AKC Golden standard separates males and females by height and weight, in the ranges above. More than an inch off the height is a disqualification in the ring. Pet dogs miss the ideal in both directions. If you are choosing a puppy, the parents’ size is a better clue than the sex printed on the listing, and even that clue is not a scale you can set.",
        "Both sexes are large dogs. A female at the top of her range is not a small-breed substitute. The size article is the pet-owner band of 55 to 75 pounds. Plan the car, the crate, and the couch for an adult, whichever box you check.",
      ],
      links: [
        { href: "/library/how-big-do-goldens-get", label: "How big do Golden Retrievers get?" },
        { href: "/library/body-condition-score", label: "Body condition score" },
      ],
    },
    {
      heading: "Marking is not a personality",
      paragraphs: [
        "Merck’s behavior pages treat urine marking as communication. It is most often an intact male, and it is not only an intact male. Dogs overmark odors, including in a new house. Small amounts on a vertical surface are the clue. A lake on the rug is more often housetraining, fear, or a medical problem. The house-training article is how to tell them apart, and it says you can be wrong, which is why the exam comes first.",
        "The same article notes that Merck says neutering intact males decreases marking. Whether to neuter this dog, and when, is the spay-and-neuter article: experts do not all agree on the month for a Golden, and this site will not pick one. Neutering is not how you teach a dog to like children or to stop jumping.",
      ],
      links: [
        { href: "/library/house-training-an-adult", label: "House training an adult rescue Golden" },
        { href: "/library/spay-and-neuter-timing", label: "Spay and neuter timing" },
      ],
    },
    {
      heading: "Shop for the dog, not the myth",
      paragraphs: [
        "Friendly, reliable, and trustworthy is the standard’s temperament language for the breed, not a male paragraph and a female paragraph. Hostility toward people in ordinary situations is not in keeping with Golden character. That sentence does not mean every dog is easy, and it does not mean one sex is the family dog.",
        "Ask how this dog lives: exercise, barking, other animals, and what happens when a child is too much. The children article is the supervision that applies to both. If a seller will only talk about sex, they are not talking about the puppy.",
      ],
      links: [
        { href: "/library/good-with-kids", label: "Are Golden Retrievers good with kids?" },
        { href: "/library/breeder-visit-questions", label: "Questions to ask a Golden breeder" },
      ],
    },
  ],
};
