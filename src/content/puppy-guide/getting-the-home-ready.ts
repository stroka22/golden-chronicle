import { sources } from "@/content/sources";
import type { GuideChapter } from "@/content/types";

export const gettingTheHomeReady: GuideChapter = {
  slug: "getting-the-home-ready",
  chapter: 5,
  title: "Getting the home ready",
  summary:
    "What to put away, what to buy, and how to set up a calm corner before your Golden comes home, with a checklist you can print.",
  reviewed: "2026-12-06",
  readingMinutes: 2,
  healthNote: false,
  sections: [
    {
      heading: "See the house at puppy height",
      paragraphs: [
        "A Golden puppy will investigate everything within reach, mostly with their mouth. Before they arrive, get down to their level and look around. Anything chewable, swallowable, or breakable that you would rather keep should go up, away, or behind a door.",
      ],
      bullets: [
        "Electrical cords, chargers, and blind cords.",
        "Shoes, socks, children’s toys, and anything small enough to swallow.",
        "Cleaning products, medicines, and garden chemicals, stored securely.",
        "Houseplants: ask your vet which ones are unsafe for dogs.",
        "Kitchen and bathroom bins with secure lids, and food kept off low counters.",
      ],
    },
    {
      heading: "Set up a calm home base",
      paragraphs: [
        "Choose a quiet corner where your puppy can rest away from the busiest household traffic, but near enough to feel part of the family. A crate with soft, washable bedding, a water bowl, and a safe chew toy makes a good den. Baby gates or an exercise pen help you keep your puppy to safe, easy-to-clean rooms while house training is under way.",
        "Plan the first nights too. Many families put the crate beside their bed at first, so the puppy can hear and smell them, and so they can hear when the puppy needs to go out.",
      ],
    },
    {
      heading: "Gather the supplies",
      paragraphs: [
        "You do not need everything in the pet store. A short list covers the first weeks: a crate, bedding, bowls, the food your puppy already eats, a collar or harness with an ID tag, a leash, safe chew toys, small soft training treats, a slicker brush, nail clippers, a dog toothbrush, and an enzyme cleaner for accidents. The full list is in our printable checklist.",
      ],
    },
    {
      heading: "Line up your people",
      paragraphs: [
        "Choose a veterinarian and book the first visit before your puppy comes home, and find out where the nearest emergency clinic is and when it is open. The American Veterinary Medical Association (AVMA) encourages owners to learn which problems are emergencies before one happens. Ask the breeder or rescue exactly what your puppy eats, and buy the same food so the first days are easy on their stomach.",
        "Agree on house rules with everyone at home: which words you will use for cues, where the puppy sleeps, and who feeds and who takes them out. Consistency from the first day makes learning much easier for a puppy.",
      ],
    },
  ],
  sources: [sources.avmaPetOwners],
  links: [
    {
      href: "/puppies#checklist",
      label: "The printable checklist",
      description: "Everything to gather and arrange before your Golden comes home, and the first week’s essentials.",
    },
  ],
  library: ["crate-and-house-training", "teething-and-mouthing"],
};
