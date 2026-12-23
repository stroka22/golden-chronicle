import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const matsAndFeathering: LibraryArticle = {
  slug: "mats-and-feathering",
  title: "Mats behind the ears and in the feathering",
  description:
    "Where a Golden’s coat mats first, and why the grooming article says to mist and stop instead of cutting a mat out.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "how-often-to-brush", "how-often-to-bathe", "shaving-a-golden"],
  sources: [s.akcGrooming],
  faqs: [
    {
      question: "Where do I look first?",
      answer:
        "Behind the ears, in the feathering on the chest and the backs of the thighs, under the collar, and in the tail. Those are the places the grooming article, following the AKC’s Golden coat guidance, says mat first. A weekly pass that skips them is how a coat looks brushed and is not.",
    },
    {
      question: "Can I cut the mat out?",
      answer:
        "Not with scissors against the skin. The grooming article is blunt: cutting a mat out is how dogs get accidental wounds. If the mat is tight to the skin, stop and let a groomer or your veterinarian show you how to release it. A shaved patch for a medical reason is their decision, not a home haircut.",
    },
    {
      question: "Should I bathe a matted dog?",
      answer:
        "Brush first. Wet loose hair mats tighter. A bath on a coat that is already felted makes the next hour worse. The bathing article is the rinse. It is not a shortcut around a mat.",
    },
    {
      question: "Is a mat just cosmetic?",
      answer:
        "A tight mat pulls skin and hides irritation, foxtails, and sores. Part it or stop and ask someone to. Do not decide the skin is fine because the top of the coat looks gold.",
    },
  ],
  sections: [
    {
      heading: "The long hair is where the work is",
      paragraphs: [
        "A Golden’s coat is not one length. The AKC grooming guidance, already used in the coat article, is a weekly brush that reaches the skin, and extra time where the hair is longer and the dog rubs. Behind the ears. The chest. The backs of the thighs. The collar line. The tail. If you only have five minutes, those are the five minutes.",
        "Feathering is the longer hair people like to leave. Leaving it is fine. Ignoring it is how it felts. Work a section at a time so you can see skin. A pin brush that skates over the top has not done the job.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
      ],
    },
    {
      heading: "Mist, and do not yank",
      paragraphs: [
        "A light mist of water, or a conditioner your groomer recommends, is the step the grooming article gives for a tangle. Dry yanking breaks hair and teaches the dog that the brush predicts pain. Hold the hair between the mat and the skin so you are not pulling the skin itself. If the dog leaves, the session is over. One ear and a treat is a finished day.",
        "A mat tight against the skin is past a home battle. Stop. A groomer or a veterinarian can release it without a puncture. Scissors pointed at a mat on a moving Golden are how a nick becomes a wound. The shaving article is the separate rule: a full clip is not the tidy answer to one mat, unless a clinician says the coat has to come off for treatment.",
      ],
      links: [
        { href: "/library/golden-retriever-conditioner", label: "Golden Retriever conditioner" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
        { href: "/library/puppy-coat", label: "Puppy coat and the adult coat" },
        { href: "/gear/best-brushes", label: "Best brushes and grooming tools for Golden Retrievers" },
      ],
    },
    {
      heading: "Water makes a loose coat worse",
      paragraphs: [
        "Brush before the bath. The coat article says wet loose hair mats tighter, and a Golden who swims brings that problem home. Rinse chlorine, salt, and pond water, then brush once the dog is dry enough that you are not felting the undercoat. The bathing article is how often. Swimming does not replace the brush.",
        "A collar that stays damp under the feathering is a mat and a skin problem. Take it off at rest if the dog is identified another way, and brush the line it sat on. The microchip article is why a collar is still part of leaving the house. It is not a reason to leave a wet strap on for a week.",
      ],
      links: [
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/microchips", label: "Microchips" },
        { href: "/gear/best-high-velocity-dog-dryers", label: "Owner Consensus: high-velocity dog dryers for Golden Retrievers" },
        {
          href: "/library/best-dematting-tool-for-golden-retrievers",
          label: "Best dematting tool for Golden Retrievers",
        },
      ],
    },
  ],
};
