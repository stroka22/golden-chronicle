import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const trainingCosts: LibraryArticle = {
  slug: "training-costs",
  title: "What training class costs",
  description:
    "What to ask before you pay for a class, and why this page will not print a price.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["when-to-hire-a-trainer", "force-free-training", "puppy-classes", "cost-of-owning-a-golden-retriever"],
  sources: [s.avsabHumaneTraining],
  faqs: [
    {
      question: "How much should a Golden class cost?",
      answer:
        "This page will not print a number. Prices move by city, by how many weeks you get, and by whether a person is teaching six puppies or boarding your dog. Ask for the current fee and what it includes. Compare that with the cost article’s habit of using your own quotes.",
    },
    {
      question: "Is a more expensive trainer kinder?",
      answer:
        "Not by the price. The American Veterinary Society of Animal Behavior’s 2021 position is reward-based methods for skills and for unwanted behavior, and that there is no evidence aversives are necessary. Ask what happens when the dog gets it wrong. A high fee can still buy a correction.",
    },
    {
      question: "Is board-and-train the same as a class?",
      answer:
        "No. A class is you learning with the dog. Board-and-train sends the dog away. Ask who handles the dog, what tools are used, and what you must practice when the dog comes home. The hiring article is when a class is not enough.",
    },
  ],
  sections: [
    {
      heading: "Buy the syllabus, not the vibe",
      paragraphs: [
        "Ask how many weeks, how long each meeting is, how many dogs are in the room, and what you should have practiced before the first night. Ask what the class does if a dog is afraid. A puppy class and a behavior consult are different products. The puppy-class article is the first of those.",
        "A price with no count of weeks is not a quote. Get it in writing, including what you lose if you miss a night.",
      ],
      links: [{ href: "/library/puppy-classes", label: "Puppy classes" }],
    },
    {
      heading: "Method before money",
      paragraphs: [
        "AVSAB’s position statement is the filter. Reward-based training is the recommendation for teaching skills and for changing unwanted behavior. If the answer to “what if he gets it wrong?” is a leash pop, a prong, or a shout, the fee is not the problem. The method is.",
        "The force-free article is the longer version. The hiring article is how to leave a plan that is getting harsh.",
      ],
      links: [
        { href: "/library/force-free-training", label: "Force-free training" },
        { href: "/library/when-to-hire-a-trainer", label: "When to hire a trainer" },
      ],
    },
    {
      heading: "Where it sits in the budget",
      paragraphs: [
        "Training is one line in the cost-of-owning article, next to food and veterinary care. It is not optional because the breed is “easy,” and it is not a luxury brand. A few group classes will not fix a bite. Budget the class you can attend, then call a veterinarian or a behavior referral if the problem is fear or aggression.",
        "Do not pay a deposit to a trainer you have not met, and do not pay extra for a certificate that claims to make the dog a service dog. The service-dog article is why that paper is worthless.",
      ],
      links: [
        { href: "/library/cost-of-owning-a-golden-retriever", label: "Cost of owning" },
        { href: "/library/service-dogs-and-esas", label: "Service dogs and ESAs" },
      ],
    },
  ],
};
