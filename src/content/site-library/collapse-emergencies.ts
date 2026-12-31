import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const collapseEmergencies: LibraryArticle = {
  slug: "collapse-emergencies",
  title: "Bloat, heatstroke, and collapse",
  description:
    "How to tell three emergencies apart well enough to drive, and why “I am not sure” is already a reason to go.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["bloat-and-gdv", "summer-heat", "epilepsy-and-seizures", "pain-signs"],
  sources: [s.aahaEmergency, s.avmaFirstAid],
  faqs: [
    {
      question: "He collapsed and I do not know why. Where do we go?",
      answer:
        "To the nearest open veterinary hospital. AAHA says an unresponsive or mentally altered pet should go to an emergency center. You do not need the diagnosis to start driving. Call on the way.",
    },
    {
      question: "How is bloat different from heatstroke?",
      answer:
        "Bloat, in the article that covers it, is unproductive retching, restlessness, and a swollen or painful abdomen, sometimes with pale gums. Heatstroke is a dog who has been in heat or a hot car and is in trouble: the AVMA’s first aid is room-temperature wet towels on the neck, armpits, and groin, a fan if you have one, and a hospital. Do not put a heatstroke dog in a cold tub. A dog can look like both. Go.",
    },
    {
      question: "What if it is a seizure?",
      answer:
        "AAHA says to keep the dog from injuring themselves, keep your hands away from the mouth, and contact a veterinarian as soon as the seizure ends. A seizure that does not stop is the epilepsy article’s emergency. Do not force water or food into a dog who is not fully awake.",
    },
    {
      question: "Pale gums and a sudden weak dog. Is that a stomach bug?",
      answer:
        "AAHA lists pale, blue, grey, white, or purple gums as an emergency, and sudden abdominal swelling with weakness as one too. Internal bleeding, including the pattern in the hemangiosarcoma article, can look like a collapse with almost no warning. That is a hospital, not a bland dinner.",
    },
  ],
  sections: [
    {
      heading: "Three pictures, one instruction",
      paragraphs: [
        "Families ask which emergency they are looking at because the drive feels more possible once it has a name. AAHA’s list does not require the name. Difficulty breathing, unresponsiveness, a seizure, sudden abdominal swelling, pale or blue gums, and sudden weakness or paralysis are each a reason to go. If you cannot tell bloat from heatstroke from a seizure from a bleed, you are already in the group that should be in the car.",
        "This page will not give you a home algorithm. It points at the articles that already have the detail, and it repeats the steps those sources actually print.",
      ],
    },
    {
      heading: "Bloat",
      paragraphs: [
        "The bloat article describes non-productive retching, drooling, a bloated or painful abdomen, pacing, pale gums, and collapse. AAHA’s own line is sudden swelling of the abdomen, especially with weakness, pale gums, or retching. Do not walk the dog to “burp” them. Do not offer food, water, or a human antacid. Go to a hospital that can operate. Call so they know you are coming.",
      ],
      links: [
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
      ],
    },
    {
      heading: "Heatstroke",
      paragraphs: [
        "The summer-heat article follows the AVMA’s 2025 pet first aid brochure. Get to a veterinary hospital. Move the dog out of the sun. Use towels wetted with room-temperature water on the neck, armpits, and groin, and rewet them. A fan helps. Do not immerse the dog in cool or cold water. The brochure says that can make heatstroke worse. Do not give human drugs. A Golden’s coat is not a reason to delay the drive, and it is not a reason to shave the dog in the driveway.",
      ],
      links: [
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
      ],
    },
    {
      heading: "Seizure, bleeding, and the collapse you cannot name",
      paragraphs: [
        "AAHA’s seizure instructions are short. Keep the dog in a place where they cannot fall or strike furniture. Do not put your hands near the mouth. When the seizure ends, call. If another starts, or the first one will not end, that call is from the car. The epilepsy article is what happens after a dog who recovers and may have a pattern. Tonight is only the safety steps.",
        "Pale gums, a sudden weak dog, or a belly that was flat an hour ago can be internal bleeding. The hemangiosarcoma article is why Golden families hear that sentence more than they want to. It is also why you do not spend the evening searching for a calmer explanation. Pain that makes a dog unwilling to move is the pain-signs article and still an emergency when the dog cannot get up. Bring a list of what the dog could have eaten if you have one. The hospital does not need you to have solved it.",
      ],
      links: [
        { href: "/library/epilepsy-and-seizures", label: "Epilepsy and seizures" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
        { href: "/library/golden-retriever-pooping-blood", label: "Golden Retriever pooping blood: red versus black stool" },
      ],
    },
  ],
};
