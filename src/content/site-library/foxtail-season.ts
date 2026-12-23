import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const foxtailSeason: LibraryArticle = {
  slug: "foxtail-season",
  title: "Foxtail season",
  description:
    "When dry grass is the hazard, where UC Davis says foxtails enter a dog, and why a Golden’s feathering is a net.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["foxtails", "paw-care", "ear-infections", "hiking"],
  sources: [s.ucdavisFoxtails],
  faqs: [
    {
      question: "When is foxtail season?",
      answer:
        "UC Davis describes summer as the dangerous season in its account, wherever those grasses dry out. It is not a single month for every state. Trails, roadsides, yards, and fields count. If the grass is dry and seeding, check the dog after the walk. A green lawn in January is not the same walk as a dry trail in July.",
    },
    {
      question: "Where do they go?",
      answer:
        "Most often the nose, mouth, ears, and eyes. They also pierce skin. A limp, a sudden headshake, sneezing that will not stop, or a dog who will not stop licking one spot after dry grass belongs on that list. UC Davis says the seed is barbed and cannot back out on its own, and that migration can reach lungs, brain, and other organs.",
    },
    {
      question: "Does a long coat protect a Golden?",
      answer:
        "No. The feathering collects seeds. Shaving is not the fix. The shaving article stands, and a foxtail in a clipped dog still migrates. Trim the hair between the pads so there is less to hold a seed, which is the paw article, and check the feet anyway.",
    },
    {
      question: "Can I pull one out and wait?",
      answer:
        "If you can see the whole seed and it is sitting on the surface, you can remove what you can see. If the dog is sneezing, shaking an ear, limping, or licking a hole you cannot see the bottom of, that is a same-day call. Do not dig. The foxtail article is why waiting is how a toe problem becomes a migration.",
    },
  ],
  sections: [
    {
      heading: "Dry grass, not a calendar app",
      paragraphs: [
        "UC Davis names foxtail grasses, barley, and millets, on trails, roadsides, yards, and fields, and it describes summer as the dangerous season in that account. The problem is not limited to Northern California. Anywhere those grasses dry and set seed, a Golden’s feathering works as a net. The season is the grass in front of you, not a national start date this page will invent.",
        "The foxtail article is the full warning: the seed is barbed, it cannot back out, and over time it can migrate. This page is the “when” people search. The when is dry seeding grass, and the check is after every walk in it.",
      ],
      links: [
        { href: "/library/foxtails", label: "Foxtails and grass awns" },
        { href: "/library/hiking", label: "Hiking with a Golden Retriever" },
      ],
    },
    {
      heading: "Where to look before you get in the car",
      paragraphs: [
        "Nose, mouth, ears, eyes, and between the pads. UC Davis ties signs to those doors: sneezing and gagging, headshaking, a limp and licking, blinking and swelling. Those signs also belong to other diseases, so tell the clinic you were in dry grass. A Golden who shakes an ear after a trail is not automatically an allergy week.",
        "Part the feathering behind the ears and in the armpits. Brush seeds out of the coat before they work inward. The paw article is the hair between the pads, trimmed level so there is less to grab a seed. Trim does not replace the look.",
      ],
      links: [
        { href: "/library/paw-care", label: "Paw care and pad cracks" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
      ],
    },
    {
      heading: "Do not shave the season away",
      paragraphs: [
        "A long coat collects foxtails and also shades the skin. The shaving article is why a summer clip is not protection. A clipped dog can still pick up a seed between the toes. Avoid the worst fields when you can, leash the dog through them when you cannot, and check anyway.",
        "Heat and foxtails share a calendar in many places. The summer-heat article is the other reason to shorten the midday hike. A foxtail check takes a minute. A migrated seed takes a surgery. Call the same day if the dog will not stop sneezing, shaking, or licking one spot.",
      ],
      links: [
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
        { href: "/library/summer-heat", label: "Summer heat beyond Florida" },
      ],
    },
  ],
};
