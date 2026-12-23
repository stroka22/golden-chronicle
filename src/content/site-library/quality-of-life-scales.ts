import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const qualityOfLifeScales: LibraryArticle = {
  slug: "quality-of-life-scales",
  title: "Quality-of-life scales",
  description:
    "How to use a checklist with your veterinarian when a Golden is old or ill, and why the number is not a verdict.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["hospice-care", "end-of-life-and-memorials", "pain-signs", "senior-golden-care"],
  sources: [s.avmaEuthanasia, s.aahaHospice],
  faqs: [
    {
      question: "Is there a score that means it is time?",
      answer:
        "Not one this site will print. The end-of-life article says the AVMA describes euthanasia and does not hand you a number that replaces your veterinarian. A scale can show you appetite, pain, and good days versus bad days. The decision is the conversation those notes support.",
    },
    {
      question: "What should I actually write down?",
      answer:
        "Whether the dog ate, whether they rested, whether they could get outside to urinate without panic or pain, whether they sought you out, and whether the bad stretch was an hour or a day. The pain-signs article is the quiet version of hurt. A video of the stairs is more useful than a mood.",
    },
    {
      question: "We disagree in the house. Who wins?",
      answer:
        "Bring the notes to the veterinarian who has examined the dog. A scale is a way to stop arguing from memory. It is not a vote. Ask the clinic what they would watch next, and what would change their mind. Write that down too.",
    },
    {
      question: "Can a scale be used during hospice, not only at the end?",
      answer:
        "Yes. The hospice article is care aimed at comfort. A weekly note tells you whether that care is working: more rest, less pain, a walk to the mailbox that still happens. If the notes only get worse, that is the next appointment, not a reason to hide the paper.",
    },
  ],
  sections: [
    {
      heading: "A list, not a sentence",
      paragraphs: [
        "Families find quality-of-life scales when they are already tired. The useful part is the categories the end-of-life article already treats as the point of a checklist: appetite, pain, mobility, and good days versus bad days. AAHA’s hospice page is about care aimed at comfort rather than a cure. A scale belongs in that frame. It asks whether the plan is helping the dog, not whether you have loved them enough.",
        "This page will not reproduce a numbered worksheet or a cutoff. Those sheets change, and a cutoff without the dog in the room is how the internet practices medicine. Use a sheet your veterinarian respects, or a plain notebook with the same questions every day. The point is the trend.",
      ],
      links: [
        { href: "/library/hospice-care", label: "Hospice care at home" },
        { href: "/library/end-of-life-and-memorials", label: "End-of-life planning and memorials" },
      ],
    },
    {
      heading: "What to record so the visit is about the dog",
      paragraphs: [
        "One line a day is enough. Ate breakfast or left it. Slept, or paced. Needed help to stand. Sought the family, or hid. Had a stretch of the day that looked like their old self, and how long it was. The pain-signs article is why “he didn’t cry” is not the same as “he was comfortable.”",
        "Bring two weeks if you have them. A single terrible Tuesday is not the whole dog, and a single good visit to the clinic is not the whole dog either. The senior-care article is the rest of the body: weight, mouth, eyes, confusion at night. Mention those. A scale that only scores happiness will miss a mouth that hurts.",
      ],
      links: [
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/senior-eye-exams", label: "Eye exams, including after age seven" },
      ],
    },
    {
      heading: "How to use the page in the room",
      paragraphs: [
        "Hand the notes over and ask what the veterinarian sees that you weighted wrong. Ask what treatment is for: comfort, more time, or information. Ask what a bad day at home should prompt, including a call after hours. The after-euthanasia article is not the next required step. It is there so the practical hour is not the first time you hear the questions.",
        "If the household is split, the notes are the shared object. People remember different days. The dog’s pattern is what the clinic can respond to. You are allowed to want more time. You are allowed to say the dog is suffering. The scale does not get to want either thing. You and the veterinarian do.",
      ],
      links: [
        { href: "/library/after-euthanasia", label: "After the euthanasia appointment" },
        { href: "/library/children-and-grief", label: "Children and the death of a dog" },
      ],
    },
  ],
};
