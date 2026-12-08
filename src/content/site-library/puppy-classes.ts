import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyClasses: LibraryArticle = {
  slug: "puppy-classes",
  title: "Puppy classes",
  description:
    "When AVSAB says a Golden puppy can start class, which rooms to skip, and what a good class actually practices.",
  stage: "puppy",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["socialization-and-vaccines", "training-basics", "bite-inhibition", "core-vaccines"],
  sources: [s.avsabPuppySocialization, s.aahaCore],
  faqs: [
    {
      question: "How early can a puppy start?",
      answer:
        "AVSAB says classes can start around 7 to 8 weeks if the puppy has had at least one set of vaccines at least seven days before the first class and a first deworming, and stays current during the class. The floor should be easy to clean. Your veterinarian still decides whether this puppy, in this town, is ready.",
    },
    {
      question: "Should I wait until the shots are finished?",
      answer:
        "AVSAB says no as a blanket rule. The first three months are the primary socialization window, and waiting until the last injection can miss it. The limit is the room: known dogs, a cleanable floor, and no dog parks. Incomplete socialization, in that statement, raises the risk of fear later. Your clinic can still say wait if there is a local outbreak.",
    },
    {
      question: "What should the class teach?",
      answer:
        "AVSAB says class and home training should use positive reinforcement: food, play, praise, petting. Sit, a name, a short recall, handling of feet and mouth, and other puppies at a distance the puppy can still eat through. A class that jerks the leash when the puppy is scared is teaching the wrong lesson.",
    },
    {
      question: "Is the dog park a cheaper class?",
      answer:
        "No. AVSAB says to avoid dog parks and other busy places used by dogs of unknown vaccine status. A park is not sanitized socialization. It is a flood. The socialization article is the list of what to skip.",
    },
  ],
  sections: [
    {
      heading: "The window and the vaccine card are the same months",
      paragraphs: [
        "A Golden puppy’s shots and the socialization window overlap. AAHA’s guidelines, as the core-vaccine article describes them, exist because maternal antibodies can block a vaccine, so puppies need a series rather than one shot on the way out the door. AVSAB’s position statement exists because the first three months are when sociability outweighs fear. The socialization article is both documents in one place. This page is the class you book inside that overlap.",
        "AVSAB’s conditions are specific. About 7 to 8 weeks. At least one vaccine set at least seven days before the first class. A first deworming. Vaccines kept current. A puppy free of disease before it walks in. A floor you can clean. If your veterinarian adds a week because of a local risk, that instruction wins. AVSAB is telling people not to use “wait until 16 weeks” as a rule that produces fearful dogs. It is not telling you to ignore your own clinic.",
      ],
      links: [
        { href: "/library/socialization-and-vaccines", label: "Socialization during the vaccine series" },
        { href: "/library/core-vaccines", label: "Core vaccines for a Golden puppy" },
      ],
    },
    {
      heading: "What you are paying for",
      paragraphs: [
        "A person who can see your leash, a small number of puppies, and a plan that ends while the puppy can still take food. Handling for a future nail trim. A recall of three steps. Other dogs at a distance. You are not paying for a room where puppies rehearse jumping on each other until someone yells.",
        "AVSAB wants positive reinforcement and says punishment-based and dominance-style training are associated with more behavior problems, not fewer. Ask the trainer what they do when a puppy is afraid. If the answer is to make the puppy stay, find another class. The bite-inhibition article is the mouth you will still work on at home. Class does not replace it.",
      ],
      links: [
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/library/bite-inhibition", label: "Bite inhibition" },
        { href: "/library/puppy-witching-hour", label: "Puppy biting in the evening" },
      ],
    },
    {
      heading: "After class",
      paragraphs: [
        "Go home and nap. An overtired puppy bites, which is the evening article. Do not add the dog park “while we are out.” AVSAB puts parks on the avoid list until the series and the manners can support them, and for many dogs the park stays a poor idea.",
        "Keep the vaccine card. A class that will not look at it is not the class the statement described. If the puppy comes home with diarrhea, the diarrhea article is the call. Socialization is not worth a day of pretending a sick puppy is just tired.",
      ],
      links: [
        { href: "/library/puppy-naps", label: "Sleep and overtired puppies" },
        { href: "/library/puppy-diarrhea", label: "Puppy diarrhea in the first week" },
      ],
    },
  ],
};
