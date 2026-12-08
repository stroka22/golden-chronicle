import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whenDoGoldensCalmDown: LibraryArticle = {
  slug: "when-do-goldens-calm-down",
  title: "When do Goldens calm down?",
  description:
    "What the AKC and Cornell actually say about the teenage stretch, and why this page will not promise a birthday when a Golden becomes easy.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["adolescent-regression", "energy-level", "puppy-naps", "exercise-needs"],
  sources: [s.akcAdolescent, s.akcTrainingLapse, s.cornellTeenage],
  faqs: [
    {
      question: "Is it two years? Three?",
      answer:
        "Neither, as a rule this site will print. The AKC’s adolescent page says the period is individual, often from about eight months toward two years, and that it does not switch on overnight. Another AKC article puts a defiant phase from 5 months through 18 months and says some dogs skip it. Quote both. Do not pick the age that makes you feel late.",
    },
    {
      question: "He was perfect and now he ignores me. Did I fail?",
      answer:
        "The AKC calls this the stretch when dogs seem to forget what they were taught. They get larger and explore past the old comfort zone. Cornell says a naughty adolescent is not being willful. Remind them of the skill. Do not invent a harsher philosophy in the doorway.",
    },
    {
      question: "Will more exercise calm him down?",
      answer:
        "A real outing helps. Running the dog until he is frantic does not. The AKC lists fetch, walks, classes, puzzle toys, and short training as the mental work, and it says a tired dog is only half the sentence. An overstimulated dog is not a calm dog. The nap article is the other half.",
    },
    {
      question: "What if he is still wild at four?",
      answer:
        "Then look at the day, the pain, and the training, not at a missed birthday. Some adult Goldens stay enthusiastic. The energy article is the breed, not a phase you wait out. If the change is new, or the dog seems painful or confused, call the veterinarian.",
    },
  ],
  sections: [
    {
      heading: "Calm is not a date",
      paragraphs: [
        "The search wants a month when the chewing, the zooming, and the selective hearing stop. The sources will not give you one month. The AKC’s adolescent page says young puppies stick close, which fools people, and that an older puppy will not. The stretch is individual. Often it runs from about eight months toward two years. A different AKC article describes a defiant phase from 5 months through 18 months and notes that some dogs skip it.",
        "Cornell’s Riney Canine Health Center says the adolescent who challenges a rule is not being willful. The brain is still developing and the hormones are busy. Consistency beats a bigger confrontation. A sit before the walk is the example they give. If the sit gets sloppy, you practice the sit.",
      ],
      links: [
        { href: "/library/adolescent-regression", label: "Adolescent regression" },
        { href: "/library/easy-to-train", label: "Are Golden Retrievers easy to train?" },
      ],
    },
    {
      heading: "What “calmer” is allowed to mean",
      paragraphs: [
        "An adult Golden is still the active dog in the AKC’s fit-for-you guide. Calmer usually means the dog can settle in the house, can pass a distraction with help, and does not need to greet every person with his whole body. It does not mean the breed becomes a lap ornament. The energy article is that distinction.",
        "Freedom is earned in boring rooms. The AKC says keep the long line, the gate, and the crate. An open field on the day recall gets interesting is how people decide the dog “isn’t calming down.” The dog was under-managed.",
      ],
      links: [
        { href: "/library/energy-level", label: "Are Goldens high energy?" },
        { href: "/library/recall", label: "Recall" },
      ],
    },
    {
      heading: "The work that actually shortens the wild months",
      paragraphs: [
        "The AKC wants the basics several times a week, paid with whatever the dog likes, including a sit the dog offered. Leave it, drop it, and a place to settle are the off-switch. Sniffing counts. A class counts. A second long fetch after the dog is already glassy does not.",
        "If you are waiting for three years old to start training, you will meet a stronger dog with a longer habit. Start now, keep it short, and expect a messy middle. The when-full-grown article is the body. This page is the behavior. They do not finish on the same day.",
      ],
      links: [
        { href: "/library/settle-and-place", label: "Settle and place" },
        { href: "/library/when-full-grown", label: "When is a Golden full grown?" },
        { href: "/library/puppy-naps", label: "Sleep and overtired puppies" },
      ],
    },
  ],
};
