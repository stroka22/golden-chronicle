import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const faqBathing: LibraryArticle = {
  slug: "faq-bathing",
  title: "How often do Goldens need a bath?",
  description:
    "The AKC’s companion rhythm is about monthly, sooner when the dog is dirty or has been swimming, and always after a brush.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["how-often-to-bathe", "how-often-to-brush", "do-goldens-shed", "ear-infections"],
  sources: [s.akcGrooming, s.akcDoubleCoat],
  faqs: [
    {
      question: "How often?",
      answer:
        "The AKC grooming article says companion Goldens benefit from about a monthly bath. A dog who swims, rolls in something foul, or smells gets a bath or at least a freshwater rinse sooner. Monthly is the baseline, not a penalty for bathing early when the dog is dirty.",
    },
    {
      question: "Is more often bad?",
      answer:
        "The AKC’s double-coat guidance says bathing too often can strip natural oils and dry the skin. If allergies or a skin infection mean more baths, that schedule and the shampoo belong to your veterinarian. Do not invent a medicated routine from the pet-store shelf.",
    },
    {
      question: "Do I brush first?",
      answer:
        "Yes. The AKC says always brush before the bath. Loose hair mats when it is wet. Wet the coat to the skin, use a shampoo made for dogs, and rinse until the water runs clear and then rinse again. A Golden’s coat holds soap. Soap left behind itches.",
    },
    {
      question: "Will baths stop the shedding?",
      answer:
        "No. Baths loosen hair you then have to brush out. They do not cancel a double coat. The shed article is that fact. Shaving is not the alternative. The shaving article is why.",
    },
  ],
  sections: [
    {
      heading: "Monthly, unless the dog wrote a different week",
      paragraphs: [
        "The longer bathing article is the rinse, the swim dog, and the skin. This page is the search. Companion Goldens, in the AKC grooming guidance, do well with a bath about once a month, and more often if they swim, roll in something memorable, or visit people who need a clean dog. Therapy dogs are bathed before visits. Show dogs are groomed before shows. A pet is neither of those by default.",
        "A freshwater rinse after a lake, a pool, or the ocean is not a full bath, and it is not optional. Chlorine, salt, and pond debris do not belong in the coat until next month.",
      ],
      links: [
        { href: "/library/best-shampoo-for-golden-retrievers", label: "Best shampoo for Golden Retrievers" },
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
      ],
    },
    {
      heading: "Brush, then soap, then rinse longer than you think",
      paragraphs: [
        "Brush first. Wet loose hair mats tighter, which is the mat article’s warning. Work to the skin. Use a dog shampoo. Rinse until the water is clear, then rinse once more. The double coat holds soap. An itchy dog after a bath is often a dog who was not rinsed.",
        "Dry the ears you can see. Do not push anything down the canal. The ear article is the swimmer who smells a few days later. A bath is not an ear treatment.",
      ],
      links: [
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
        { href: "/library/mats-and-feathering", label: "Mats behind the ears and in the feathering" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/gear/best-high-velocity-dog-dryers", label: "Owner Consensus: high-velocity dog dryers for Golden Retrievers" },
      ],
    },
    {
      heading: "What a bath is not for",
      paragraphs: [
        "It is not a cure for shedding, allergies, or a dog who rolls in the yard because he is bored. The shed article and the allergy article are those problems. It is not a reason to shave the coat “so the bath is easier.” The shaving article is the medical exception, which is a veterinarian’s decision.",
        "If the skin is red, smelly, or losing hair in patches, skip the extra bottle and call. Grooming finds the problem. It does not diagnose it.",
      ],
      links: [
        { href: "/library/do-goldens-shed", label: "Do Golden Retrievers shed?" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
      ],
    },
  ],
};
