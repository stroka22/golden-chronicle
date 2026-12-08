import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const memorialChronicle: LibraryArticle = {
  slug: "memorial-chronicle",
  title: "A Chronicle after a Golden has died",
  description:
    "What this site means by a memory Chronicle, and where grief care lives instead of in a signup form.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["after-euthanasia", "children-and-grief", "end-of-life-and-memorials", "golden-retriever-lifespan"],
  sources: [s.aahaSeniorCare],
  faqs: [
    {
      question: "Is a memory Chronicle a grief service?",
      answer:
        "No. It is a place to keep the dog’s story, for the family or shared with the registry, the same way a living Chronicle keeps Gotcha Day and the birthdays. The after-euthanasia article is the care. This page is the record.",
    },
    {
      question: "Do I have to publish it?",
      answer:
        "The site describes the memory Chronicle as kept for the family or shared with the registry. Sharing is a choice you make in the product, not a requirement of mourning. If you do not want strangers to read it, do not share it.",
    },
    {
      question: "What do I tell a child?",
      answer:
        "Not a form field. The children-and-grief article is that conversation. A Chronicle can hold a photo and a date. It does not replace the talk.",
    },
  ],
  sections: [
    {
      heading: "Two kinds of Chronicle",
      paragraphs: [
        "This site keeps two kinds of Chronicle. A living one grows with the dog at your feet: Gotcha Day, the first swim, the birthdays. An “In Loving Memory” Chronicle is for the Golden who has gone ahead: a quiet place for the story, kept for the family or shared with the registry.",
        "You start one the same way you start any Chronicle, from the signup. Nothing on that form is a medical record, and nothing on it is a substitute for the veterinarian who knew the dog.",
      ],
      links: [{ href: "/signup", label: "Start a Chronicle" }],
    },
    {
      heading: "Grief is a different page",
      paragraphs: [
        "The days after euthanasia are their own article: what the house feels like, what to do with the bowl, when to call someone. AAHA’s senior-care guidelines are about the living senior and the end of life as a clinical stage. They are not a template for a memorial post.",
        "Write what you want the family to remember. Skip a diagnosis you are not sure of. A wrong disease name in a public note is a hard thing to undo.",
      ],
      links: [
        { href: "/library/after-euthanasia", label: "After the euthanasia appointment" },
        { href: "/library/children-and-grief", label: "Children and grief" },
      ],
    },
    {
      heading: "What not to put in the story",
      paragraphs: [
        "Do not post another family’s dog, a breeder’s address as blame, or a drug dose. The end-of-life article is the planning that happens before the day, if you are not there yet.",
        "A lifespan number is a range, not a eulogy. The lifespan article is why a printed range is not a promise, and not a failure if the dog died outside it.",
      ],
      links: [
        { href: "/library/end-of-life-and-memorials", label: "End-of-life planning" },
        { href: "/library/golden-retriever-lifespan", label: "Lifespan" },
      ],
    },
  ],
};
