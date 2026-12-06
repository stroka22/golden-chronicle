import { sources } from "@/content/sources";
import type { GuideChapter } from "@/content/types";

export const questionsAndRedFlags: GuideChapter = {
  slug: "questions-and-red-flags",
  chapter: 4,
  title: "Questions to ask, and red flags",
  summary:
    "The questions worth asking any breeder or rescue, and the warning signs that mean it is time to keep looking.",
  reviewed: "2026-12-06",
  readingMinutes: 3,
  healthNote: false,
  sections: [
    {
      heading: "A conversation, not a transaction",
      paragraphs: [
        "A good breeder or rescue will ask you a lot of questions about your home, your schedule, and your experience with dogs; the Golden Retriever Club of America (GRCA) notes that responsible breeders interview potential buyers. Welcome it, and ask just as many questions in return. GRCA calls the exchange of health information between breeders and buyers an expected and customary practice.",
      ],
    },
    {
      heading: "Questions for a breeder",
      paragraphs: [],
      bullets: [
        "May I have both parents’ registered names and registration numbers, so I can look up their hip, elbow, eye, and heart results on OFA?",
        "Are the parents’ eye exams current, within the last 12 months?",
        "Can I meet the mother, and the father if he lives with you?",
        "How are the puppies raised and socialized, and where do they spend their days?",
        "What health problems have appeared in your dogs’ families, including conditions that have no screening test?",
        "What will come home with the puppy: food, records, a contract?",
        "Will you stay in touch, and what happens if I can no longer keep the dog at any point in its life?",
      ],
    },
    {
      heading: "Questions for a rescue",
      paragraphs: [],
      bullets: [
        "What do you know about this dog’s history, health, and behavior?",
        "Has the dog lived with children, other dogs, or cats, and how did it go?",
        "What veterinary care has the dog had, and which records come with them?",
        "What support do you offer after adoption, and what happens if the match is not working?",
      ],
    },
    {
      heading: "Red flags",
      paragraphs: ["Any one of these is a reason to slow down, and several together are a reason to walk away:"],
      bullets: [
        "No health clearances on the parents, or “vet checked” offered in their place.",
        "Clearances that cannot be found on ofa.org, or reluctance to share the parents’ registered names.",
        "No chance to see where the puppies are raised or to meet their mother.",
        "Puppies always available, many breeds on offer, or pressure to pay a deposit straight away.",
        "A seller who asks you nothing about your home, your family, or your plans for the dog.",
        "No interest in hearing from you after the sale, and no willingness to help if things go wrong.",
        "Puppies offered at auctions or raffles, or online sellers who want payment before you have spoken or met. GRCA asks buyers to read its guidance on puppies at auctions and raffles before buying.",
      ],
    },
    {
      heading: "Trust the feeling",
      paragraphs: [
        "If something feels rushed, evasive, or too good to be true, step back. There will be other litters and other dogs. Waiting for the right one is part of doing right by the Golden you eventually bring home.",
      ],
    },
  ],
  sources: [sources.grcaFindAGolden, sources.grcaParents],
  library: ["reading-a-health-clearance"],
};
