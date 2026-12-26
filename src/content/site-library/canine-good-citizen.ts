import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const canineGoodCitizen: LibraryArticle = {
  slug: "canine-good-citizen",
  heroImage: {
    src: "/images/articles/golden-retriever-canine-good-citizen-class.webp",
    alt: "A Golden Retriever sitting politely in a training class and looking up at a handler holding a treat",
    caption: "A Golden sitting politely during a training class.",
  },
  title: "Canine Good Citizen",
  description:
    "What the AKC’s CGC test actually asks a Golden to do, and what passing it does not make the dog.",
  metaTitle: "AKC Canine Good Citizen Test (CGC) · Golden Chronicle",
  metaDescription:
    "What the AKC Canine Good Citizen test asks a dog to do: the ten skills, the items Goldens often find exciting, and what passing the CGC does not mean.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["training-basics", "leash-greetings", "loose-leash-walking", "recall"],
  sources: [s.akcCgcAbout, s.akcCgcItems],
  faqs: [
    {
      question: "What is the test?",
      answer:
        "The AKC describes Canine Good Citizen as a 10-skill test of manners for the dog and responsible ownership for the person. It is open to all dogs, purebred and mixed, and the AKC says there is no age minimum or limit. A title is a snapshot of those skills with an evaluator. It is not a temperament warranty.",
    },
    {
      question: "Do I have to take a class?",
      answer:
        "The AKC says you can teach the skills yourself, work with a trainer, or take a class that tests at the end. You still need an approved evaluator to take the test. Practicing in the kitchen is not the test. The greeting, the other dog, and the distraction have to happen with a stranger.",
    },
    {
      question: "Is CGC a service-dog certification?",
      answer:
        "No. Manners in a parking lot are not a trained task for a person with a disability. The service-dog article is the legal difference. A vest is not a title, and a CGC title is not public-access law.",
    },
    {
      question: "My Golden failed the other-dog item. Is he aggressive?",
      answer:
        "Not from one test. Barking or lunging at a dog on a leash is a training and management problem. The leash-greeting article is that skill. Do not “correct” the dog harder and book the retest for the same week. Get help, and give the dog distance.",
    },
  ],
  sections: [
    {
      heading: "Ten ordinary skills",
      paragraphs: [
        "The AKC’s CGC test items are practical behaviors it says every dog should have to be welcomed in the community. In the order on the test page: accepting a friendly stranger, sitting politely for petting, appearance and grooming, walking on a loose lead, walking through a crowd, sit and down on cue and staying in place, coming when called, a polite reaction to another dog, a confident reaction to a distraction, and a supervised separation with a trusted person.",
        "Read the how-it-works notes before you invent a stricter version. On the petting item, the handler may talk to the dog, and the dog may stand as it is petted. On grooming, the evaluator combs the dog and looks at ears and front feet, and the handler may praise. The dog has to be clean, at a healthy weight, and willing. That is husbandry, which a Golden who has never had feet handled will fail for a boring reason.",
        "Practice the skills in ordinary places before you book the test: a stranger’s greeting, staying settled while someone walks by, and being handled. A Golden who is delighted by people may need more practice on settling than on learning the cue.",
      ],
      links: [
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
    {
      heading: "The items Goldens often find exciting",
      paragraphs: [
        "A loose-lead walk, a pass through a crowd, and another dog approaching are the same skills as the leash articles. A Golden who loves people will try to visit. The test wants control, not a frozen robot, and it does not want resentment or shyness when a stranger says hello. Practice the pretend greeting where the stranger ignores the dog. The jumping article is the dog who cannot keep four feet down for that hello.",
        "Coming when called is the recall article. Supervised separation is a short version of the alone-time skill: the dog can be left with a trusted person and keep its manners. It is not proof the dog can be alone for a workday. The alone article is that longer project.",
      ],
      links: [
        { href: "/library/loose-leash-walking", label: "Loose-leash walking" },
        { href: "/library/leash-greetings", label: "Meeting other dogs on leash" },
        { href: "/library/recall", label: "Recall" },
      ],
    },
    {
      heading: "A title is a start",
      paragraphs: [
        "The AKC points puppy owners to its S.T.A.R. Puppy program as a first class, and it says CGC itself has no age minimum. A young Golden can learn the pieces. Do not haul an overtired puppy into a test to get a certificate for social media. The nap article is why a frantic dog fails skills it knew yesterday.",
        "Passing does not replace a veterinarian, a fence, or supervision with children. Failing does not mean the dog cannot live in town. Use the ten items as a practice list. Hire an evaluator or a class when you want the paper. Keep the training after the ribbon, because a Golden who was polite in a parking lot can still steal a sandwich on Thursday.",
      ],
      links: [
        { href: "/library/puppy-naps", label: "Sleep and overtired puppies" },
        { href: "/library/service-dogs-and-esas", label: "Service dogs and emotional support animals" },
        { href: "/library/alone-time", label: "Teaching a Golden puppy to be alone" },
      ],
    },
  ],
};
