import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whenFullGrown: LibraryArticle = {
  slug: "when-full-grown",
  title: "When is a Golden full grown?",
  description:
    "Growth plates, the AKC standard’s adult size, and why “about two years” in the GRCA code is maturity for breeding, not a promise that the puppy fill-out is finished on one day.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["how-big-do-goldens-get", "exercise-needs", "large-breed-puppy-food", "when-do-goldens-calm-down"],
  sources: [s.akcLargeBreed, s.akcStandard, s.grcaEthics],
  faqs: [
    {
      question: "At what age is a Golden full grown?",
      answer:
        "This page will not name one birthday. The AKC large-breed article says growth-plate fusion is often around 16 to 18 months in large dogs, and that you should ask your veterinarian before running and jumping sports. Height can finish before the dog looks filled out. Weight after that is food, not growth.",
    },
    {
      question: "Is two years the answer?",
      answer:
        "GRCA’s code says breeding dogs are generally not mature until about two years, and final hip and elbow numbers wait until 24 months. That is a breeding and screening line. It is not a rule that a pet’s bones are open until the second birthday, and it is not a rule that behavior is finished then. The calm-down article is the behavior half.",
    },
    {
      question: "How big will he be?",
      answer:
        "The AKC standard lists males at 23 to 24 inches and 65 to 75 pounds, females at 21½ to 22½ inches and 55 to 65 pounds. The size article has the pet-owner band of about 55 to 75 pounds. A puppy’s paws are not a scale.",
    },
    {
      question: "Can he jog now that he looks big?",
      answer:
        "Looks are not plates. The exercise articles say repetitive impact on hard surfaces is thought to stress growth plates, and the AKC’s puppy-exercise guidance puts sustained leash jogging for large breeds at about 12 to 18 months. Ask the veterinarian who can see this dog. A lanky teenager is not a clearance.",
    },
  ],
  sections: [
    {
      heading: "Bones, fill-out, and breeding maturity are three clocks",
      paragraphs: [
        "“Full grown” gets used for all three, and they do not land together. The AKC’s large-breed care article says fusion of growth plates is often around 16 to 18 months in large dogs, later than in toy breeds. That is the clock for repetitive running and jumping. The same guidance tells you to ask your own veterinarian before those sports.",
        "The body can keep filling out after the height looks finished. Extra pounds after that are the feeding articles, not a late growth spurt you should feed up. Feel the ribs. A Golden coat hides fat.",
      ],
      links: [
        { href: "/library/how-big-do-goldens-get", label: "How big do Golden Retrievers get?" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "What the club means by about two years",
      paragraphs: [
        "GRCA’s code of ethics says breeding dogs are generally not mature until about two years. Final hip and elbow certification, in that code and in OFA’s practice as this site already describes it, waits until 24 months. A young parent can only have preliminary orthopedic results. That sentence is about whether a dog should produce a litter. It is not a caption for your pet’s birthday cake.",
        "Behavior has its own range, in the calm-down article. A dog whose plates have fused can still be an enthusiastic adolescent. Do not wait for a growth milestone to start training, and do not start jogging because the dog “seems full grown” in the doorway.",
      ],
      links: [
        { href: "/library/grca-code-of-ethics", label: "The GRCA code of ethics" },
        { href: "/library/when-do-goldens-calm-down", label: "When do Goldens calm down?" },
      ],
    },
    {
      heading: "Feed the puppy you have, not the adult you imagine",
      paragraphs: [
        "Large-breed puppy food is the article on steady growth. Do not add calcium or a growth supplement unless the veterinarian says so. The AKC large-breed piece is explicit that extra products should be cleared with a vet, especially in a rapidly growing puppy.",
        "Stairs in ordinary house life are not the same as agility jumps. The stairs article is that distinction. A crate, a car harness, and a bed should be bought for the adult in the standard, not for the eight-week-old you can still lift.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/stairs-and-growth-plates", label: "Stairs and growth plates" },
        { href: "/library/body-condition-score", label: "Body condition score" },
      ],
    },
  ],
};
