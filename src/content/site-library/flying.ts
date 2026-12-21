import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const flying: LibraryArticle = {
  slug: "flying",
  title: "Flying with a Golden Retriever",
  description:
    "Why a large dog usually does not ride in the cabin, and which official rules to read instead of a blog’s crate dimensions.",
  metaTitle: "Flying with a Golden Retriever · Golden Chronicle",
  metaDescription:
    "Flying with a Golden Retriever: can a large dog fly in the cabin? Why a Golden usually travels as cargo, which airline rules to read, and what papers.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["traveling-with-a-golden-retriever", "car-harnesses", "core-vaccines", "choosing-a-veterinarian"],
  sources: [s.avmaTravel, s.cdcTravel],
  faqs: [
    {
      question: "Can a Golden fly in the cabin?",
      answer:
        "Almost never as a pet. Cabin rules are written around small carriers that fit under a seat. A Golden does not fit. Airline cargo or a different way to travel is the real choice. Rules change by carrier and by year. Read the airline’s current page, not a forum post from last summer.",
    },
    {
      question: "What health papers do we need?",
      answer:
        "The travel article, following the AVMA brochure, describes a Certificate of Veterinary Inspection from a federally accredited veterinarian, plus a current rabies vaccination, and a conversation about flea, tick, and heartworm prevention for where you are going. The timing of the certificate is in that brochure. Call the clinic early. Not every veterinarian is accredited to sign it.",
    },
    {
      question: "Is the cargo hold safe?",
      answer:
        "This page will not issue a yes. Brachycephalic breeds are the ones airlines often refuse in cargo, and a Golden is not brachycephalic, which is not the same as a guarantee. Ask the airline what temperature limits cancel the flight, how the crate is handled, and what happens if the flight is delayed. If you are not willing to accept the answer, do not book the dog.",
    },
    {
      question: "What size crate?",
      answer:
        "The CDC’s car guidance, which is the same physical idea, says the dog must be able to stand, sit, lie down, and turn around, in a ventilated crate. Airlines add their own measurements and label rules. Use the airline’s sheet. Do not trust a crate that was “close enough” for the car.",
    },
  ],
  sections: [
    {
      heading: "A large dog changes the question",
      paragraphs: [
        "The travel article is the car, the papers, and the parked-car rule. Flying is the version where you do not control the vehicle. A Golden Retriever is a large dog. The familiar photo of a tiny dog under the seat is not this breed. Plan as if the dog will travel in a crate in cargo, or as if you will drive, unless the airline’s current rule for this route says something more specific and you have read it yourself.",
        "The AVMA brochure tells you to acclimate the dog to the crate before travel day, with something that smells like home. A dog who has never slept in a crate should not meet that fact at the cargo counter. The car-harness article is the ground half of the same trip, including the ride to the airport.",
      ],
      links: [
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
        { href: "/library/car-harnesses", label: "Car safety and restraints" },
      ],
    },
    {
      heading: "Papers, and the veterinarian who can sign them",
      paragraphs: [
        "The AVMA’s 2023 travel brochure says to ask whether the dog is well enough to go, and whether prevention fits the destination. Rabies should be current. Crossing a border, including many state lines and any international trip, is where the Certificate of Veterinary Inspection shows up. The brochure says it is issued within 10 days before air travel and generally within 30 days before other travel, and that the signer is a federally accredited veterinarian. Confirm those windows on the official page for your route before you rely on a summary. International rules are a government page, not a blog.",
        "This site will not print airline crate dimensions. They change, and a wrong number is worse than no number. Print the airline’s requirement and measure the dog and the crate against it. Water containers, labels, and “this side up” arrows are part of that sheet. Follow the sheet.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for Golden Retrievers" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
        { href: "/library/heartworm", label: "Heartworm disease" },
      ],
    },
    {
      heading: "When not to fly the dog",
      paragraphs: [
        "A brachycephalic warning does not make a Golden heat-proof. The AVMA and the CDC are already stern about heat in cars. A delay on a hot ramp is the same physics. If the forecast or the airline’s embargo says the dog does not go, the dog does not go. A senior, a dog in heart failure, a dog who panics in a crate, or a dog who is pregnant is a conversation with your veterinarian before you buy the ticket. The answer may be the car.",
        "Sedation is not a shortcut you invent. Do not give a human drug or a leftover pill so the dog will “sleep through it.” If a veterinarian discusses medication, that is their plan, with a trial before the day. The motion-sickness article is the car version of the same rule.",
      ],
      links: [
        { href: "/library/motion-sickness", label: "Motion sickness" },
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
        {
          href: "/library/best-travel-crate-for-golden-retriever",
          label: "Best travel crate for a Golden Retriever",
        },
      ],
    },
  ],
};
