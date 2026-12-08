import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const submissiveUrination: LibraryArticle = {
  slug: "submissive-urination",
  title: "Submissive urination",
  description:
    "Why the AKC says not to scold a greeting puddle, and how that differs from a puppy who leaks in sleep.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["house-training-an-adult", "ectopic-ureter", "senior-incontinence", "force-free-training"],
  sources: [s.akcSubmissive, s.acvsEctopic],
  faqs: [
    {
      question: "Did the dog forget house training?",
      answer:
        "The AKC says no. The puddle often happens when the dog is excited to greet you. The lessons are still there. Scolding is what the AKC says will make the appeasement, and the puddle, continue.",
    },
    {
      question: "Should I use a “pack leader” routine?",
      answer:
        "The AKC page uses that old phrase for the person coming home. This site does not teach dominance. The useful part of the page is narrower: do not yell, do not point, and ignore the dog for a few minutes so the greeting is calmer. The force-free article is the method for everything else.",
    },
    {
      question: "What if the dog leaks while asleep?",
      answer:
        "That is not a greeting. ACVS lists leakage during sleep among the signs of an ectopic ureter, especially in a young female, and Goldens are among the breeds it names. Call the clinic. Do not add more scolding.",
    },
  ],
  sections: [
    {
      heading: "A greeting, not a lapse",
      paragraphs: [
        "The AKC describes submissive urination as a dog who is so happy to see a person that a little urine comes out, often when that person comes home. The dog has not forgotten house training. Owners should not get angry. The AKC says scolding makes the dog try harder to appease, and the puddle continues, because that is the offering the dog has.",
        "The practical step on that page is to skip the excited hello. Come in, ignore the dog for a few minutes, and greet once the dog is less wound up. No yelling and no finger-pointing.",
      ],
      links: [{ href: "/library/force-free-training", label: "Force-free training" }],
    },
    {
      heading: "Rule out a medical leak",
      paragraphs: [
        "A puddle only in the doorway at hello is the pattern the AKC is talking about. Constant dribbling, urine while sleeping, or a puppy who has never been able to stay dry is the ectopic-ureter article. An older dog who newly leaks is the senior-incontinence article. Both need a veterinarian. Training advice on top of an infection or a misplaced ureter does not move the anatomy.",
        "If you are unsure which pattern you have, film the moment and call. Do not decide from embarrassment.",
      ],
      links: [
        { href: "/library/ectopic-ureter", label: "Ectopic ureter" },
        { href: "/library/senior-incontinence", label: "Leaking in older dogs" },
      ],
    },
    {
      heading: "Keep the rest of house training boring",
      paragraphs: [
        "The adult house-training article, citing Merck, says scolding a dog you catch in the act can teach them to hide the puddle from you. That lines up with the AKC’s greeting advice. Reward the outdoor squat. Clean the indoor spot. Do not hold the dog’s nose in it.",
        "A few calm minutes at the door is not a full behavior plan if the dog is also afraid of hands or of being reached for. That fear is a trainer question, and the hiring article is when to get one.",
      ],
      links: [
        { href: "/library/house-training-an-adult", label: "House training an adult" },
        { href: "/library/when-to-hire-a-trainer", label: "When to hire a trainer" },
      ],
    },
  ],
};
