import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const motionSickness: LibraryArticle = {
  slug: "motion-sickness",
  title: "Motion sickness in the car",
  description:
    "What the CDC and the AVMA suggest before a Golden drools on the way to the park, and why a human motion-sickness pill is not the plan.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["car-harnesses", "traveling-with-a-golden-retriever", "vomiting-and-diarrhea", "puppy-diarrhea"],
  sources: [s.cdcTravel, s.avmaTravel],
  faqs: [
    {
      question: "Is drooling in the car always carsickness?",
      answer:
        "It is a common sign, along with pacing, yawning, and vomiting. It can also be fear of the car. The AVMA says to tell your veterinarian if the dog has a problem with carsickness. They can sort a medical cause from motion and, if it fits this dog, prescribe something. Do not decide it is “just drama” and also do not drug it yourself.",
    },
    {
      question: "Should I feed breakfast in the driveway?",
      answer:
        "The CDC says to feed 3 to 4 hours before you leave, to reduce carsickness or vomiting. A full bowl as you start the engine is the opposite of that. On long trips the AVMA suggests small portions of food and water, and a stop about every two hours.",
    },
    {
      question: "Can I use my own motion-sickness medicine?",
      answer:
        "No. Human doses and human drugs are a poisoning risk. If a medication is appropriate, it comes from the veterinarian who has examined the dog, and the AVMA’s point is to know how that dog responds before the long trip, not to experiment on the highway.",
    },
    {
      question: "He only gets sick on the way to the vet. Is that motion?",
      answer:
        "Maybe, and maybe the destination. Short, boring, pleasant trips, to a walk rather than only to the clinic, are how a car stops predicting nausea and fear. The harness article is the restraint for those rehearsals. A dog who vomits once and then acts well can be motion. Repeated vomiting, blood, or a dull dog is the vomiting article, not a longer drive.",
    },
  ],
  sections: [
    {
      heading: "An empty-enough stomach and a short rehearsal",
      paragraphs: [
        "The CDC’s travel page is practical. Feed 3 to 4 hours before departure so the dog is less likely to vomit. Build up with short drives before the long one. Stop often enough that a dog can get out, on a leash, and drink. The AVMA adds a stop about every two hours on a long trip, small amounts of food and water, and a collar and leash before the door opens.",
        "A Golden who has only ever ridden to the veterinary clinic has a reason to feel awful before the wheels turn. Change the ending of a few trips. Park, walk, home. The car-harness article is how they ride while you do that. Loose in the back is not the rehearsal.",
      ],
      links: [
        { href: "/library/golden-retriever-licking-lips", label: "Golden Retriever licking lips" },
        { href: "/library/golden-retriever-drooling", label: "Golden Retriever drooling" },
        { href: "/library/car-harnesses", label: "Car safety and restraints" },
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
        { href: "/library/golden-retriever-refuses-to-get-in-the-car", label: "Golden Retriever refuses to get in the car" },
      ],
    },
    {
      heading: "When it is a veterinary problem",
      paragraphs: [
        "The AVMA brochure says to tell your veterinarian about carsickness. Depending on the dog’s health, they may prescribe a medication. That sentence has a condition in it: this dog’s health. A senior, a dog with heart disease, and a puppy do not get the same answer. Ask. Try any new plan before the day you have to be somewhere, so you learn what the dog does on that medicine.",
        "Do not borrow a pill from a person or from another pet. The poisons article is why. Vomiting that continues after the car has stopped, especially with blood or lethargy, is no longer motion sickness. The vomiting article is the line.",
      ],
      links: [
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
      ],
    },
    {
      heading: "Puppies and the first rides",
      paragraphs: [
        "A new puppy’s first week already has enough stomach reasons, which the puppy-diarrhea article covers. Add the car in short pieces, after a veterinary okay to be out, not as a two-hour introduction. Crate or harness from the first ride so the habit is the safe one. A lap is how a small puppy becomes a large dog on the driver’s lap, which the AVMA forbids.",
        "If the puppy vomits in the car and is bright afterward, note it and keep the trips shorter. If the puppy is dull, bloody, or vomiting again at home, that is not a training issue. Call.",
      ],
      links: [
        { href: "/library/puppy-diarrhea", label: "Diarrhea in a new Golden puppy" },
        { href: "/library/flying", label: "Flying with a Golden Retriever" },
        { href: "/gear/best-car-seat-covers-and-harnesses-for-golden-retrievers", label: "Owner Consensus: car seat covers and harnesses for Golden Retrievers" },
      ],
    },
  ],
};
