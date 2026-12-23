import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const roadTripPacking: LibraryArticle = {
  slug: "road-trip-packing",
  title: "Road-trip packing for a Golden",
  description:
    "What the AKC, the CDC, and the AVMA already require in the car, and the short list that keeps a Golden out of a parked-car emergency.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["traveling-with-a-golden-retriever", "interstate-travel", "car-harnesses", "crate-size"],
  sources: [s.akcTravel, s.cdcTravel, s.avmaTravel],
  faqs: [
    {
      question: "What is non-negotiable?",
      answer:
        "A restraint. The AKC and the CDC say a crate secured so it cannot slide, or a harness in the back seat, not a loose dog and not a head out the window. The crate must let the dog stand, turn, and lie down. The car-safety article is the fit. A Golden who rides in a lap is not packed. The dog is unrestrained.",
    },
    {
      question: "Do I need papers for a drive?",
      answer:
        "If you cross a state line, the interstate article is the AVMA certificate: a Certificate of Veterinary Inspection from an accredited veterinarian, generally within 30 days for travel that is not by air. Rabies should be current. A weekend inside one state may not need that form. Do not guess at the border. Ask before you leave.",
    },
    {
      question: "How much food and water?",
      answer:
        "The food the dog already eats, portioned, plus water you can offer at stops. This page will not print a gallon count. Do not buy a new bag on the road and switch diets in a hot car. The holiday-food article is why gas-station snacks are not a meal. Never leave the dog in the parked car while you shop for more.",
    },
    {
      question: "What if the dog gets carsick?",
      answer:
        "The motion-sickness article is that dog. Do not invent a human drug. A familiar blanket, a crate the dog already accepts, and a shorter first trip are the AVMA’s acclimation advice as the flying and harness articles use it. Ask your veterinarian before you medicate.",
    },
  ],
  sections: [
    {
      heading: "Restraint, water, and the papers that match the route",
      paragraphs: [
        "Pack the dog the way the travel article already describes the law of the car. Crate or seat-belt harness. Ventilation. No sharp edges in the crate. A label with a phone number if the crate could be separated from you. Water at stops, offered before the dog is frantic. A leash that does not get clipped on only when you arrive.",
        "The interstate article is the certificate if the route crosses a state line. The microchip and a tag are identification if the leash snaps at a rest stop. A photo of the dog in your phone is the unglamorous extra the AVMA brochure tells you to pack with the records.",
      ],
      links: [
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
        { href: "/library/interstate-travel", label: "Crossing state lines with a dog" },
        { href: "/library/car-harnesses", label: "Car safety and restraints" },
        { href: "/gear/best-car-seat-covers-and-harnesses-for-golden-retrievers", label: "Owner Consensus: car seat covers and harnesses for Golden Retrievers" },
        { href: "/gear/best-harnesses", label: "Best harnesses, leashes and car restraints for Golden Retrievers" },
      ],
    },
    {
      heading: "The bag",
      paragraphs: [
        "Measured food for the days you will be gone, plus a little extra if a delay is likely. Bowls. Any medication the veterinarian already prescribed, in the original labeling so a clinic can read it. A towel. Waste bags. A copy of the vaccine record. The sitter note is a useful template even when you are the handler: vet phone, emergency clinic, what the walk is allowed to be.",
        "Do not pack a harder chew than you would allow at home, and do not hand an antler to a bored dog in a crate. The bones article is why. A familiar chew the dog has already used safely is enough.",
      ],
      links: [
        { href: "/library/pet-sitter-instructions", label: "What to leave with a pet sitter" },
        { href: "/library/bones-and-chews", label: "Bones, antlers, and broken teeth" },
        { href: "/library/crate-size", label: "Crate size for a full-grown Golden" },
      ],
    },
    {
      heading: "Stops",
      paragraphs: [
        "The CDC and the AVMA say not to leave a dog in a parked car. Heat rises in minutes. A quick errand is how that sentence gets ignored. If the dog cannot come inside, you do not stop. Pavement at the rest area still gets the ten-second hand test. A Golden will walk on a surface that is burning.",
        "Confirm the hotel takes a large dog before you are in the parking lot at night. The travel article says a surprise “no dogs” is how dogs end up sleeping in cars. That outcome is not a packing failure. It is a reservation failure. Fix it before you zip the bag.",
      ],
      links: [
        { href: "/library/heat-safety-in-florida", label: "Heat safety for Goldens in Florida" },
        { href: "/library/hot-pavement", label: "Hot pavement and paw pads" },
        { href: "/library/motion-sickness", label: "Motion sickness" },
      ],
    },
  ],
};
