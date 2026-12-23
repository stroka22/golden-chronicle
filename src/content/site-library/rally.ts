import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const rally: LibraryArticle = {
  slug: "rally",
  title: "Rally",
  description:
    "What the AKC requires before a dog may enter rally, and why six months is an entry age rather than a fitness clearance.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["obedience", "canine-good-citizen", "leash-reactivity", "training-basics"],
  sources: [s.akcRally, s.akcLimited, s.akcLargeBreed],
  faqs: [
    {
      question: "How old does a dog have to be?",
      answer:
        "The AKC rally page says a dog must be at least six months old and physically sound to compete. Six months is the entry rule. It is not a promise that a Golden’s growth plates, attention, or leash skills are ready.",
    },
    {
      question: "Can a mixed-breed or altered dog enter?",
      answer:
        "The AKC says all dogs are welcome, purebred or mixed, through the registration paths it lists, and that spayed females and neutered males may participate. Females in season may not. Read the current page for the registration options. This article will not reprint them.",
    },
    {
      question: "Is rally the same as obedience?",
      answer:
        "No. They are both AKC companion events, and the limited-registration page lists both. Rally is the one the AKC describes as an introduction to companion events. The signs, the course, and the scoring are in the current regulations.",
    },
  ],
  sections: [
    {
      heading: "An entry rule, not a training plan",
      paragraphs: [
        "The AKC calls rally a sport open to all dogs and describes it as a starting point for people new to companion events. To compete, the page says the dog must be at least six months old and physically sound. Females in season are not eligible. Deaf dogs are eligible. The rest of the eligibility list, including which AKC number the dog needs, is on that page.",
        "A Golden with limited registration may enter. The limited-registration page names rally among the events that stay open when breed-ring competition does not.",
      ],
      links: [
        { href: "/library/obedience", label: "Obedience" },
        { href: "/library/akc-registration", label: "AKC registration" },
      ],
    },
    {
      heading: "What this page will not copy",
      paragraphs: [
        "Stations, signs, and time limits change. Training from a blog diagram is how you practice a course the club is no longer using. Read the regulations for the trial you want to enter.",
        "The skill underneath the signs is a dog who can walk with you, sit, and down without a fight. If the leash turns into lunging at other dogs, fix that before you add a numbered course. The leash-reactivity article is that problem.",
      ],
      links: [{ href: "/library/leash-reactivity", label: "Leash reactivity" }],
    },
    {
      heading: "Sound means this dog",
      paragraphs: [
        "“Physically sound” is the AKC’s phrase. It does not define itself for a Golden who is still growing or who has had a limp. The large-breed guidance treats repetitive impact as a question for your veterinarian through the months when growth plates are open, often into 16 to 18 months. A rally course that includes jumps is that question. Heelwork on a flat floor is a different load.",
        "Stop if the dog is sore the next day. A qualifying score is not a treatment.",
      ],
      links: [{ href: "/library/agility", label: "Agility and joints" }],
    },
  ],
};
