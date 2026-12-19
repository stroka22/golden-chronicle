import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const feedingAfterSurgery: LibraryArticle = {
  slug: "feeding-after-surgery",
  title: "Feeding after surgery",
  description:
    "Why the discharge sheet is the diet, and why this page will not print a chicken-and-rice recipe.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["vomiting-and-diarrhea", "fish-oil", "pancreatitis", "large-breed-puppy-food"],
  sources: [s.akcLargeBreedFood],
  faqs: [
    {
      question: "Should I switch to chicken and rice?",
      answer:
        "Not from this page. If the clinic wrote a food and a number of days, follow that note. If the note says the usual food, use the usual food. A blog recipe is not a discharge instruction.",
    },
    {
      question: "Can I add fish oil to help healing?",
      answer:
        "Not unless the veterinarian who did the surgery says so. The fish-oil article is why a bottle is not a coat trick or a recovery plan. Bring the bottle to the recheck if you already bought it.",
    },
    {
      question: "The dog will not eat. Do I wait it out?",
      answer:
        "Call. A skipped meal the clinic warned you about is different from vomiting, a swollen belly, or a dog who will not get up. The vomiting article is the urgent list. Do not hide the appetite in a richer food.",
    },
  ],
  sections: [
    {
      heading: "The note you left with",
      paragraphs: [
        "Surgery diets are specific. Some dogs go home on the food they were already eating. Some are on a temporary diet for a named number of days. Some should not be fed at all until a time the clinic wrote down. That note outranks a webpage.",
        "If you lost the note, call the clinic before you improvise. Guessing a bland meal is how a dog who was supposed to stay on a prescription diet gets a different disease on top of the incision.",
      ],
      links: [{ href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea" }],
    },
    {
      heading: "What not to add",
      paragraphs: [
        "The AKC large-breed food guidance treats extra calcium, vitamin D, or a growth supplement on a complete diet as a veterinary question. The week after surgery is a worse time to experiment. No cottage cheese, no oil, no “healing powder.”",
        "Treats count. A handful of cheese because the dog looks sad can be a large part of the day’s calories, and it can be the fat load the pancreas article is about. Ask before you add them.",
      ],
      links: [
        { href: "/library/fish-oil", label: "Fish oil" },
        { href: "/library/pancreatitis", label: "Pancreatitis" },
        { href: "/library/best-recovery-suit-and-cone-for-golden-retrievers", label: "Best recovery suit and cone for Golden Retrievers" },
      ],
    },
    {
      heading: "Puppies and seniors",
      paragraphs: [
        "A puppy after a procedure is still a growing dog. Do not switch them to adult food to “keep them quiet.” The large-breed puppy article is the bag they were on, unless the clinic changed it.",
        "A senior who is nauseated, painful, or drinking more needs the recheck, not a richer bowl. Pain and appetite are the pain-signs article.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/pain-signs", label: "Pain signs" },
      ],
    },
  ],
};
