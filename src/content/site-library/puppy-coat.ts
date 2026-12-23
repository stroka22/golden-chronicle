import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyCoat: LibraryArticle = {
  slug: "puppy-coat",
  title: "Puppy coat and the adult coat",
  description:
    "Why a Golden puppy’s coat is not the adult jacket yet, and why shaving or over-bathing it does not hurry the grown coat along.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "shedding-season", "shaving-a-golden", "english-cream-golden-retrievers"],
  sources: [s.akcGrooming, s.akcStandard, s.grcaCoat],
  faqs: [
    {
      question: "Will the color stay the same?",
      answer:
        "Not always. Puppy coats often darken or lighten as the adult coat comes in. The AKC standard describes a rich golden of various shades and calls extremely pale or extremely dark body color undesirable. It does not let you predict the adult shade from an eight-week-old photo. The English Cream article is why a pale puppy is not a separate breed.",
    },
    {
      question: "When does the adult coat arrive?",
      answer:
        "This page will not invent a month. The grooming article describes moderate shedding all year and a heavier shed once or twice a year once the double coat is in place. A puppy who is “blowing” a soft coat is in that transition. Bald patches, redness, or a yeasty smell are not the transition. Those are a veterinary visit.",
    },
    {
      question: "Should I shave the puppy coat so the adult coat grows better?",
      answer:
        "No. The shaving article is why a double coat is not improved by clipping. A puppy clip for mats that are already against the skin is a medical or grooming rescue. A body shave for looks is not coat development.",
    },
    {
      question: "How often do I brush a puppy?",
      answer:
        "The brushing article, following AKC and GRCA grooming guidance, is about once a week in ordinary weeks, and daily in a heavy shed. Keep puppy sessions short. You are teaching the dog that hands and a brush are safe, not finishing a show coat.",
    },
  ],
  sections: [
    {
      heading: "A softer coat, and then the jacket",
      paragraphs: [
        "A Golden puppy is often fluffier and a different shade than the dog they will be. The adult coat, as the AKC describes it, is a dense, water-repellent double coat: firmer outer hair over a softer undercoat. That jacket is what the grooming article is about. The puppy months are when you teach the dog to be handled while the coat is still changing, not when you try to sculpt an adult outline.",
        "GRCA’s coat-color review, already used on the English Cream page, says coat color does not decide health, soundness, or purpose. A pale puppy and a dark puppy get the same brush, the same skin checks, and the same skepticism toward anyone selling a color as a temperament.",
      ],
      links: [
        { href: "/library/golden-retriever-nose-turning-pink", label: "Golden Retriever nose turning pink" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/english-cream-golden-retrievers", label: "English Cream Golden Retrievers" },
      ],
    },
    {
      heading: "What the change should not look like",
      paragraphs: [
        "Loose undercoat during a shed is ordinary. Bald skin, a dull coat that breaks, crusts, or a smell are not. Ichthyosis is the scaling disease with its own page. Allergies and pyoderma are the itch and the infection. A puppy coat is not an explanation you use to wait those out.",
        "Baths follow the bathing article: often enough to be clean, not so often that you are stripping oils for no medical reason. Brush before the bath so loose puppy hair does not mat when it gets wet. The ear check starts now. Hanging, coated ears are why the ear article exists, and puppies are not exempt.",
      ],
      links: [
        { href: "/library/shedding-season", label: "Shedding season and blowing coat" },
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/ichthyosis", label: "Ichthyosis in Golden Retrievers" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
      ],
    },
    {
      heading: "Handling is the real puppy-coat job",
      paragraphs: [
        "Touch feet, mouth, tail, and ears for a few seconds, pay, and stop. The brushing article is the weekly rhythm once the sessions are calm. Mats start behind the ears and in the feathering even on a young dog, especially under a collar. A mat against the skin is a groomer or a veterinarian, not scissors in a hurry.",
        "The adult coat will shed. The shaving article is the permanent answer to anyone who offers to clip it off so the house stays cleaner. Teach the brush. Buy a vacuum. Do not trade the jacket for a summer of sunburn.",
      ],
      links: [
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
      ],
    },
  ],
};
