import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const crateSize: LibraryArticle = {
  slug: "crate-size",
  title: "Crate size for a full-grown Golden",
  description:
    "The AKC and the CDC want a crate the dog can stand, turn, and lie down in. A puppy crate is not that crate.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["how-big-do-goldens-get", "alone-time", "traveling-with-a-golden-retriever", "car-harnesses"],
  sources: [s.akcTravel, s.cdcTravel, s.akcStandard, s.akcCrate],
  faqs: [
    {
      question: "How big should the crate be?",
      answer:
        "The AKC’s travel page says the crate should be large enough for the dog to stand, turn, and lie down, strong, ventilated on opposite sides, and secured so it cannot slide. The CDC’s pet-travel guidance uses the same physical test: stand, sit, lie down, and turn, in a ventilated crate. This page will not print inches. Measure your dog. A number from a chart can be wrong for a Golden at either end of the standard.",
    },
    {
      question: "Can I buy the adult size for a puppy?",
      answer:
        "You can, if you divide it. A crate that is huge for an eight-week-old gives a puppy a toilet corner. Block part of it so the bed is just large enough to stand, turn, and lie down, and open it as the puppy grows. Do not stuff an adult Golden into the crate that fit at four months.",
    },
    {
      question: "What size dog are we measuring?",
      answer:
        "The AKC standard lists males at 65 to 75 pounds and 23 to 24 inches, females at 55 to 65 pounds and 21½ to 22½ inches. Many pets fall outside that. Measure the dog you have, or the size the parents and your veterinarian make likely, before you pay for a crate you cannot return.",
    },
    {
      question: "Is the crate for all day?",
      answer:
        "No. The AKC’s crate-training guidance says never to use the crate as punishment and not to leave a dog inside too long. Size does not fix a workday. The alone-time article is how long an absence is fair. A correct crate is still a bedroom, not a storage unit.",
    },
  ],
  sections: [
    {
      heading: "The test is the dog, not the product photo",
      paragraphs: [
        "The travel article already lists what the AKC wants in a crate: large enough to stand, turn, and lie down; secured to the vehicle; strong; no sharp points inside; a leak-proof floor with bedding; ventilation on opposite sides so a wall cannot block the air. The CDC says the same thing more briefly for a dog who rides in a crate. If the adult cannot do those four postures without curling unnaturally, the crate is too small, whatever the label says.",
        "This site will not publish a length in inches. Airline and brand charts change, and a wrong number is worse than a tape measure. Measure from the floor to the top of the head, and from the nose to the base of the tail, then add room to stand and to turn. Do it again when the puppy’s legs change.",
      ],
      links: [
        { href: "/library/best-dog-crate-cover-for-golden-retrievers", label: "Best dog crate cover for a Golden Retriever" },
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
        { href: "/library/how-big-do-goldens-get", label: "How big do Golden Retrievers get?" },
      ],
    },
    {
      heading: "Buy for the adult, live with the puppy",
      paragraphs: [
        "A Golden in the standard is a large dog. The puppy who fits a small crate in the car will not fit it at a year. The car-safety article is the same warning for harnesses. A divider in a larger crate is the usual bridge. The bed stays just big enough that the puppy is not eliminating at one end and sleeping at the other.",
        "Wire, plastic, and furniture crates can all pass the stand-turn-lie test. The one that fails is the one the dog cannot exit without scraping, or the one that collapses when he leans. Fit it at home before a trip. The first hour on a highway is a bad time to discover the dog cannot turn around.",
      ],
      links: [
        { href: "/library/car-harnesses", label: "Car safety and restraints" },
        { href: "/library/when-full-grown", label: "When is a Golden full grown?" },
        { href: "/gear/best-crates", label: "Best crates and gates for Golden Retrievers" },
      ],
    },
    {
      heading: "Size is not the training",
      paragraphs: [
        "The AKC says the crate should predict rest and something good, not only your absence, and that you never use it as punishment. A correct size with a panicked dog is still the wrong plan. The alone-time article is the short practice. The night-waking article is the puppy who cries because he needs the yard, not because the crate is an inch off.",
        "If the adult digs, pants, or injures himself trying to get out, stop and change the setup. A bigger box does not treat panic. The separation article is that dog.",
      ],
      links: [
        { href: "/library/alone-time", label: "Teaching a Golden puppy to be alone" },
        { href: "/library/night-waking", label: "Night waking in puppies" },
        { href: "/library/separation-anxiety", label: "Separation anxiety" },
        {
          href: "/library/best-travel-crate-for-golden-retriever",
          label: "Best travel crate for a Golden Retriever",
        },
      ],
    },
  ],
};
