import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const sheddingSeason: LibraryArticle = {
  slug: "shedding-season",
  heroImage: {
    src: "/images/articles/golden-retriever-spring-shedding-undercoat-brush.webp",
    alt: "A fluffy Golden Retriever sitting on a sunlit wooden porch beside a pile of loose golden undercoat and a grooming rake",
    caption: "Loose undercoat brushed out during shedding season.",
  },
  title: "Shedding season and blowing coat",
  description:
    "What the AKC means by a Golden’s moderate year-round shed and the heavier coat blow once or twice a year, and what is not a normal shed.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "how-often-to-brush", "how-often-to-bathe", "shaving-a-golden"],
  sources: [s.akcGrooming, s.akcShave, s.akcStandard],
  faqs: [
    {
      question: "Do Goldens only shed in spring and fall?",
      answer:
        "No. The AKC grooming guidance, quoting GRCA education, describes moderate shedding all year and a heavier shed once or twice a year. Indoor light, heat, and hormones can move the timing. A neat two-season calendar is a hope, not a promise.",
    },
    {
      question: "What is blowing coat?",
      answer:
        "It is the heavy shed, when the undercoat loosens in clumps. You will see more hair in the brush, on the floors, and in the corners. The AKC says to brush daily with a pin brush during that stretch. The outer guard hairs are not supposed to dump the way the undercoat does.",
    },
    {
      question: "Will shaving stop the shed?",
      answer:
        "No. The AKC’s double-coat guidance says shaving does not stop shedding and can damage the coat that insulates and shades the skin. Brush the dead undercoat out. The shaving article is the longer version.",
    },
    {
      question: "When is hair loss not a shed?",
      answer:
        "Bald patches, a coat that breaks, skin that is red or smells yeasty, or scratching that wrecks sleep. Those are veterinary, not a better vacuum. Itching and ear disease are covered in the allergy and ear articles.",
    },
  ],
  sections: [
    {
      heading: "The coat is supposed to let go",
      paragraphs: [
        "The breed standard asks for a dense, water-repellent coat with a good undercoat. That undercoat renews. The AKC’s Golden grooming article, drawing on GRCA education, says the coat sheds moderately through the year and heavily once or twice a year. During the heavy shed, sometimes called blowing coat, loose undercoat comes out in clumps. Between those stretches the shed is quieter and it does not stop.",
        "A dog who lives in air conditioning and central heat may not blow coat on a spring-and-fall schedule. The existing grooming article already says light, diet, and hormones can shift the timing. Plan for hair as a household fact, and for a few weeks a year when the brush has a full-time job.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
      ],
    },
    {
      heading: "What to do while it is happening",
      paragraphs: [
        "Daily pin-brushing is the AKC instruction for a heavy shed. Back-brush to lift the dead undercoat, then brush with the coat. Comb the feathering. A bath after the loose hair is brushed out, not before, keeps wet tangles from locking in. The bathing article is how often and how to rinse. A blow-dryer made for dogs, used the way the AKC describes, cooler than a human dryer and aimed against the lay of the coat, helps the loose hair release. A human dryer on hot can burn the coat.",
        "Vacuuming is housekeeping, not coat care. The hair still has to leave the dog. If you only have ten minutes, do the ears, the collar line, the pants, and the tail. Those are the mats. The rest of the dog can take the next session. Do not shave the dog to get ahead of the tumbleweeds.",
      ],
      links: [
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
        { href: "/gear/best-brushes", label: "Best brushes and grooming tools for Golden Retrievers" },
        { href: "/gear/best-vacuums-for-golden-retriever-hair", label: "Owner Consensus: best vacuums for Golden Retriever hair" },
      ],
    },
    {
      heading: "The shed that is actually a skin problem",
      paragraphs: [
        "A normal blow looks like too much hair and a dog who is otherwise himself. It does not look like skin. Redness, odor, bald skin, or a dog who cannot stop scratching needs the clinic. Allergies, infection, and hormone disease can thin a coat or make a dog pull it out. The allergy article is the itch. The ear article is the smell in the flaps. Grooming is when you notice. It is not the treatment.",
        "After the blow, the coat should feel like a jacket again: outer hair lying close, undercoat present but not packed. If it grows back patchy, ask whether someone clipped it, and read the shaving article before you assume the breed changed. Guard hairs and undercoat do not return on the same schedule once they have been cut short.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
      ],
    },
  ],
};
