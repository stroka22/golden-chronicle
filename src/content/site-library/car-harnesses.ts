import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const carHarnesses: LibraryArticle = {
  slug: "car-harnesses",
  title: "Car safety and restraints",
  description:
    "What the CDC and the AKC actually require of a dog in a car, and why the words “crash tested” on a label are not a regulation.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["traveling-with-a-golden-retriever", "summer-heat", "motion-sickness", "training-basics"],
  sources: [s.cdcTravel, s.akcTravel, s.avmaTravel],
  faqs: [
    {
      question: "Is a collar clipped to the seat belt enough?",
      answer:
        "No. The CDC says a dog riding on the seat should be in the back seat in a harness attached to the seat buckle. A collar on a belt can injure the neck in a stop. The alternative they describe is a crate that is ventilated, large enough to stand, sit, lie down, and turn around, and secured so it cannot slide.",
    },
    {
      question: "Does “crash tested” mean the government approved it?",
      answer:
        "Not by itself. This page will not name a brand, and it will not pretend a marketing line is a federal standard. Ask the seller what was tested, on what size of dog, and whether the harness is meant to attach to a seat belt. Then look at the fit on this Golden. A harness that sits on the neck, or that the dog backs out of, is not doing the job the CDC described.",
    },
    {
      question: "Can their head be out the window?",
      answer:
        "The CDC and the AKC say no. The AVMA travel brochure says debris can injure eyes, ears, nose, and mouth. The pleasure is not the safety argument.",
    },
    {
      question: "Front seat, if the car has airbags?",
      answer:
        "The AVMA says if the car has airbags, keep dogs out of the front passenger seat, and never on the driver’s lap. Back seat. Crate or harness.",
    },
  ],
  sections: [
    {
      heading: "Two setups the public-health pages describe",
      paragraphs: [
        "The travel article is the whole trip. This page is only the restraint. The CDC’s pet-travel page gives two pictures: a harness in the back seat, attached to the seat buckle, or a crate that lets the dog stand, sit, lie down, and turn, ventilated, and tied down so a stop does not turn it into a projectile. Roaming loose is on the “can be hurt” list. So is a head out the window.",
        "The AKC’s travel guidance matches that shape and adds the open pickup bed as a no. A Golden is large enough to become a hazard to the driver if they are loose, and large enough to be badly hurt by a short stop. The equipment is boring on purpose.",
      ],
      links: [
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
        { href: "/gear/best-harnesses", label: "Best harnesses, leashes and car restraints for Golden Retrievers" },
      ],
    },
    {
      heading: "Fit, and the practice before the highway",
      paragraphs: [
        "The AVMA says to get the dog used to the crate or the harness before you need it, with a familiar blanket if that helps. Short drives first. The motion-sickness article is the dog who drools before you leave the driveway. A restraint the dog has never worn is a panic on the day you also have a deadline.",
        "Look at the fit every few months. A harness that was snug at a year old may sit wrong after the dog fills out, or after a winter of fewer walks. You should not be able to back the dog out of it by tugging the chest. A crate that fit a puppy will not fit the adult. Measure.",
      ],
      links: [
        { href: "/library/motion-sickness", label: "Motion sickness" },
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/gear/best-car-seat-covers-and-harnesses-for-golden-retrievers", label: "Owner Consensus: car seat covers and harnesses for Golden Retrievers" },
      ],
    },
    {
      heading: "The parked car is a separate emergency",
      paragraphs: [
        "A good harness does not make a parked car safe. The CDC says never to leave a pet alone in a vehicle. Heat can kill quickly. Cold can too. The summer-heat article is the cooling steps if a dog is already in trouble, and they start with getting the dog out and to a hospital. Do not “run in for a minute” because the window is cracked. That exception is not on these pages.",
        "At stops, the AVMA wants a collar, tags, and a leash before the door opens. A Golden who has been still for two hours will exit with enthusiasm. The leash is on before the latch moves.",
      ],
      links: [
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
        { href: "/library/heat-safety-in-florida", label: "Heat safety for Goldens in Florida" },
        {
          href: "/library/best-travel-crate-for-golden-retriever",
          label: "Best travel crate for a Golden Retriever",
        },
      ],
    },
  ],
};
