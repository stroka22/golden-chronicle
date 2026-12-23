import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const petFriendlyHotels: LibraryArticle = {
  slug: "pet-friendly-hotels",
  title: "Hotels that allow dogs, how to check",
  description:
    "Why “pets welcome” is not a promise about a Golden, and what to confirm before you are in the parking lot at night.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["traveling-with-a-golden-retriever", "road-trip-packing", "crate-size", "disaster-evacuation"],
  sources: [s.avmaTravel, s.akcTravel, s.cdcTravel, s.readyPets],
  faqs: [
    {
      question: "Does “pets allowed” include a Golden?",
      answer:
        "Ask. Many listings mean a small dog, a weight limit, or a dog who stays in a crate. A Golden in the AKC standard is a large dog, often in the 55 to 75 pound pet band the size article describes. Read the weight rule and the fee rule. Call if the page is vague. Do not arrive and negotiate with a tired dog in the car.",
    },
    {
      question: "Can I leave him in the room while I eat?",
      answer:
        "Only if the hotel allows it and the dog can actually be alone, which the alone-time article is about. A dog who barks the whole dinner is a noise complaint and a distressed dog. Do not leave a Golden in a parked car as the workaround. The AVMA and the CDC say heat in a parked car can kill, and cold holds too.",
    },
    {
      question: "What if the hotel says no at the desk?",
      answer:
        "The travel article says a surprise refusal at night is how dogs end up sleeping in cars. That is not an option. Have a second place already called, which is also Ready.gov’s point about shelters and hotels that do not take pets. Turn around to the backup. Do not leave the dog outside.",
    },
    {
      question: "Are service dogs the same rules?",
      answer:
        "No. The service-dog article is the ADA line. A pet Golden, a therapy dog, and an emotional support animal are not that status. Do not buy a vest to force a hotel. Book a room that actually allows your dog.",
    },
  ],
  sections: [
    {
      heading: "Call about this dog, not about “a pet”",
      paragraphs: [
        "The travel article’s practical line is to confirm the hotel takes dogs before you arrive. For a Golden, confirm the size. Ask whether the dog may be loose in the room, whether a crate is required, which floors allow dogs, and what happens if the dog barks. A fee is their business. This page will not quote one. Get the answer from the property, not from a booking site’s icon.",
        "Ready.gov notes that many hotels and public shelters do not allow pets, which is why a disaster plan needs a place arranged in advance. A vacation has the same failure mode on a smaller scale. A second hotel, already called, is the backup.",
      ],
      links: [
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
        { href: "/library/how-big-do-goldens-get", label: "How big do Golden Retrievers get?" },
      ],
    },
    {
      heading: "The room is still a crate problem and a car problem",
      paragraphs: [
        "Bring the restraint the dog already accepts. The AKC wants a crate the dog can stand, turn, and lie down in if the crate is how you travel. A puppy crate will not fit the adult in a hotel any better than it fits in the car. The crate-size article is the measure.",
        "Do not leave the dog in the vehicle while you check in on a hot or cold day. The CDC and the AVMA are already plain about parked cars. If the desk turns you away, the dog is with you while you drive to the backup. The packing article is the bag. The hotel is the reservation.",
      ],
      links: [
        { href: "/library/crate-size", label: "Crate size for a full-grown Golden" },
        { href: "/library/road-trip-packing", label: "Road-trip packing for a Golden" },
        { href: "/library/car-harnesses", label: "Car safety and restraints" },
      ],
    },
    {
      heading: "The dog’s manners are part of the welcome",
      paragraphs: [
        "A Golden who greets every guest in the lobby will test a “pets allowed” policy by night one. The barking and jumping articles are the skills. Exercise the dog before a long evening in a room. A week of no walks is not neutral for this breed, which is the travel article’s reminder. Ask where dogs may relieve themselves and where they may not.",
        "If you are evacuating, not vacationing, the disaster article is the buddy and the kit. A pet-friendly hotel you have never called is not a shelter plan.",
      ],
      links: [
        { href: "/library/barking", label: "Barking at the door" },
        { href: "/library/disaster-evacuation", label: "Evacuating with a Golden" },
        { href: "/library/service-dogs-and-esas", label: "Service dogs and emotional support animals" },
      ],
    },
  ],
};
