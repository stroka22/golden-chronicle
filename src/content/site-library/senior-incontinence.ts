import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const seniorIncontinence: LibraryArticle = {
  slug: "senior-incontinence",
  title: "Leaking in an older Golden",
  description:
    "Why a puddle in a senior’s sleep is a medical question first, and which causes Merck and the behavior pages say not to lump together.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["urinary-tract-infections", "cognitive-dysfunction", "house-training-an-adult", "pain-signs"],
  sources: [s.merckUrine, s.merckBehavior],
  faqs: [
    {
      question: "Is leaking just old age?",
      answer:
        "Not as a diagnosis. Merck says accidents, frequency, and blood can be a bladder infection, and that some dogs with infection show very little. Pain and confusion also change housetraining. Call. Do not buy a wash for the floor and call it managed.",
    },
    {
      question: "She leaks only while asleep. Is that an infection?",
      answer:
        "It might be a weak sphincter, and it might still be infection or another disease. You cannot tell from the laundry. The clinic wants the pattern: asleep or awake, small leaks or a full empty, blood or not, more water or not. Bring that note.",
    },
    {
      question: "He lifts his leg on the couch. Is that the same?",
      answer:
        "Often no. The house-training article, using Merck, separates marking on a vertical surface from a full squat that empties the bladder. Both can show up in a newly confusing house. Neither one is treated by scolding a senior.",
    },
    {
      question: "Can I give a human bladder drug?",
      answer:
        "No. If a drug belongs in the plan, it comes from the veterinarian after an exam and a urine test. This page will not name one.",
    },
  ],
  sections: [
    {
      heading: "Three different puddles",
      paragraphs: [
        "A senior Golden who was reliable and now leaves urine may be infected, painful, confused, marking, or leaking because the sphincter does not hold. Those are not one disease. Merck’s urinary page puts accidents and bloody urine on the infection list and says untreated infection can reach the kidneys. The cognitive article is the dog who seems to forget the door. The pain article is the dog who cannot get up in time.",
        "Watch once, kindly, and write it down. Asleep or awake. A dribble or a lake. Blood. Straining. More water bowls emptied. That note is the visit.",
      ],
      links: [
        { href: "/library/urinary-tract-infections", label: "Urinary tract infections" },
        { href: "/library/cognitive-dysfunction", label: "Canine cognitive dysfunction" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
    {
      heading: "Do not start with a punishment or a supplement",
      paragraphs: [
        "The adult house-training article is the management that still helps: a shorter interval, a leash to the door, a confined sleep spot if you cannot watch. It is not a license to correct a dog who leaked while unconscious. Punishment teaches the dog to hide the evidence.",
        "Do not restrict water. Do not add cranberry or a hormone from a human bottle. Ask the clinic whether they want a urine sample and how to catch it. A culture missed because the dog was already on a leftover pill is a worse week.",
      ],
      links: [
        { href: "/library/house-training-an-adult", label: "House training an adult rescue Golden" },
        { href: "/library/senior-bloodwork", label: "Senior bloodwork, questions to ask" },
      ],
    },
    {
      heading: "The house, while you wait for an answer",
      paragraphs: [
        "Wash bedding. A belly that stays wet will burn the skin. Let the dog out more often, including the last thing at night and the first thing in the morning. Rugs on the path to the door help a stiff dog arrive. The senior-care article is that path.",
        "If the veterinarian names a cause, ask what success looks like and what should make you call back. Leaking that continues after a treated infection is a second question, not a failure of the laundry.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/senior-car-and-stairs", label: "Helping a senior into the car" },
        { href: "/gear/best-dog-beds", label: "Dog bed picks for Golden Retrievers: sizes, foam and covers" },
      ],
    },
  ],
};
