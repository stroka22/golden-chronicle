import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverLickingLips: LibraryArticle = {
  slug: "golden-retriever-licking-lips",
  title: "Golden Retriever licking lips",
  description:
    "Why a Golden Retriever licks its lips, from hunger and self-soothing to stress, nausea, and dental problems, and when frequent lip licking means a vet visit.",
  metaTitle: "Golden Retriever Licking Lips: Why, and When to Worry",
  metaDescription:
    "Why does my Golden Retriever keep licking its lips? Common reasons, from hunger and stress to nausea and dental problems, and when it means a vet visit.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: [
    "golden-retriever-licking-me",
    "golden-retriever-drooling",
    "motion-sickness",
    "dental-care",
  ],
  sources: [s.petmdLipLicking],
  faqs: [
    {
      question: "Why does my Golden Retriever keep licking its lips?",
      answer:
        "PetMD says some lip licking is normal, but frequent licking may point to an underlying problem such as dental issues or stress. Other reasons it lists include nausea, thirst, hunger or interest in food, stress or calming signals, and self-soothing before sleep.",
    },
    {
      question: "Is lip licking a sign of stress in dogs?",
      answer:
        "It can be. PetMD says lip licking, sometimes called a lizard tongue, is a common calming signal that indicates a dog is worried about a situation, and it might be an attempt to de-escalate what is going on.",
    },
    {
      question: "Can lip licking mean my Golden feels sick?",
      answer:
        "Yes. PetMD says a dog with an upset stomach or nausea might lick its lips, and that excessive lip licking and drooling can come before vomiting. It also names dental disease and objects stuck between the teeth or gums as common causes.",
    },
    {
      question: "When should I take my Golden to the vet for lip licking?",
      answer:
        "PetMD says any sudden change in behavior may be a sign of an issue, and to schedule a vet visit if a dog suddenly starts licking its lips more than normal. It also advises watching the duration and frequency, and physical signs such as lethargy, lack of appetite, excessive drooling, and vomiting.",
    },
  ],
  sections: [
    {
      heading: "Some lip licking is normal",
      paragraphs: [
        "PetMD says it is normal for a dog to lick its lips occasionally, but that frequent licking could indicate an underlying problem, such as dental issues or stress. It says the context helps you decide whether lip licking is a concern.",
        "Ordinary moments PetMD describes include a dog licking its muzzle while watching you eat a snack, or when you open a bag of food or treats. It also says many dogs smack and lick their lips as they settle into bed and fall asleep, as a way of self-soothing.",
      ],
    },
    {
      heading: "Health reasons for lip licking",
      paragraphs: [
        "PetMD lists several health concerns that can cause excessive lip licking, including digestive problems, seizures, organ disease, allergies, and age-related issues. Reasons it describes include:",
      ],
      bullets: [
        "Nausea or an upset stomach, including after eating something inappropriate or from motion sickness.",
        "Thirst, or, more seriously, dehydration, after hard play in the sun. PetMD suggests keeping water available and bringing a portable water bottle on walks in hot weather.",
        "Dental problems, which PetMD calls the most common reason, including dental disease and objects such as stick pieces or bone shards lodged between the teeth or gums. A dog may also drool or paw at its mouth.",
      ],
      links: [
        { href: "/library/dental-care", label: "Dental care" },
        { href: "/library/motion-sickness", label: "Motion sickness" },
        { href: "/library/golden-retriever-drooling", label: "Golden Retriever drooling" },
      ],
    },
    {
      heading: "Stress and calming signals",
      paragraphs: [
        "PetMD says dogs use calming signals to show their emotional state, and that lip licking is a common one that shows a dog is worried. It can also appear when a dog is trying to reduce tension, such as after being scolded.",
        "PetMD says calming-signal lip licking can usually be addressed by changing the situation, for example by giving a dog worried about a visitor a safe space in another part of the house. If stress signals are frequent, it suggests talking to your vet, who may recommend training, calming products, or medication depending on the situation.",
      ],
      links: [
        { href: "/library/noise-fear", label: "Noise fear" },
        { href: "/library/separation-anxiety", label: "Separation anxiety" },
      ],
    },
    {
      heading: "When to call your veterinarian",
      paragraphs: [
        "PetMD says a dog that suddenly begins licking its lips might be dealing with a health issue. For example, a dog that starts pawing at its mouth and lip licking after eating a bone may have something stuck in its teeth or throat. It advises watching how long and how often the licking happens, and signs such as lethargy, lack of appetite, excessive drooling, and vomiting.",
        "Before trying to stop the behavior, PetMD says to work out the reason. If you suspect a health problem, eating something inappropriate, or a trapped foreign body, schedule a visit with your veterinarian.",
      ],
      links: [
        { href: "/library/golden-retriever-licking-me", label: "Why does my Golden Retriever lick me so much?" },
      ],
    },
  ],
};
