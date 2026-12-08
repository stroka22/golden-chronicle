import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const libertyTheWhiteHouseGolden: LibraryArticle = {
  slug: "liberty-the-white-house-golden",
  title: "Liberty, President Ford’s Golden",
  description:
    "What the Ford Presidential Library records about the White House Golden, and what one famous dog does not prove about the breed.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["guide-dogs", "service-dogs-and-esas", "are-goldens-aggressive", "choosing-a-breeder-or-rescue"],
  sources: [s.fordLibraryPets],
  faqs: [
    {
      question: "When did the Fords get Liberty?",
      answer:
        "The Gerald R. Ford Presidential Library says President Ford acquired the Golden in October 1974. She was an eight-month-old puppy who had been called Streaker and was renamed Liberty.",
    },
    {
      question: "Did she have puppies in the White House?",
      answer:
        "The library’s account includes a litter of nine on September 14, 1975. The Fords kept a female, Misty. One pup went to the Leader Dog School for the Blind. The guide-dog article is why that placement is not a breed program.",
    },
    {
      question: "Does a White House dog make Goldens official service dogs?",
      answer:
        "No. A famous pet is a pet. Guide work is task training of an individual dog. Most family Goldens are not guide dogs, including the ones who look like Liberty in a photograph.",
    },
  ],
  sections: [
    {
      heading: "One documented dog",
      paragraphs: [
        "The Ford Library’s pet page, drawing on the Fords’ memoirs, is the record this site uses. Liberty came to the White House in October 1974, an eight-month-old puppy renamed from Streaker. She is the Golden people mean when they say a president had one.",
        "The notable-Goldens history page tells the public story, including photographs. This article stays with the sentences the library page supports.",
      ],
      links: [{ href: "/history/notable-goldens-and-milestones", label: "Notable Goldens" }],
    },
    {
      heading: "The 1975 litter",
      paragraphs: [
        "On September 14, 1975, Liberty whelped nine puppies. The Fords kept Misty. One puppy went to the Leader Dog School for the Blind to be trained as a guide dog. That is a placement of one pup. It is not an admissions rule, a success rate, or proof that a Golden puppy in a pet home should be trained as a guide.",
        "The guide-dog article is the legal line: a service dog is individually trained to do work. A vest is not that training.",
      ],
      links: [{ href: "/library/guide-dogs", label: "Guide dogs" }],
    },
    {
      heading: "Fame is not a temperament test",
      paragraphs: [
        "People use Liberty to argue that Goldens are calm, political, or born for work. The library does not publish those conclusions. The standard asks for a kindly, confident hunting dog. An individual dog can be fearful, and a famous photograph cannot clear a litter’s hips.",
        "If you want a Golden, use the breeder and rescue articles. Do not shop for “the White House type.”",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or rescue" },
        { href: "/library/are-goldens-aggressive", label: "Are Goldens aggressive?" },
      ],
    },
  ],
};
