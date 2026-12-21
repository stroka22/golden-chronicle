import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverDrooling: LibraryArticle = {
  slug: "golden-retriever-drooling",
  title: "Golden Retriever drooling",
  description:
    "Why a Golden Retriever drools, from food and excitement to nausea, dental problems, and toxins, and when sudden or excessive drooling needs a veterinarian.",
  metaTitle: "Golden Retriever Drooling a Lot? Causes and When to Worry",
  metaDescription:
    "Why is my Golden Retriever drooling so much, or drooling all of a sudden? Common causes, warning signs that need urgent care, and when to call the vet.",
  stage: "all",
  topic: "Health",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: [
    "golden-retriever-licking-lips",
    "dental-care",
    "motion-sickness",
    "common-poisons",
  ],
  sources: [s.petmdDrooling, s.vcaDrooling],
  faqs: [
    {
      question: "Why is my Golden Retriever drooling so much?",
      answer:
        "PetMD says drooling is normal for many dogs, for example when they see a treat or hear a food bag open. It says that if a dog drools much more than usual, or suddenly starts drooling excessively, that is cause for concern. Causes it lists include stomach and digestive problems, dental or mouth problems, mouth injuries, toxins, anxiety, and pain.",
    },
    {
      question: "Why is my Golden Retriever drooling all of a sudden?",
      answer:
        "PetMD says new or excessive drooling could be a sign of a medical condition, including an upset stomach or dental disease, and that a vet visit can help find the cause. VCA notes that a dog with something trapped in its mouth, such as a wood fragment, will drool.",
    },
    {
      question: "Do dogs drool when they have an upset stomach?",
      answer:
        "Yes. PetMD says drooling is a common sign of nausea or an upset stomach, and may come with not wanting to eat, vomiting, or diarrhea. It says to call your veterinarian if your dog shows these signs.",
    },
    {
      question: "When is drooling an emergency?",
      answer:
        "PetMD says to seek immediate veterinary help if drooling comes with other signs such as loss of appetite or changes in eating, behavior changes such as aggressiveness or whining that can indicate pain, or dizziness, head tilting, or trouble with balance. It also says to call your vet right away if you suspect a chemical or electrical burn, or if your dog has difficulty swallowing.",
    },
  ],
  sections: [
    {
      heading: "When drooling is normal",
      paragraphs: [
        "PetMD says drooling happens when saliva escapes the mouth, and that it may happen when a dog sees a treat or hears a can or bag of food open. VCA explains that saliva moistens food, helps swallowing, and supports dental health, and that dogs may drool at the smell of food, much as people do.",
        "VCA says some dogs drool when excited or agitated, which is why they may drool on guests. It also notes that some breeds have mouths that let saliva dribble out, naming the bloodhound, mastiff, St. Bernard, and Newfoundland among drooling breeds.",
      ],
    },
    {
      heading: "Common causes of extra drooling",
      paragraphs: [
        "PetMD and VCA describe many possible causes:",
      ],
      bullets: [
        "Nausea and digestive problems: PetMD says digestive conditions can cause drooling, usually because of nausea. VCA names gastric reflux, hiatal hernias, and megaesophagus.",
        "Dental and mouth problems: gum disease, mouth injuries, growths, and foreign objects stuck in the mouth. VCA says a foreign object may be wedged between the teeth or lying across the roof of the mouth.",
        "Toxins and irritants: PetMD lists poisonous plants, foods, or drugs, and bites or licking a toad. VCA mentions household cleaners, lemon, and plants that can irritate the mouth.",
        "Chemical or electrical burns, for example from chewing an electrical cord.",
        "Anxiety, such as going to the vet, moving, or riding in a car.",
        "Belly pain, nerve problems, and infections such as rabies and tetanus.",
      ],
      links: [
        { href: "/library/dental-care", label: "Dental care" },
        { href: "/library/common-poisons", label: "Common poisons" },
        { href: "/library/motion-sickness", label: "Motion sickness" },
      ],
    },
    {
      heading: "Other signs to watch for",
      paragraphs: [
        "VCA lists signs that may come with drooling, including a decreased appetite, changes in eating such as hesitating over kibble or chewing on one side, behavior changes, pawing at the face, and difficulty swallowing. It says a dog that loves dry kibble may hesitate to eat when its mouth is sore.",
      ],
      links: [
        { href: "/library/golden-retriever-licking-lips", label: "Golden Retriever licking lips" },
      ],
    },
    {
      heading: "When to call your veterinarian",
      paragraphs: [
        "PetMD says that if drooling is new or excessive, a vet visit is recommended to find out why. It says the vet will examine the mouth and neck and ask about history, including possible poisons and objects the dog could have eaten, and may recommend blood work or X-rays.",
        "Seek immediate veterinary help if drooling comes with loss of appetite, behavior changes that can indicate pain, or dizziness, head tilting, or trouble with balance, or if your dog has trouble swallowing or may have a chemical or electrical burn. VCA lists treatments that depend on the cause, such as dental care, removing a foreign object, or medication for car-sickness nausea; those are decisions for your veterinarian.",
      ],
      links: [
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
  ],
};
