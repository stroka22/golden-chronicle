import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const groomingCosts: LibraryArticle = {
  slug: "grooming-costs",
  title: "What grooming costs",
  description:
    "What a Golden groom includes, why a shave is not a bargain, and why this page will not print a price.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["professional-grooming", "shaving-a-golden", "grooming-and-shedding", "cost-of-owning-a-golden-retriever"],
  sources: [s.akcGrooming],
  faqs: [
    {
      question: "How much is a Golden groom?",
      answer:
        "This page will not print a number. A bath on a dog you brushed yesterday is a different job from a coat that has matted for six months. Ask what this visit includes and what a mat adds. Use your own quote.",
    },
    {
      question: "Is a shave cheaper in the long run?",
      answer:
        "Cheaper is not the question. The shaving article is why a Golden’s coat is not routinely shaved. A salon that offers a shaved Golden as the standard summer cut is offering the wrong haircut. Pay for a brush-out, or brush at home.",
    },
    {
      question: "What should the appointment include?",
      answer:
        "Ask, in words: bath, dry, brush, nails, and whether ears and a sanitary trim are included. The AKC grooming guidance is a weekly brush and nails that do not click. A salon visit does not replace the weeks between.",
    },
  ],
  sections: [
    {
      heading: "Name the work",
      paragraphs: [
        "A Golden groom is mostly brushing and drying a double coat, not a haircut. The professional-grooming article is what to ask for. Get the price for that description, not for “a Golden, whatever you usually do.”",
        "Mats change the price because they change the time. The mats article is why you do not wait until the feathering is felted and then act surprised.",
      ],
      links: [
        { href: "/library/professional-grooming", label: "Professional grooming" },
        { href: "/library/mats-and-feathering", label: "Mats" },
      ],
    },
    {
      heading: "The coat you are paying to keep",
      paragraphs: [
        "The AKC grooming guidance for this breed is regular brushing, more often in a blow, and nails kept short enough that they do not click. That is the home half of the budget. A salon is the bath and the difficult mats, on a schedule you can keep.",
        "Do not pay for a shave to skip the brush. The shaving article is the medical exception, not a discount.",
      ],
      links: [{ href: "/library/shaving-a-golden", label: "Why not to shave" }],
    },
    {
      heading: "Put it next to the other bills",
      paragraphs: [
        "The cost-of-owning article refuses a single dollar figure because fees move and a high fee is not proof of quality. Grooming is one of those lines. A cheap groom that cuts the coat off is more expensive than it looks if the dog sunburns or the skin breaks.",
        "If the dog is painful, lame, or has a skin infection, the groom is the wrong first appointment. Call the clinic.",
      ],
      links: [{ href: "/library/cost-of-owning-a-golden-retriever", label: "Cost of owning" }],
    },
  ],
};
