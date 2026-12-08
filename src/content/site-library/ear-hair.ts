import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const earHair: LibraryArticle = {
  slug: "ear-hair",
  title: "Ear hair and whether to pluck",
  description:
    "Why a Golden’s coated ears are not a home plucking project, and what the grooming article says to do instead.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["ear-infections", "chronic-ear-disease", "grooming-and-shedding", "how-often-to-bathe"],
  sources: [s.akcGrooming, s.akcEars],
  faqs: [
    {
      question: "Should I pluck my Golden’s ear hair?",
      answer:
        "Not as a project you start because the ears look fuzzy or the infections came back. The grooming article says wipe only what you can see, with a cleaner your veterinarian has approved, and do not push anything down the canal. If hair removal belongs in the plan, the clinic shows you. A plucked, inflamed canal is easy to make worse.",
    },
    {
      question: "What do I do with the hair I can see?",
      answer:
        "The long hair on the flap and behind the ear is coat, not canal. Brush it so it does not mat. The mat article is behind the ears. That is a brush job. It is not tweezers in the canal.",
    },
    {
      question: "He swims. Does that change the rule?",
      answer:
        "Swimming is a reason to dry the ear you can see and to watch for odor. It is not a reason to pluck. The ear-infection article is the hanging ear that holds moisture. A cleaner the veterinarian has shown you is the home step. Powder, alcohol, and a pluck “so they dry” are how canals get worse.",
    },
    {
      question: "The groomer wants to pluck. What do I say?",
      answer:
        "Ask your veterinarian first if the ears have been infected. Tell the groomer the dog is a Golden and that you do not want a routine canal pluck unless a clinician asked for it. A groomer who reports odor or pain is handing you a reason to call the clinic, which the grooming article already says to take seriously.",
    },
  ],
  sections: [
    {
      heading: "Coated ears are the breed, not a flaw",
      paragraphs: [
        "The AKC grooming guidance notes that Goldens have coated, hanging ears, and that this shape makes infections more likely, especially in dogs who swim. A normal ear smells faintly of dog, not of yeast or decay, and the flap is not red or thickened. Hair on the outside of that flap is the coat. Hair packed in the canal is a different question, and it is not one you answer with a YouTube pluck.",
        "Check the ears once a week, which is the grooming article’s rhythm. Lift the flap in good light. Wipe only what you can see. Stop if the dog pulls or the skin is red. That stop is the appointment.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
      ],
    },
    {
      heading: "Why routine plucking is the wrong first step",
      paragraphs: [
        "The chronic-ear article already says not to start plucking because infections returned. Pulling hair can inflame the canal you were trying to help, and it does not treat the allergy or the moisture that often sits underneath. The AKC’s ear guidance, used on the infection page, is that over-cleaning can strip protective oils, and that the canal holds whatever you pour in. A pluck plus a harsh cleaner is two insults.",
        "If a veterinarian looks in the ear and shows you a specific way to remove hair, follow that demonstration for this dog. It is not a standing order for every Golden in the house, and it is not a monthly groomer default you add without asking.",
      ],
      links: [
        { href: "/library/chronic-ear-disease", label: "When ear infections keep coming back" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
      ],
    },
    {
      heading: "The outside of the ear still needs a brush",
      paragraphs: [
        "Mats behind the ears are common because the hair is longer and the dog rubs. The mat article says mist, do not yank, and do not cut a mat out with scissors against the skin. That work keeps the flap comfortable. It does not require entering the canal.",
        "After a swim or a bath, dry the flap and the entrance you can see. The bathing article is the freshwater rinse. Odor, head shaking, or a dog who will not let you lift the ear is the infection article’s call, not a more aggressive pluck.",
      ],
      links: [
        { href: "/library/mats-and-feathering", label: "Mats behind the ears and in the feathering" },
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
      ],
    },
  ],
};
