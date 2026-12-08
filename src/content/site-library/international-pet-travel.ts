import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const internationalPetTravel: LibraryArticle = {
  slug: "international-pet-travel",
  title: "International pet travel",
  description:
    "Where airline, CDC, and destination-country rules live, and which papers the AVMA brochure actually describes.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["traveling-with-a-golden-retriever", "importing-a-puppy", "microchips", "pet-friendly-hotels"],
  sources: [s.avmaTravel, s.cdcTravel, s.cdcDogImport],
  faqs: [
    {
      question: "Can this page list the current entry rules?",
      answer:
        "No. They change, and they are different for every country. Open the government site for the country you are entering, and the CDC’s dog-importation page if the destination is the United States. A copied checklist is how a dog gets stuck.",
    },
    {
      question: "Is the CDC car-safety page an import permit?",
      answer:
        "No. The CDC page this site uses for travel safety is about the car. It is not the importation rule. The importation page is a different URL.",
    },
    {
      question: "What paper does the AVMA brochure describe?",
      answer:
        "A Certificate of Veterinary Inspection signed by a federally accredited veterinarian, issued within 10 days before air travel and generally within 30 days before other travel, plus a current rabies vaccination. That certificate is not, by itself, permission to enter another country.",
    },
  ],
  sections: [
    {
      heading: "Three different rulebooks",
      paragraphs: [
        "An international trip stacks three sets of rules. The airline sets crate and booking rules, and they change. The country you are leaving and the country you are entering set health rules, and they change. Your veterinarian writes the papers those rules ask for. This site will not print cabin dimensions or a vaccine timetable that will be wrong next season.",
        "If you are bringing a dog into the United States, start at the CDC’s dog-importation page. If you are leaving, start at the destination government’s official page, not a forum summary. The importing-a-puppy article is the same warning for a litter bought overseas.",
      ],
      links: [
        { href: "/library/importing-a-puppy", label: "Importing a puppy" },
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling" },
      ],
    },
    {
      heading: "The certificate is a start",
      paragraphs: [
        "The AVMA’s 2023 travel brochure says to have a veterinarian examine the dog and to ask whether the dog is well enough to go. Rabies vaccination should be current. If you cross a state line or a border, the brochure says you need a Certificate of Veterinary Inspection from a federally accredited veterinarian, issued within 10 days before air travel and generally within 30 days before other travel. Call and ask whether your veterinarian is accredited.",
        "Pack the certificate, the rabies record, a photo, and microchip paperwork. A microchip only helps if it is registered. The microchip article is why the chip is not the owner’s phone number by itself.",
      ],
      links: [{ href: "/library/microchips", label: "Microchips" }],
    },
    {
      heading: "A Golden is a large dog in a crate",
      paragraphs: [
        "Most Goldens will not fit a carrier under a seat. Cargo or a bigger crate is an airline question and a weather question. Ask your veterinarian whether this dog should fly when the tarmac is hot or cold. The heat and the parked-car rules do not pause at an airport.",
        "Hotels at the other end are not guaranteed to take a dog. The pet-friendly hotel article is how to ask before you arrive. A service dog has a different legal status. A pet Golden in a vest does not.",
      ],
      links: [
        { href: "/library/pet-friendly-hotels", label: "Pet-friendly hotels" },
        { href: "/library/service-dogs-and-esas", label: "Service dogs and ESAs" },
      ],
    },
  ],
};
