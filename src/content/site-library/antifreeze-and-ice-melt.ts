import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const antifreezeAndIceMelt: LibraryArticle = {
  slug: "antifreeze-and-ice-melt",
  title: "Antifreeze and ice melt",
  description:
    "Why the ASPCA treats ethylene glycol antifreeze as an emergency, and how that spill is different from the salt on a Golden’s paws.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["winter-paws", "common-poisons", "vomiting-and-diarrhea", "puppy-proofing"],
  sources: [s.aspcaDeicer, s.aspcaCold, s.avmaFirstAid],
  faqs: [
    {
      question: "Is antifreeze the same problem as ice melt?",
      answer:
        "No. The winter-paws article, following the ASPCA, separates them. Ice melt and rock salt irritate paws and can upset a stomach when a dog licks them off. Ethylene glycol antifreeze is a different, worse poisoning. A sweet-smelling spill in the garage is not a paw rinse.",
    },
    {
      question: "What do I do if the dog may have licked antifreeze?",
      answer:
        "Call your veterinarian, an emergency clinic, or a poison line immediately. The AVMA first-aid brochure lists the ASPCA Animal Poison Control Center at 888-426-4435 and the Pet Poison Helpline at 855-764-7661. A fee may apply. Do not wait to see if the dog seems fine. Do not induce vomiting unless they tell you to. This page will not give a dose or a home remedy.",
    },
    {
      question: "Are there safer antifreeze products?",
      answer:
        "The winter article says to consider a product that uses propylene glycol rather than ethylene glycol if your veterinarian or the label discussion points you there. “Safer” is not “leave the jug open.” Any chemical in a garage is a closed cabinet and a wiped floor.",
    },
    {
      question: "The dog is wobbly after a walk on salted sidewalks. Is that antifreeze?",
      answer:
        "You will not know from the kitchen. Vomiting, drooling, or acting drunk after licking feet or a puddle is a call, which the winter article already makes. Tell the clinic what you think was on the ground. Bring the jug if you have it.",
    },
  ],
  sections: [
    {
      heading: "Two winter chemicals",
      paragraphs: [
        "The winter-paws article is the feet: salt, ice balls, and de-icers, and the ASPCA’s advice not to shave a Golden for the cold. This page is the garage. Ethylene glycol antifreeze is the sweet spill the ASPCA calls lethal for dogs and cats. Dogs will lick it. A radiator leak on the floor is not a mess you wipe up after dinner if the dog lives in the house.",
        "Ice melt is the sidewalk product. It burns paws and mouths. It is still a reason to rinse feet. It is not the same emergency as a puddle of antifreeze, and it is not nothing. If you are unsure which one the dog licked, treat the call as the worse one.",
      ],
      links: [
        { href: "/library/winter-paws", label: "Winter paws, salt, and ice melt" },
        {
          href: "/library/best-boots-for-golden-retrievers",
          label: "Best boots for Golden Retrievers",
        },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
      ],
    },
    {
      heading: "The garage is not a mudroom",
      paragraphs: [
        "Store jugs closed and up, where a Golden’s nose does not count as “up.” Wipe drips from the driveway before the dog is let out. The puppy-proofing article already names the garage as a room of fertilizers and antifreeze. An adult dog is taller and still licks floors.",
        "Do not punish a dog for licking a spill you left. Move the dog, call, and bring the label. The vomiting article is what “he seemed fine and then he was not” looks like. Antifreeze is not a watch-until-morning toxin.",
      ],
      links: [
        { href: "/library/puppy-proofing", label: "Puppy-proofing a house for a Golden" },
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
      ],
    },
    {
      heading: "Paws, after the ordinary walk",
      paragraphs: [
        "Rinse feet when you come in from treated sidewalks, and dry between the pads so salt does not stay packed in the feathering. The winter article is the boot and the trim. A limp or a cracked pad is a veterinary look, not another layer of wax you bought online.",
        "If a neighbor’s car is dripping in a shared driveway, that is your problem until it is cleaned. A Golden will inventory it. The poison numbers belong in the phone before the season, next to the emergency hospital.",
      ],
      links: [
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
  ],
};
