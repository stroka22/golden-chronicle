import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const socializationAndVaccines: LibraryArticle = {
  slug: "socialization-and-vaccines",
  title: "Socialization during the vaccine series",
  description:
    "Why behavior specialists want puppies out in the world before the last shot, and which places AVSAB still says to skip.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["puppy-weeks-8-to-10", "core-vaccines", "alone-time", "training-basics"],
  sources: [s.avsabPuppySocialization, s.aahaCore, s.akcPuppyTimeline, s.aahaVaccines],
  faqs: [
    {
      question: "Should I keep my puppy home until the vaccines are finished?",
      answer:
        "AVSAB says no. Its position statement says the first three months are the primary socialization window, and that socialization before the puppy is fully vaccinated should be the standard of care. The limit is how you do it: clean places, known dogs, and no dog parks.",
    },
    {
      question: "When can puppy class start?",
      answer:
        "AVSAB says classes can start around 7 to 8 weeks if the puppy has received at least one set of vaccines at least seven days before the first class and a first deworming, and stays current during the class. The floor should be easy to clean. Your veterinarian still decides whether this puppy, in this town, is ready.",
    },
    {
      question: "Are dog parks part of socialization?",
      answer:
        "AVSAB says to avoid dog parks and other busy places that are not sanitized and are used by dogs of unknown vaccine status. Socialization is pleasant, controlled exposure. A park full of unknown adolescents is not that.",
    },
    {
      question: "What if my puppy is scared?",
      answer:
        "AVSAB says exposure should not produce excessive fear, withdrawal, or avoidance. End the session and try a milder version later. Forcing a frightened puppy to stay is how fear becomes the lesson. The AKC’s Golden timeline describes normal fear periods. Distance and treats work through them. Dragging does not.",
    },
  ],
  sections: [
    {
      heading: "Two clocks, and they overlap",
      paragraphs: [
        "A Golden puppy’s vaccine series and the socialization window occupy the same months. AAHA’s guidelines exist because maternal antibodies can block a vaccine, so puppies need a series, often running through about 16 weeks for the combination antigens, not a single shot on the way out the breeder’s door. AVSAB’s position statement exists because the first three months are when sociability outweighs fear. Waiting until the last injection to meet the world misses the window the behaviorists think matters most.",
        "AVSAB states the tradeoff in plain language. Incomplete socialization can raise the risk of fear and aggression later. Behavioral problems, it says, are the greatest threat to the bond, the leading cause of relinquishment to shelters, and, in its statement, the leading cause of death for dogs under three years, ahead of infectious disease. That is AVSAB’s position, cited to the literature in the statement, not a Golden Retriever rate. The practical conclusion they draw is that safe socialization before full vaccination should be standard care.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for a Golden puppy" },
        { href: "/knowledge/puppy-socialization", label: "Puppy socialization: the early window" },
        { href: "/puppy-guide/socialization", label: "Socialization" },
      ],
    },
    {
      heading: "What “safe” means in the statement",
      paragraphs: [
        "AVSAB’s conditions are specific. Puppy class can begin around 7 to 8 weeks. The puppy should have at least one vaccine set at least seven days before the first class, a first deworming, and vaccines kept current. The puppy should be free of disease and parasites before entering. Classes belong on surfaces that can be cleaned and disinfected. Each puppy’s own vaccines are part of the deal, not a substitute for a dirty floor.",
        "The places to skip are named too: dog parks and other areas that are not sanitized or are full of dogs whose vaccines and health you do not know. Carry the puppy through a hardware store. Sit outside a quiet shop. Invite a known, vaccinated, gentle adult dog. Play sounds quietly while the puppy eats. Touch paws and ears and pay. The AKC’s Golden timeline adds the fear-period version: something familiar can suddenly spook a puppy, and you work it at a distance instead of declaring the puppy “doesn’t do cars.”",
      ],
      links: [
        { href: "/library/puppy-weeks-8-to-10", label: "A Golden puppy’s first weeks at home" },
        { href: "/library/puppy-months-3-to-4", label: "A Golden puppy at 3 to 4 months" },
      ],
    },
    {
      heading: "The series is still the veterinarian’s",
      paragraphs: [
        "Socialization does not replace the vaccine schedule. AAHA describes core antigens, in the current guidelines, as including distemper, adenovirus, parvovirus, leptospirosis, and rabies, with the combination series timed because maternal antibody fades at different ages. Your clinic matches that guidance to this puppy and this region. If they tell you to wait a week longer before class because of a local outbreak, that instruction wins. AVSAB is telling the profession not to use “wait until 16 weeks” as a blanket that produces fearful dogs. It is not telling you to ignore your own veterinarian.",
        "A vaccine reaction is a medical event. Hives, facial swelling, vomiting, or collapse after a shot is a call now. Mild sleepiness is something to mention. The puppy-guide vaccine chapter is the visit-by-visit version. Keep the card. A class that will not look at it is not the class AVSAB described.",
      ],
      links: [
        { href: "/puppy-guide/vet-visits-and-vaccines", label: "Vet visits and vaccines" },
      ],
    },
    {
      heading: "How you teach matters as much as where you go",
      paragraphs: [
        "AVSAB says class and home training should use positive reinforcement: food, play, praise, petting. It cites an association between punishment and dominance-style training and more behavior problems, not fewer. A socialization outing that ends with a leash jerk because the puppy was scared has taught the wrong lesson. Short, paid, and quit while the puppy is still curious.",
        "Alone time is part of the same early education. AVSAB notes that puppies need time with their own toys, away from constant handling, so solitude is not only a shock later. The alone-time article is that practice. By the time the series is complete, a well-run first three months looks ordinary: a puppy who has seen a few dozen normal things, can be touched, can rest alone for a short stretch, and has not been thrown into a dog park to make up for a quiet week.",
      ],
      links: [
        { href: "/library/alone-time", label: "Alone-time training for puppies" },
        { href: "/library/training-basics", label: "Training basics for a Golden Retriever" },
      ],
    },
  ],
};
