import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyProofing: LibraryArticle = {
  slug: "puppy-proofing",
  title: "Puppy-proofing a house for a Golden",
  description:
    "What AAHA and the AVMA say to move, lock, or unplug before a retriever puppy does the inspection for you.",
  stage: "puppy",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["puppy-weeks-8-to-10", "holiday-foods", "puppy-diarrhea", "training-basics"],
  sources: [s.aahaPetProof, s.avmaHousehold, s.akcCrate],
  faqs: [
    {
      question: "Is a baby gate enough?",
      answer:
        "AAHA suggests gates for rooms you want off limits at first, and it also says to proof those rooms anyway because puppies get in. A gate is management. It is not a substitute for a closed medicine cabinet or a cord the puppy can still reach under the sofa.",
    },
    {
      question: "What if the puppy already swallowed something?",
      answer:
        "Call your veterinarian or an emergency clinic and say what it was, if you know. The AVMA brochure lists coins, batteries, toys, and medicine bottles among objects that can require surgery. Do not wait to “see if it passes” when the object is a battery, a needle, or a medication. The diarrhea article covers stomach upset. A blockage is a different phone call.",
    },
    {
      question: "Can I use essential oils to make the house smell nice for the puppy?",
      answer:
        "The AVMA says concentrated essential oils can harm pets and tells owners to ask a veterinarian before using a product that contains them. Diffusers at puppy nose height are not a welcome gift. Skip them unless your clinic has already said a specific product is appropriate.",
    },
    {
      question: "Should I punish a puppy who chews a shoe?",
      answer:
        "AAHA says no. Punishing a steal does not teach the puppy what the shoe was. Prevention and supervision do. Trade for a legal chew, and put the shoes where a retriever cannot file them as toys.",
    },
  ],
  sections: [
    {
      heading: "Look at the room from puppy height",
      paragraphs: [
        "A Golden puppy investigates with a mouth. AAHA’s pet-proofing guide starts there: get on the floor and notice what a dog would notice. Cords, socks, the trash, a plant, a pill bottle on a nightstand. The rooms the puppy will actually use get the full treatment. Rooms you hope they will not enter still get a basic pass, because they will get in once.",
        "AAHA suggests gates as a temporary boundary, then more access as the puppy learns the house. That matches the first-weeks plan: one or two rooms, not the whole hallway. The crate, which the AKC treats as a bedroom and not a punishment, is the place the puppy goes when you cannot watch. Proofing fails the hour you believe you have thought of everything and then take a call.",
      ],
      links: [
        { href: "/library/best-dog-gate-for-large-dogs", label: "Best dog gate for large dogs" },
        { href: "/library/puppy-weeks-8-to-10", label: "A Golden puppy’s first weeks at home" },
        { href: "/knowledge/crate-and-house-training", label: "Crate and house training, kindly" },
      ],
    },
    {
      heading: "What both guides say to lock up",
      paragraphs: [
        "AAHA’s list and the AVMA’s household-hazards brochure overlap on purpose. Medicines, including the puppy’s own, stay sealed and out of reach. Human pain tablets are not a dog treatment. Cleaning products stay in the original bottle, in a cabinet, and you follow the label if it says to keep pets away until a surface is dry. Bleach products can burn if swallowed and irritate airways if inhaled in a high concentration. Trash goes in a can the puppy cannot open, ideally inside a cabinet. Fatty scraps in that trash are a pancreatitis risk, which the AVMA names.",
        "The AVMA also names cords that can burn or electrocute, small objects that can obstruct the gut, nicotine in any form, mothballs, and liquid potpourri. Toilet lids stay down. Soaps, toothpaste, and sunscreen can upset a stomach. The holiday-foods article is the kitchen half: chocolate, xylitol, grapes, raisins, onions. A purse on the floor is a xylitol gum dispenser. AAHA adds shoes and socks, which a retriever will treat as legal retrieves until one of them is swallowed.",
      ],
      links: [
        { href: "/library/holiday-foods", label: "Holiday foods that are dangerous for dogs" },
        { href: "/gear/christmas-gifts", label: "Best Christmas gifts for Golden Retrievers" },
      ],
    },
    {
      heading: "Plants, floors, and the garage",
      paragraphs: [
        "AAHA tells owners to check plants against a toxic-plant list before the puppy arrives. The AVMA brochure names holiday plants, lilies among them, as more than a stomach upset in some cases. If you do not know the plant, move it. You can put it back when you know. Slippery floors matter for a clumsy large-breed puppy. AAHA suggests rugs for traction, especially for big puppies and older dogs. A Golden skidding into a table is a proofing problem and a joint problem.",
        "The garage is part of the house if the puppy can reach the door. Antifreeze, fuels, and ice melt do not belong in an open tray. The winter-paws article covers salt and ethylene glycol once the weather turns. Until then, the rule is the same: the puppy does not tour the garage unsupervised, and a spill gets cleaned before the nose does.",
      ],
      links: [
        { href: "/library/winter-paws", label: "Winter paws, salt, and ice melt" },
      ],
    },
    {
      heading: "Supervision is the part that does not expire",
      paragraphs: [
        "AAHA’s last tip is the one families drop: train and supervise, and expect the puppy to find the thing you missed. Do not punish the discovery. Move the object, trade if the puppy already has it and will give it up happily, and call a veterinarian if they will not give it up and it is dangerous. Prying a battery out of a mouth is an emergency grab. Prying a sock out every day teaches a fight. The resource-guarding article is when that fight gets stiff.",
        "Proofing gets updated, not finished. At four months the puppy can reach the counter they could not reach at eight weeks. At six months they can open a cupboard that used to be a wall. Walk the house again at each of those birthdays, from the new nose height. The months articles are when the body changes. The house has to change with it.",
      ],
      links: [
        { href: "/library/puppy-months-3-to-4", label: "A Golden puppy at 3 to 4 months" },
        { href: "/library/puppy-diarrhea", label: "Puppy diarrhea in the first week" },
        { href: "/library/resource-guarding", label: "Resource guarding in Golden Retrievers" },
        {
          href: "/library/golden-retriever-destructive-chewing",
          label: "Golden Retriever chewing everything",
        },
      ],
    },
  ],
};
