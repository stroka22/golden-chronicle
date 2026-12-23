import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const disasterEvacuation: LibraryArticle = {
  slug: "disaster-evacuation",
  title: "Evacuating with a Golden",
  description:
    "What Ready.gov tells pet owners to decide before a hurricane or wildfire: where the dog can go, who will take the dog, and a kit that is not only the leash.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["traveling-with-a-golden-retriever", "microchips", "pet-sitter-instructions", "car-harnesses"],
  sources: [s.readyPets, s.avmaTravel],
  faqs: [
    {
      question: "Can I take my Golden to a public shelter?",
      answer:
        "Ready.gov says many public shelters and hotels do not allow pets. Know a safe place before the disaster. Do not plan on the nearest school gym. Call the hotel or the friend now, on a calm day, and ask whether a large dog is actually welcome.",
    },
    {
      question: "What if I am not home?",
      answer:
        "Ready.gov says to plan with neighbors, friends, or relatives so someone can care for or evacuate the pet if you cannot. A Golden who is loose in a yard is not a plan. The sitter note is the same information: vet phone, food, leash, and whether the dog panics in a crate.",
    },
    {
      question: "What goes in the kit?",
      answer:
        "Ready.gov says think first about food and water, and have two kits: a larger one if you shelter in place and a lightweight one if you evacuate. Review them so the food is not years old. Add the records, the leash, and a crate or harness the dog already accepts. This page will not invent a day count the page did not state.",
    },
    {
      question: "Is a microchip enough?",
      answer:
        "Ready.gov says have the pet microchipped and keep your phone and address current, including an emergency contact outside your immediate area. A chip does not open a hotel. It helps if you are separated. The microchip article is the registry update. A collar and tag still go on the dog.",
    },
  ],
  sections: [
    {
      heading: "Decide the destination before the warning",
      paragraphs: [
        "Ready.gov’s pet page is blunt about the gap in family plans: many public shelters and hotels do not allow pets, so you need a safe place arranged before the emergency. A Golden is a large dog. “Pets welcome” on a website can still mean a weight limit or a crate rule you have not read. The travel article’s hotel line is the same idea for ordinary trips. For a hurricane or a wildfire, the refusal happens when the roads are already full.",
        "Write the place down. A friend inland. A clinic that boards. A hotel you have called. If the answer is nowhere, that is the problem to solve on a Tuesday.",
      ],
      links: [
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
        { href: "/library/boarding-vs-sitter", label: "Boarding versus a sitter" },
      ],
    },
    {
      heading: "A person, a chip, and two kits",
      paragraphs: [
        "Ready.gov says to use a buddy: neighbors, friends, or relatives who will evacuate the dog if you are stuck at work. Tell them where the leash is and whether the dog will load into a car. Practice once. A disaster is a bad time to learn the dog has never been crated.",
        "Microchip the dog and keep the registry current, including a contact outside the immediate area, which is Ready.gov’s wording. Build two kits, shelter-in-place and a light go bag: food, water, medications the veterinarian already prescribed, records, a photo, and the restraint the car-safety article requires. Review the kits. Expired food and a phone number from the last house are not a kit.",
      ],
      links: [
        { href: "/library/microchips", label: "Microchips" },
        { href: "/library/car-harnesses", label: "Car safety and restraints" },
        { href: "/library/pet-sitter-instructions", label: "What to leave with a pet sitter" },
      ],
    },
    {
      heading: "Leaving the dog is not the backup plan",
      paragraphs: [
        "If you evacuate, the dog goes with you or with the person you named. The AVMA travel brochure’s parked-car warning still applies in a traffic jam: heat kills, and a cracked window is not care. Do not leave a Golden on a balcony or in a yard because the hotel said no and you left anyway. Turn around and use the place you found in advance, or do not separate from the dog.",
        "Afterward, update the chip if you cannot go home, and tell your veterinarian where you are if the dog is on a medication. Local emergency management, an animal shelter, or animal control can tell you rules this page does not know for your county. Ready.gov says to ask them if you are unsure. Ask before the season, not during the evacuation order.",
      ],
      links: [
        { href: "/library/heat-safety-in-florida", label: "Heat safety for Goldens in Florida" },
        { href: "/library/interstate-travel", label: "Crossing state lines with a dog" },
      ],
    },
  ],
};
