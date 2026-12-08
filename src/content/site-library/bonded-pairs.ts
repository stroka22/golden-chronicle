import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const bondedPairs: LibraryArticle = {
  slug: "bonded-pairs",
  title: "Bonded pairs",
  description:
    "What to ask when a rescue says two Goldens must go together, and why this page will not print a failure rate.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["multi-dog-households", "adopting-a-golden-retriever", "first-30-days-rescue", "one-or-two-goldens"],
  sources: [s.grcaCare],
  faqs: [
    {
      question: "Does bonded mean they will die if separated?",
      answer:
        "Not as a fact this site will print. Ask the rescue what they observed: do the dogs panic apart, or did they simply arrive together? “Bonded” is their word. Get the behavior in plain language.",
    },
    {
      question: "Can I take only one?",
      answer:
        "Only if the group agrees. Some pairs are a requirement. Some are a preference. You can say your house cannot hold two. That is allowed. Do not split them in the parking lot after you signed for both.",
    },
    {
      question: "Is a pair easier because they entertain each other?",
      answer:
        "Not automatically. Two dogs are two sets of vet care, two decompression periods, and sometimes a fight the listing did not mention. The one-or-two article is the decision before you fall in love with a photo of them on a couch.",
    },
  ],
  sections: [
    {
      heading: "Ask what the word means here",
      paragraphs: [
        "Rescues use “bonded” for dogs they do not want to separate. GRCA CARE is a list of affiliated groups, not one kennel with one definition. The group in front of you is the one who watched these dogs.",
        "Ask how long they have been together, what happens when one leaves the room, whether there has been a fight, and whether either dog has bitten. Unknown is an acceptable answer. A fairy tale is not.",
      ],
      links: [{ href: "/library/grca-care", label: "GRCA CARE" }],
    },
    {
      heading: "Your house has to fit both",
      paragraphs: [
        "The multi-dog article is the daily version: food, doors, rest, and a plan when one dog is old and the other is not. The first 30 days apply twice. Do not throw a party to introduce the pair to the neighborhood.",
        "If you already have a dog, a pair is three dogs. Say that out loud before you apply. The resident-dog article is the introduction, and it was written for one new dog.",
      ],
      links: [
        { href: "/library/multi-dog-households", label: "Multi-dog households" },
        { href: "/library/puppy-and-resident-dog", label: "A new dog and a resident dog" },
      ],
    },
    {
      heading: "No census",
      paragraphs: [
        "This page will not say what percentage of separated pairs fail. Nobody whose work this site cites has published that number for Golden Retrievers. A story about one pair is not a rate.",
        "If you can take both, and the group’s notes match your house, a pair can be a fair adoption. If you cannot, the adoption article is how to find one dog.",
      ],
      links: [{ href: "/library/adopting-a-golden-retriever", label: "Adopting a Golden" }],
    },
  ],
};
