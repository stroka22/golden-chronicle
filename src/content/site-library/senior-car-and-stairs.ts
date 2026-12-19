import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const seniorCarAndStairs: LibraryArticle = {
  slug: "senior-car-and-stairs",
  title: "Helping a senior into the car",
  description:
    "How to get a stiff Golden into the car and down the stairs without a lift you invent, and when the hesitation is pain.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["car-harnesses", "arthritis", "pain-signs", "senior-golden-care"],
  sources: [s.avmaTravel, s.aahaPainOwners],
  faqs: [
    {
      question: "He will not jump in anymore. Is that stubbornness?",
      answer:
        "AAHA’s owner guidance says what families call old age is often pain. Hesitation at the car or the stairs is a reason to tell the veterinarian, not a reason to tug harder. Film it. The pain-signs article is the rest of the list.",
    },
    {
      question: "Can I lift him?",
      answer:
        "A Golden is a large dog. Lifting without a plan injures backs, yours and his. If you must help, support chest and hind end together, and do not pull the collar or the front legs. A ramp or a step the clinic agrees with is kinder than a weekly heave. This page will not name a product.",
    },
    {
      question: "Does he still need a harness in the car?",
      answer:
        "Yes. The AVMA says to restrain dogs, keep them out of the front seat if there are airbags, and never put them on the driver’s lap. Age does not repeal that. The car-safety article is the crate or the seat-belt harness. A loose senior is still a projectile.",
    },
    {
      question: "The stairs are the only way to the yard. What then?",
      answer:
        "Shorten the trips, use a leash so he does not rush, and put a rug where he lands if the floor is slick. If he is falling, that is an exam and a house problem the same week. Do not wait for a fall to become the way you discover the hips hurt.",
    },
  ],
  sections: [
    {
      heading: "The car is a joint exam you did not schedule",
      paragraphs: [
        "A Golden who used to launch into the back seat and now pauses, cries, or needs a running start is giving you information. AAHA tells owners that behavior change is the clue to pain, and that people wait months. Tell the clinic. Ask whether arthritis, a cruciate history, or a back is the limit on jumping. The arthritis article is the stiff dog. Do not add a human pain tablet so the jump looks normal again.",
        "Until the plan exists, stop asking for the jump. A parked car, a low step, and a person who lifts the hind end only as high as the veterinarian showed you is enough to get to the appointment. The harness goes on before the door closes.",
      ],
      links: [
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/arthritis", label: "Arthritis in dogs" },
        { href: "/library/car-harnesses", label: "Car safety and restraints" },
        { href: "/gear/best-car-seat-covers-and-harnesses-for-golden-retrievers", label: "Owner Consensus: car seat covers and harnesses for Golden Retrievers" },
      ],
    },
    {
      heading: "Stairs, slick floors, and the leash",
      paragraphs: [
        "The senior-care article already names rugs and shorter walks. Stairs are the concentrated version. Go with him on a leash so a rush does not end in a slide. Do not call him down a flight for dinner if he is already hesitating. Bring the meal, or carry it, rather than training a fall.",
        "A ramp is a tool if he will use it and if it does not slip. Introduce it on flat ground with food, the way you would a crate. A ramp that appears on departure morning is a new fear. If he will not use it, you still need a way in. Ask the clinic or a rehabilitation person to show you a lift that does not torque the spine.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
        { href: "/library/golden-retriever-slipping-on-floors", label: "Golden Retriever slipping on hardwood floors" },
        { href: "/library/golden-retriever-afraid-of-stairs", label: "Golden Retriever afraid of stairs" },
        { href: "/library/best-dog-stairs-for-golden-retrievers", label: "Best dog stairs for Golden Retrievers" },
        { href: "/library/golden-retriever-refuses-to-get-in-the-car", label: "Golden Retriever refuses to get in the car" },
        { href: "/gear/best-orthopedic-dog-beds-for-golden-retrievers", label: "Owner Consensus: best orthopedic dog beds for Golden Retrievers" },
      ],
    },
    {
      heading: "When the outing should shrink",
      paragraphs: [
        "The exercise-by-age article is shorter walks, not the old trail by default. A dog who is sore the next day did too much, even if he seemed willing in the parking lot. Willingness is a Golden trait. It is not a clearance.",
        "If he cannot rise, falls more than once, or cries when you touch the hips, that is a same-day call. The collapse article is the dog who cannot get up at all. A stiff morning is the wellness visit you move up, not an emergency you ignore.",
      ],
      links: [
        { href: "/library/exercise-by-age", label: "Daily exercise by age" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
      ],
    },
  ],
};
