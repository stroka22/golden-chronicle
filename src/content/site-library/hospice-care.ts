import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const hospiceCare: LibraryArticle = {
  slug: "hospice-care",
  title: "Hospice care at home",
  description:
    "How AAHA distinguishes palliative care from hospice, and the questions to ask a veterinarian before a crisis writes the plan for you.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["end-of-life-and-memorials", "pain-signs", "cognitive-dysfunction", "senior-golden-care"],
  sources: [s.aahaHospice, s.aahaSeniorCare, s.avmaEuthanasia],
  faqs: [
    {
      question: "What is the difference between palliative care and hospice?",
      answer:
        "AAHA’s senior-care guidelines say palliative care is symptom and pain management that can sit alongside treatment aimed at the disease, for a chronic, progressive, or terminal diagnosis. Hospice is the end stage of that care: planning the decline, a crisis, and how the family wants the animal’s death to happen, by euthanasia or a palliated death. Both are veterinary plans, not a decision to stop calling the clinic.",
    },
    {
      question: "What should I ask at the hospice conversation?",
      answer:
        "What the disease is likely to do next. Which signs mean pain is no longer controlled. What a bad night looks like and whom you call. Whether death at home, euthanasia at the clinic, or a home euthanasia service is available. What you can physically do, and what you cannot. AAHA says a daily plan and a crisis plan should be written down. If the first appointment is overwhelming, schedule a second one.",
    },
    {
      question: "Does choosing hospice mean I have given up?",
      answer:
        "AAHA describes hospice as care that lets the family spend time with the pet and deal with grief while the pet is kept comfortable. It is not neglect. Uncontrolled pain, or a dog who cannot be kept clean and calm, is a reason to call back, not a reason to endure the weekend.",
    },
    {
      question: "How do we know it is time for euthanasia?",
      answer:
        "The AVMA says the decision is personal and does not have to be solitary, and it offers a question many families use: whether the pet is having more bad days than good days. The quality-of-life guide on this site walks through that conversation. Your veterinarian, who can see this dog, helps you apply it. This article will not pick the day.",
    },
  ],
  sections: [
    {
      heading: "Two words the guidelines do not use as synonyms",
      paragraphs: [
        "When a Golden has a disease that will not be fixed, people often say “hospice” for any gentle plan. AAHA’s 2023 senior-care guidelines split the words. Palliative care is symptom and pain control that can run next to treatment, for a chronic, progressive, or terminal diagnosis. It includes a plan for symptoms, pain, and sometimes rehabilitation, so the patient suffers less whatever the life stage. Hospice is the end stage of palliative care. It adds planning for how this disease declines, what you will do in a crisis, and how the family wants death to occur: euthanasia, or a death palliated from the disease itself.",
        "The point of both, as AAHA writes it, is that the family is taught to care for the dog, to have time with them, and to face grief that starts before the death. That is not a DIY project. The introductory conversation may be long. AAHA’s discussion of these visits says that if you are overwhelmed, book another appointment rather than pretending you absorbed an hour of bad news.",
      ],
      links: [
        { href: "/library/end-of-life-and-memorials", label: "End-of-life planning and memorials" },
        { href: "/knowledge/quality-of-life-and-saying-goodbye", label: "Quality of life and saying goodbye" },
      ],
    },
    {
      heading: "Questions worth writing down",
      paragraphs: [
        "Start with the disease you actually have, not a generic old dog. What is likely to happen next, in what sort of time, with what uncertainty? Which signs mean pain, nausea, or distress is not controlled? What should you do at 2 a.m., and which number do you call? AAHA says a daily plan and a crisis plan should exist so the family is not inventing medicine while frightened. Ask what nursing you can realistically do. Stairs, lifting a Golden, giving medicines, and cleaning a dog who can no longer walk outside are physical facts. A plan that ignores them will fail on a Wednesday.",
        "Ask about the death itself before the week it happens. If euthanasia is the choice, where can it happen, who can be present, and what happens to the body afterward? Home euthanasia services are something AAHA notes have become easier to find. If a palliated death is the choice, ask what sedation means and what suffering looks like so you are not guessing. The AVMA’s euthanasia page says the decision does not have to be solitary. Use that. Bring the person who will be in the house that night.",
      ],
      links: [
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
    {
      heading: "Comfort is a medical job",
      paragraphs: [
        "Pain control is not optional scenery. The pain article is the behavior you might miss: a dog who is quiet, off their food, or reluctant to be touched. Tell the clinic about those signs between visits. Do not add human pain tablets. Ask what an increase in panting, restlessness, or a refusal to lie down means for the dose you were given. Nausea, accidents, and confusion change the plan too. Cognitive dysfunction and hospice often arrive together. A predictable room, nonslip floors, and water the dog can reach are part of nursing. They are not a substitute for a veterinarian who is still in charge.",
        "Track days simply. The quality-of-life guide suggests noticing appetite, comfort, mobility, and joy, and the AVMA’s question about more bad days than good days. A calendar with a mark for each day keeps grief from editing the week. Bring it to the recheck. AAHA says the client is usually the best advocate and that the veterinary team may still need to guide the decision. Let them. You are not failing the dog by asking whether this is still fair.",
      ],
      links: [
        { href: "/library/cognitive-dysfunction", label: "Canine cognitive dysfunction" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "The house, the other people, and the afterward",
      paragraphs: [
        "Children need a true sentence, not a disappearance. The end-of-life article on this site is where memorials and the shape of goodbye are discussed without turning this page into a script. Other pets may search for the dog. Keep their routine. Identify a friend who can drive if you cannot. If you travel, write the crisis plan where a sitter can read it, including the phrase that means “go to the emergency hospital.”",
        "Afterward, the clinic can still help: ashes or burial, a paw print if you want one, and a referral if grief is heavier than you expected. None of that has to be decided in the parking lot if you asked in the first hospice visit. The goal of the questions is a smaller night. You already know whom to call, what pain looks like in this dog, and what you decided about the end. The rest is care, one day at a time, with a veterinarian who has agreed to stay on the phone.",
      ],
      links: [
        { href: "/knowledge/senior-comfort-and-mobility", label: "Senior comfort and mobility" },
      ],
    },
  ],
};
