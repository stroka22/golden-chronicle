import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const doggyDaycare: LibraryArticle = {
  slug: "doggy-daycare",
  title: "Dog daycare",
  description:
    "Questions to ask before a Golden spends the day with unfamiliar dogs, including vaccines, rest, and what the staff does when play goes wrong.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["boarding-vs-sitter", "non-core-vaccines", "leash-reactivity", "puppy-classes"],
  sources: [s.avsabPuppySocialization, s.aahaCore],
  faqs: [
    {
      question: "Is daycare the same as a dog park?",
      answer:
        "No. A park is unsupervised dogs of unknown history. AVSAB tells owners to avoid that for puppies. Daycare is a business that should be supervising, separating play, and requiring vaccines. It can still be too much dog for a Golden who lunges, panics, or cannot rest. Ask what they do with a dog who is overwhelmed. “They’ll figure it out” is a poor answer.",
    },
    {
      question: "What vaccines do they want?",
      answer:
        "Ask, and then ask your veterinarian. Core vaccines are the core article, including leptospirosis as AAHA’s guidelines now present them. Bordetella is the non-core example people mean by kennel cough, and a daycare may require it because of how the dog will live that day. A requirement is not the same word as core. Do not start a vaccine the night before the first drop-off.",
    },
    {
      question: "Can daycare replace a walk and training?",
      answer:
        "No. A day of play can leave a Golden overtired and rude in the evening, which is the witching-hour problem in an adult body. You still need a settle skill and a real walk that is not chaos. Daycare is not a trainer.",
    },
    {
      question: "My dog is reactive on leash. Should he go?",
      answer:
        "Not until someone who has seen him says the play group is fair. The reactivity article is why a daycare lobby full of dogs can be the worst room. A sitter or a walker may be the better Tuesday. The boarding article compares those options without a price.",
    },
  ],
  sections: [
    {
      heading: "A supervised day is still a lot of dogs",
      paragraphs: [
        "Daycare is how some households cover a workday. It is not automatically kind. A Golden who loves people may still be exhausted, bullied, or practicing terrible greetings for eight hours. Visit at the busy time, not only at the tour. Watch whether dogs can leave the play, whether anyone is actually watching, and whether rest is a real break or a slogan.",
        "AVSAB’s socialization statement is about pleasant, controlled exposure and about avoiding places full of unknown dogs while a puppy is learning. A daycare that mixes tiny puppies with rude adolescents is not that statement. Ask how groups are split.",
      ],
      links: [
        { href: "/library/boarding-vs-sitter", label: "Boarding versus a sitter" },
        { href: "/library/socialization-and-vaccines", label: "Socialization during the vaccine series" },
      ],
    },
    {
      heading: "Health rules are part of the contract",
      paragraphs: [
        "Core vaccines, the ones your veterinarian says are due, and whatever non-core vaccine the facility requires for shared air. The non-core article is Bordetella, Lyme, and influenza. Ask how far ahead they want them. Ask what happens if a dog in the group is coughing. A facility that cannot answer is guessing with your dog.",
        "Parasites, spay or neuter rules, and intact dogs are their policy. Read it. The spay article is why a facility rule is not your veterinarian’s timing decision. If those conflict, you need a different plan for the workday, not a surgery you did not choose.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for a Golden puppy" },
        { href: "/library/non-core-vaccines", label: "Non-core vaccines" },
        { href: "/library/spay-and-neuter-timing", label: "Spay and neuter timing" },
      ],
    },
    {
      heading: "After pickup",
      paragraphs: [
        "A dog who will not eat, limps, or bites harder at home had too much day. Skip the next session and tell them what you saw. The limping article is a sore dog, not “daycare tired.” The nap article is the overtired evening. Do not add a second outing to burn off daycare.",
        "If you would not leave a child in that room, do not leave the dog. A walker, a sitter, or a shorter day are the boarding article’s other doors. Loneliness is real. So is a bad group.",
      ],
      links: [
        { href: "/library/puppy-naps", label: "Sleep and overtired puppies" },
        { href: "/library/leash-reactivity", label: "Reactivity on walks" },
      ],
    },
  ],
};
