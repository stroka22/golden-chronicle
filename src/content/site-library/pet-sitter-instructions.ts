import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const petSitterInstructions: LibraryArticle = {
  slug: "pet-sitter-instructions",
  title: "What to leave with a pet sitter",
  description:
    "The note a sitter needs for a Golden: food measured, the vet’s number, the walk limit, and what not to invent.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["boarding-vs-sitter", "can-goldens-be-left-alone", "traveling-with-a-golden-retriever", "microchips"],
  sources: [s.akcLeavingPuppyAlone, s.akcCrate, s.avmaTravel],
  faqs: [
    {
      question: "What has to be on the first page?",
      answer:
        "Your phone, a second person, the veterinarian’s number, and an emergency clinic. The dog’s name, age, and any condition the sitter must not guess about. Where the leash is. Where the food is, already portioned if you can. What “a walk” means in minutes and in streets, not in “tire him out.”",
    },
    {
      question: "Should the sitter change the food?",
      answer:
        "No. New food, new chews, and scraps are how sitters create vomiting and pancreatitis. The holiday-food article is the people-food list. Leave the diet the dog is on. If a meal is missed, the note should say to call you, not to invent a substitute.",
    },
    {
      question: "Can the sitter take him to the dog park?",
      answer:
        "Only if you wrote yes, and you probably should not if the dog is reactive, intact in a group that forbids it, or a puppy. The daycare article is why unknown dogs are a different risk. A familiar block is the default.",
    },
    {
      question: "What if I use a boarding kennel instead?",
      answer:
        "The boarding article is that choice. A sitter in your house keeps the routine. A kennel keeps a building. Neither is free of risk. Leave the same medical note either way.",
    },
  ],
  sections: [
    {
      heading: "A note, not a vibe",
      paragraphs: [
        "A Golden will try to convince a sitter that the rules are new. Write them down. Meals: how much, when, and that treats come out of that food if you need to say so. Medicine: only what the veterinarian prescribed, with the dose your clinic wrote, not a human pain tablet. Walks: the route, the heat rule, and the fact that enthusiasm is not a request for a longer run.",
        "The alone-time article is how long this dog can actually be left. Do not tell a sitter the dog is “fine all day” if you have never filmed it. If the sitter is in the house, say whether the dog may be loose or should be crated when the person showers. The AKC’s crate guidance is that the crate is not a punishment and not a place to store a dog past what they can handle.",
      ],
      links: [
        { href: "/library/can-goldens-be-left-alone", label: "Can Goldens be left alone?" },
        { href: "/library/crate-size", label: "Crate size for a full-grown Golden" },
      ],
    },
    {
      heading: "The emergency half of the page",
      paragraphs: [
        "Veterinarian, after-hours clinic, and the address. Poison control is on the poisons article: ASPCA Animal Poison Control at 888-426-4435 and Pet Poison Helpline at 855-764-7661, and a fee may apply. Say not to induce vomiting unless a veterinarian says so. Bloat signs — retching that produces nothing, a swollen abdomen, collapse — are the bloat article’s “go now,” not a text to you first.",
        "The AVMA travel brochure’s habit applies even for a sitter week: the dog should be well enough to be left, rabies current if anyone might cross a line you did not plan, and the microchip registered to a phone that is answered. The microchip article is why the sitter’s number should not be the only number on the tag if you can put yours there too.",
      ],
      links: [
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
        { href: "/library/microchips", label: "Microchips" },
      ],
    },
    {
      heading: "What the sitter is allowed to decide",
      paragraphs: [
        "Skip the walk if the pavement fails the ten-second hand test. The pavement article is that rule. End play if the dog is glassy or limping. Call you if the dog will not eat, vomits, or seems painful. Do not add a supplement, a new bed ritual, or a dog park to be helpful.",
        "Walk the sitter through the note once, with the dog present, before you need them. A stranger plus a new rule plus your absence is three changes. The boarding article is the comparison if a sitter cannot do the midday visit the note requires.",
      ],
      links: [
        { href: "/library/hot-pavement", label: "Hot pavement and paw pads" },
        { href: "/library/boarding-vs-sitter", label: "Boarding versus a sitter" },
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
      ],
    },
  ],
};
