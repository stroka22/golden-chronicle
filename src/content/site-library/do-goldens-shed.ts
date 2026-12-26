import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const doGoldensShed: LibraryArticle = {
  slug: "do-goldens-shed",
  title: "Do Golden Retrievers shed?",
  description:
    "Yes. The AKC describes a double coat that sheds through the year and blows the undercoat once or twice a year. Shaving it is not the fix.",
  metaTitle: "Do Golden Retrievers Shed? How Much? · Golden Chronicle",
  metaDescription:
    "Yes. Golden Retrievers shed through the year and blow the undercoat once or twice a year. What that looks like at home, and why shaving is not the fix.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["grooming-and-shedding", "shedding-season", "shaving-a-golden", "how-often-to-brush"],
  sources: [s.akcGrooming, s.akcStandard],
  faqs: [
    {
      question: "Do they shed all year?",
      answer:
        "Yes. The AKC’s Golden grooming guidance, drawing on Golden Retriever Club of America education, describes moderate shedding through the year and a heavier shed once or twice a year. Indoor heat and air conditioning can move that calendar. A quiet week is not a coat that has stopped.",
    },
    {
      question: "Will shaving stop the hair?",
      answer:
        "No. The grooming article is blunt about this. The outer coat is the jacket. Shaving it to reduce shedding removes the layer that shades the skin, and a shaved double coat often grows back patchy. A veterinarian can clip for a medical reason. Convenience is not that reason.",
    },
    {
      question: "Is a heavy shed a skin disease?",
      answer:
        "A coat blow is loose undercoat in clumps. Bald patches, a yeasty smell, redness, or scratching that interrupts sleep are not a normal shed. Those belong at the clinic. Brushing is how you notice the difference.",
    },
    {
      question: "How often do I brush?",
      answer:
        "The same AKC guidance suggests a thorough brushing about once a week, and daily brushing during a heavy shed. Behind the ears, the feathering, the collar line, and the tail mat first. The mat article is that list.",
    },
  ],
  sections: [
    {
      heading: "The coat is built to shed",
      paragraphs: [
        "A Golden Retriever’s coat is a dense, water-repellent double coat: a firmer outer layer over a softer undercoat. The AKC standard wants that coat, with moderate feathering, not a clipped silhouette. Hair on the floor is the coat doing what it was bred to do. It is not a grooming failure and it is not optional.",
        "The grooming article is the longer version. This page is the short answer people search for before they bring a puppy home. If a house that cannot hold dog hair is a hard limit, a Golden is the wrong breed. No brush cancels the coat.",
        "Keep a brush where you will actually use it, and expect more hair when the undercoat blows. A sudden bald patch, redness, or itching is not ordinary shedding and belongs with a veterinarian.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/shedding-season", label: "Shedding season and blowing coat" },
      ],
    },
    {
      heading: "What “a lot” means, without a fake count",
      paragraphs: [
        "This site will not publish a cups-per-week figure. Nobody in the sources measured your dog. What the AKC describes is enough to plan a life: hair between the heavy sheds, and a coat blow when the undercoat lets go. You will see it on the brush, the baseboards, and dark clothes.",
        "A Golden who lives in a climate-controlled house may not follow a neat spring-and-fall calendar. Light, diet, and hormones shift the timing. The shedding-season article is that pattern. Daily brushing during the blow keeps the loose coat in the brush instead of the air.",
      ],
      links: [
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
        { href: "/library/mats-and-feathering", label: "Mats behind the ears and in the feathering" },
        { href: "/gear/best-brushes", label: "Best brushes and grooming tools for Golden Retrievers" },
      ],
    },
    {
      heading: "The shortcuts that are not shortcuts",
      paragraphs: [
        "Shaving, a “hypoallergenic” food, and a promise that this litter sheds less are the usual sales lines. The hypoallergenic article is why hair on the floor is not even the whole allergy question. The shaving article is why a summer clip is not coat care. A puppy’s coat is not the adult coat. The puppy-coat article is that change, which often looks like a second, messier shed.",
        "Budget time, not a miracle product. A weekly brush, a heavier schedule when the undercoat blows, and a veterinarian if the skin looks wrong. That is the whole plan the sources support.",
      ],
      links: [
        { href: "/library/are-goldens-hypoallergenic", label: "Are Golden Retrievers hypoallergenic?" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
        { href: "/library/puppy-coat", label: "Puppy coat and the adult coat" },
        { href: "/gear/best-vacuums-for-golden-retriever-hair", label: "Owner Consensus: best vacuums for Golden Retriever hair" },
        { href: "/library/golden-retriever-hair-on-clothes", label: "How to get Golden Retriever hair out of clothes" },
      ],
    },
  ],
};
