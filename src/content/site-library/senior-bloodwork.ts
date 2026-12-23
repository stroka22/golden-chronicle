import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const seniorBloodwork: LibraryArticle = {
  slug: "senior-bloodwork",
  title: "Senior bloodwork, questions to ask",
  description:
    "How to talk about laboratory tests for an older Golden without treating a webpage as a panel or a diagnosis.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["senior-golden-care", "wellness-visit-checklist", "urinary-tract-infections", "hypothyroidism"],
  sources: [s.aahaSeniorCare, s.avmaPetOwners, s.merckUrine],
  faqs: [
    {
      question: "Which blood tests does an older Golden need?",
      answer:
        "The ones your veterinarian recommends after they have examined this dog. This page will not print a panel. AAHA’s senior-care materials are why the visit gets more deliberate with age. Ask which tests they want, what a normal result would not rule out, and what an abnormal result would change.",
    },
    {
      question: "He seems fine. Can we skip labs?",
      answer:
        "You can decline a test. Do it after you understand what it was for. Drinking more, losing weight, a changing appetite, or a duller dog are reasons not to skip. “He seems fine” is also what families say in the months before those signs, which is the point of a baseline.",
    },
    {
      question: "A number was a little off. Is he sick?",
      answer:
        "Not from one line on a portal. Ask whether they want a recheck, a urine test, or nothing. Trends matter more than a single flag. Do not start a supplement because a lab comment looked serious.",
    },
    {
      question: "Does bloodwork replace the eye and mouth exam?",
      answer:
        "No. The senior-eye and dental articles are looking at organs a chemistry panel does not see. Bloodwork is one drawer of the visit. Lumps, pain, and confusion are the others.",
    },
  ],
  sections: [
    {
      heading: "Questions, not a menu",
      paragraphs: [
        "Older Goldens are the dogs whose slow diseases show up as thirst, weight, and stamina before they show up as a crisis. AAHA’s senior-care guidance is the reason clinics talk about screening instead of waiting for a collapse. What to draw is a clinical choice: age, the exam, and the history. A webpage that lists twelve abbreviations is pretending to be that choice.",
        "Ask three things. What are you looking for. What will we do differently if it is abnormal. What will we do if it is normal. A test that cannot change the plan is a test you can decline. A test that would catch kidney or thyroid disease early is a test you should understand before you wave it off.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/wellness-visit-checklist", label: "How to use a wellness visit" },
      ],
    },
    {
      heading: "Bring the signs the tube cannot see",
      paragraphs: [
        "Water intake, appetite, urine accidents, a cough, a limp, and a lump with a date. The urinary article is why accidents are not automatically old age. The hypothyroidism article is why a single thyroid number is easy to misread, which is already why that page sends you back to the clinic. Do not add a lab you ordered online to the pile.",
        "Ask whether urine belongs with the blood. Merck’s urinary page is clear that some infections and some kidney problems announce themselves as thirst and dilute urine. A blood panel without that story can be the wrong half.",
      ],
      links: [
        { href: "/library/urinary-tract-infections", label: "Urinary tract infections" },
        { href: "/library/hypothyroidism", label: "Hypothyroidism in Golden Retrievers" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
    {
      heading: "How to read the result",
      paragraphs: [
        "Wait for the veterinarian’s sentence, not the portal’s color. Write down what they want repeated and when. Ask which medicines or preventives should pause before a recheck if they say so. Do not change the food because one value moved, unless they told you to.",
        "Cost is a fair question. The first-year cost article is the habit of asking for a price before the draw. Insurance may or may not pay for screening. The pre-existing article is a different problem: a diagnosis the lab finally names. Screening is how you meet that diagnosis on a weekday.",
      ],
      links: [
        { href: "/library/first-year-vet-costs", label: "First-year veterinary costs" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
      ],
    },
  ],
};
