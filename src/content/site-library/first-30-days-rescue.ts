import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const first30DaysRescue: LibraryArticle = {
  slug: "first-30-days-rescue",
  title: "The first 30 days with a rescue Golden",
  description:
    "How to give an adult Golden a small, predictable start in a new house, without a boot-camp schedule this site will not invent.",
  stage: "adult",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["adopting-a-golden-retriever", "house-training-an-adult", "alone-time", "adoption-medical-records"],
  sources: [s.grcaCare, s.aahaPetProof],
  faqs: [
    {
      question: "Should we introduce him to every friend this weekend?",
      answer:
        "No. The first days are for the household, the yard, and the veterinary exam. Visitors, dog parks, and a full day of errands can wait until the dog is eating, sleeping, and not glued to the door. A Golden who loves people will still be exhausted by a new life.",
    },
    {
      question: "He is not house trained and he is four. Is that normal?",
      answer:
        "It is common enough that there is a whole article for it. A new house, a medical issue, or a dog who was never taught can all look the same in week one. Rule out the medical piece at the first exam. Then use the adult house-training plan: supervise, confine, and reward the outside trip. Do not punish puddles you did not see.",
    },
    {
      question: "When can he be alone?",
      answer:
        "Start shorter than you hope. The alone-time article is the puppy version of the same skill, and it applies to a newly adopted adult who has never had your Tuesday. A dog who panics is the separation article, not a longer crate on day three.",
    },
    {
      question: "Do we change the food immediately?",
      answer:
        "Keep the food the rescue was feeding until the dog is settled, then change gradually if your veterinarian agrees. The switching article is the mix. A new house plus a new bag is how you get diarrhea you cannot interpret.",
    },
  ],
  sections: [
    {
      heading: "A small map of the house",
      paragraphs: [
        "AAHA’s pet-proofing guidance is the same house a puppy would inspect, and an adult Golden inspects it faster. Trash, medicines, and the other dog’s bowl are not theoretical. The puppy-proofing article is the list. Use it even if the dog is six. Give the new dog one or two rooms, a bed, and a leash indoors if you cannot watch. Freedom of the whole house is what you add after a week of no disasters, not before.",
        "Keep the schedule dull. Same door for the yard. Same bowl. Same phrase. The foster’s notes are the starting routine. If they said the dog sleeps in a crate, start there. If they said the dog has never been crated, do not make the first night a lock.",
      ],
      links: [
        { href: "/library/puppy-proofing", label: "Puppy-proofing a house for a Golden" },
        { href: "/library/house-training-an-adult", label: "House training an adult rescue Golden" },
      ],
    },
    {
      heading: "The veterinary visit is part of the adoption",
      paragraphs: [
        "Book it before the dog arrives if you can. Bring every record the rescue gave you. The medical-records article is what to have asked for. Tell the clinic this is a newly adopted Golden, and ask what they want to recheck: heartworm test, fecal, vaccines, a mouth, a limp. Do not start a leftover medication from the foster bin at a guessed dose.",
        "Insurance and an emergency fund are easier to think about before this visit writes a new diagnosis. The pre-existing and emergency-fund articles are that money. They do not replace the exam.",
      ],
      links: [
        { href: "/library/adoption-medical-records", label: "Medical records to request at adoption" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
        { href: "/library/emergency-fund", label: "An emergency fund" },
      ],
    },
    {
      heading: "Training is refreshment, not a verdict",
      paragraphs: [
        "Assume the dog knows less than the ad implied, and more than a puppy. Sit, a leash, and a name are enough for week one. The training-basics article is the method: pay the behavior, do not invent a correction because you are embarrassed in front of neighbors. Resource guarding and fear of men or children, if the foster warned you, are not week-one projects to “test.” The guarding article is why you do not take the bowl away to see.",
        "By the end of the month you should know how the dog eats, sleeps, and asks to go out. You will not know the whole personality. That is the point of a month. The adoption article is the decision you already made. This one is only the landing.",
      ],
      links: [
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/library/alone-time", label: "Alone-time training" },
        { href: "/library/resource-guarding", label: "Resource guarding" },
        { href: "/library/switching-dog-food", label: "Switching foods" },
      ],
    },
  ],
};
