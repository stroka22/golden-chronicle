import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const rescuePuppies: LibraryArticle = {
  slug: "rescue-puppies",
  title: "Adopting a Golden puppy from rescue",
  description:
    "A rescue puppy is still a puppy: vaccines, nights, and training, plus a history that may be a blank.",
  stage: "puppy",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["puppy-vs-adult", "first-30-days-rescue", "puppy-weeks-8-to-10", "core-vaccines"],
  sources: [s.grcaEthics, s.aahaCore],
  faqs: [
    {
      question: "Is a rescue puppy easier than a breeder puppy?",
      answer:
        "No. The body is still a Golden puppy: nights, bites, shots, and a large adult at the end. The difference is what you can know. A breeder puppy should have parents you can look up. A rescue puppy may have no parents on paper. The puppy-versus-adult article says a blank is a plan, not a reason to invent a story.",
    },
    {
      question: "What should the rescue give me?",
      answer:
        "Whatever they have: vaccines, deworming, a microchip number, and the behavior they actually saw. “We don’t know” is an acceptable sentence. A group that invents a perfect history is not. The records article is the folder. Transfer the chip into your name.",
    },
    {
      question: "Are the shots finished?",
      answer:
        "Often no. AAHA’s core series exists because maternal antibody can block a vaccine, so puppies need a series. Ask what was given and when, and book the veterinarian in the first days. Do not take the puppy to a dog park to celebrate. The socialization article is what you can do before the series is done.",
    },
    {
      question: "What if the puppy is sick in the first week?",
      answer:
        "Call. The diarrhea article is the first-week rule. A rescue puppy from a shelter or a transport can be stressed and contagious. Isolate from resident pets as your veterinarian advises. Do not wait out bloody stool because the puppy “just needs to settle.”",
    },
  ],
  sections: [
    {
      heading: "A puppy plan, with fewer papers",
      paragraphs: [
        "People adopt a Golden puppy from rescue because they want the baby photos without a breeder, or because a litter was surrendered. The weeks-8-to-10 article still applies: toilet trips, short absences, handling, and sleep. The night-waking and bite articles still apply. Rescue does not shrink the job.",
        "What changes is the pedigree. GRCA’s screenings are for breeding dogs you can identify. If the parents are unknown, you cannot look up hips and eyes. That is not a moral failing of the puppy. It is a reason to have a veterinarian and to budget for the surprises clearances are meant to reduce. The parent-test article explains what you do not have. It does not mean you should refuse the dog.",
      ],
      links: [
        { href: "/library/puppy-weeks-8-to-10", label: "A Golden puppy at 8 to 10 weeks" },
        { href: "/library/puppy-vs-adult", label: "Puppy vs adult adoption" },
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
      ],
    },
    {
      heading: "The first days",
      paragraphs: [
        "The first-30-days article is the dull schedule: one door, one phrase, short outings, no parade of visitors. A rescue puppy may never have been in a house. Assume nothing about housetraining. The crate is a bedroom if the puppy can rest there, not a punishment, which is the AKC line the alone article uses.",
        "If a resident dog lives there, the resident-dog article comes before the puppy has the run of the house. Feed apart. Let the adult leave. A cute photo is not an introduction.",
      ],
      links: [
        { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
        { href: "/library/puppy-and-resident-dog", label: "A puppy and a resident dog" },
        { href: "/library/core-vaccines", label: "Core vaccines for a Golden puppy" },
      ],
    },
    {
      heading: "Ask the group real questions",
      paragraphs: [
        "Where did the litter come from. What veterinary care has happened. Why are they available. May you meet the puppy, or are you buying a transport photo. The scam article is the listing that needs another fee before the dog moves. A real rescue can tell you what it does not know.",
        "CARE, in the CARE article, is GRCA’s rescue standard. Use it as a question, not as a logo you assume. Then go home and be the puppy’s trainer. The class article is how soon that can start once your veterinarian agrees.",
      ],
      links: [
        { href: "/library/grca-care", label: "GRCA CARE" },
        { href: "/library/puppy-scams", label: "Puppy scams" },
        { href: "/library/puppy-classes", label: "Puppy classes" },
      ],
    },
  ],
};
