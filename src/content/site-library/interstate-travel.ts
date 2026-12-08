import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const interstateTravel: LibraryArticle = {
  slug: "interstate-travel",
  title: "Crossing state lines with a dog",
  description:
    "The AVMA’s certificate rule for leaving your state, and the car rules that do not change at the border.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["traveling-with-a-golden-retriever", "car-harnesses", "core-vaccines", "microchips"],
  sources: [s.avmaTravel, s.cdcTravel, s.akcTravel],
  faqs: [
    {
      question: "Do I need papers to drive to another state?",
      answer:
        "The AVMA’s 2023 travel brochure says that if you cross a state line or a border, you need a Certificate of Veterinary Inspection signed by a federally accredited veterinarian. It says the certificate is generally issued within 30 days before travel that is not by air, and within 10 days before air travel. Call your clinic and ask whether your veterinarian is accredited. Do not assume the wellness visit from last year is the certificate.",
    },
    {
      question: "Is rabies enough?",
      answer:
        "Rabies should be current. The brochure treats that as part of being fit to travel, not as a substitute for the certificate when you cross a line. Rules beyond that can differ by state. This page will not invent a form for a state it has not read. Call the destination’s animal health office if the clinic is unsure.",
    },
    {
      question: "Does the car rule change because we are on a highway?",
      answer:
        "No. The AKC and the CDC say to use a crate secured so it cannot slide, or a harness in the back seat. A loose Golden is a projectile in every state. The car-safety article is the restraint. The crate must still let the dog stand, turn, and lie down.",
    },
    {
      question: "What about flying or another country?",
      answer:
        "The travel article says airline rules change and this site will not print a cabin size. International entry rules are the government site of the country you are entering, not a forum. The CDC page used here is car safety. It is not an import permit.",
    },
  ],
  sections: [
    {
      heading: "The certificate is the state-line item",
      paragraphs: [
        "A Golden in the car feels like a family trip. Animal health offices treat a state line as movement of an animal. The AVMA brochure’s instruction is the one to follow: an exam, a question about whether this dog is well enough to go, prevention that fits the destination, current rabies, and a Certificate of Veterinary Inspection from an accredited veterinarian when you cross a state line or a border. The timing it states is within 10 days before air travel and generally within 30 days before other travel. Ask your clinic to put that on the calendar before you reserve the cabin.",
        "Pack the certificate, the rabies record, a photo, and the microchip paperwork. The microchip article is why the registry phone number has to be one you answer on the road. A tag with the place you are staying helps if a leash snaps at a rest stop.",
      ],
      links: [
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
        { href: "/library/microchips", label: "Microchips" },
        { href: "/library/core-vaccines", label: "Core vaccines for a Golden puppy" },
      ],
    },
    {
      heading: "The car is the same physics everywhere",
      paragraphs: [
        "The CDC says not to leave a dog loose in the car or hanging out the window, and not to leave a dog in a parked car. Heat kills in minutes. The AKC wants a crate or a seat-belt harness, the crate large enough to stand, turn, and lie down, ventilated, and tied down. The car-harness article is that choice. Cracking the windows is not a plan.",
        "Stop for water and a short walk. Do not make the dog run after a huge drink. The heat article is the midday rule. A Golden’s willingness to keep going is not a clearance for a rest-stop sprint on hot pavement.",
      ],
      links: [
        { href: "/library/car-harnesses", label: "Car safety and restraints" },
        { href: "/library/heat-safety-in-florida", label: "Heat safety for Goldens in Florida" },
        { href: "/library/hot-pavement", label: "Hot pavement and paw pads" },
      ],
    },
    {
      heading: "Do not collect extra rules from strangers",
      paragraphs: [
        "Hotels, parks, and beaches add their own dog rules. Confirm the room takes dogs before you arrive. A surprise refusal at night is how dogs sleep in cars, which the parked-car rule forbids. The sitter note is useful even for yourself: food measured, clinic numbers, no new snacks from a gas station.",
        "If you are moving, not visiting, ask the clinic what the new state wants for a resident dog. That can be more than a vacation certificate. This page is the trip. It is not a fifty-state statute book.",
      ],
      links: [
        { href: "/library/pet-sitter-instructions", label: "What to leave with a pet sitter" },
        { href: "/library/flying", label: "Flying with a Golden Retriever" },
      ],
    },
  ],
};
