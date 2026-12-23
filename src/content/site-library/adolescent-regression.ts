import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const adolescentRegression: LibraryArticle = {
  slug: "adolescent-regression",
  title: "Adolescent regression",
  description:
    "Why a Golden who knew the cues seems to forget them, why two AKC pages do not even agree on the ages, and what to do instead of escalating corrections.",
  stage: "puppy",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["recall", "drop-it-and-leave-it", "loose-leash-walking", "training-basics"],
  sources: [s.akcAdolescent, s.akcTrainingLapse, s.cornellTeenage],
  faqs: [
    {
      question: "What age is the teenage phase?",
      answer:
        "The sources do not match, and that is useful. One AKC page says adolescence may start around eight months and continue until about two years, and that it is individual. Another AKC page describes a defiant stretch from 5 months through 18 months, and says not every dog shows it, and some show it only briefly. Do not wait for a birthday. Watch the dog.",
    },
    {
      question: "Did the training fail?",
      answer:
        "Often the cue was never as solid as it felt in the kitchen. The AKC’s “training falls apart” article points at cues that work in a quiet room and nowhere else, and at people who repeat “come” five times before they follow through. Adolescence makes a thin cue obvious. It does not mean the dog is defiant on purpose.",
    },
    {
      question: "Should I correct harder until it sticks?",
      answer:
        "No. Cornell’s teenage guidance says a naughty adolescent is not being willful, and that consistency beats a bigger confrontation. Remind them of the skill, break new work into small steps, and keep the routine. A harsh correction lands harder in a dog whose emotions are already loud.",
    },
    {
      question: "How much freedom do they get?",
      answer:
        "Less than their confidence suggests. The AKC adolescent page says young puppies stick close, which fools people, and that an older puppy will not. Keep the long line, the gate, and the crate. Freedom is earned in boring rooms first, not in an open field on the day recall gets interesting.",
    },
  ],
  sections: [
    {
      heading: "The cues did not vanish. The world got louder.",
      paragraphs: [
        "The American Kennel Club’s adolescent page calls this the stretch when dogs seem to forget what they were taught. They get larger and stronger. They explore past the old comfort zone. The same page says the period is individual, often from about eight months toward two years, and that it does not switch on overnight. A second AKC article puts a defiant phase from 5 months through 18 months and says some dogs skip it. Quote both. Do not pick the age that makes you feel late or early.",
        "Cornell’s Riney Canine Health Center says the adolescent who challenges a rule is not being willful. The brain is still developing and the hormones are busy. Keep interactions consistent so the dog still knows what earns the walk, the meal, and the greeting. A sit before those things is the example they give. If the sit gets sloppy, you practice the sit. You do not invent a new philosophy in the doorway.",
      ],
      links: [
        { href: "/knowledge/training-the-teenage-golden", label: "Training the teenage Golden" },
        { href: "/library/training-basics", label: "Training basics" },
      ],
    },
    {
      heading: "What to practice, and what to lock",
      paragraphs: [
        "The AKC adolescent page wants the basics practiced several times a week, paid with whatever the dog actually likes, including a sit they offered without being asked. Leave it and drop it are the self-control pieces. The recall article is the cue that becomes dangerous when it was only ever proofed in the living room. Loose-leash walking gets worse when the dog is stronger and more interested in the other dog. Those are the same skills, in harder rooms.",
        "Management is not a failure of training. A crate the dog already rests in, a baby gate, and a long line outdoors keep an explorer alive while the cue catches up. The AKC says one common mistake is too much freedom too soon. An off-leash trail is not the test you give a dog whose recall just got creative.",
      ],
      links: [
        { href: "/library/recall", label: "Recall for a Golden who loves everyone" },
        { href: "/library/when-do-goldens-calm-down", label: "When do Goldens calm down?" },
        { href: "/library/drop-it-and-leave-it", label: "Drop it and leave it" },
        { href: "/library/loose-leash-walking", label: "Loose-leash walking" },
      ],
    },
    {
      heading: "Exercise, boredom, and the correction trap",
      paragraphs: [
        "The AKC lists fetch, walks, classes, puzzle toys, and short training as the mental work an adolescent needs. “A tired dog is a good dog” is only half of their sentence. A dog who was run until frantic is an overstimulated dog, and the exercise-by-age article is why a large-breed teenager is not a jogging partner yet. Sniffing and training count.",
        "If you are repeating the cue and then getting angry, the AKC lapse article says that pattern is unfair. One cue, a result the dog understands, and a reward that still matters. Cornell says to break new skills into small steps so the dog can succeed. A Golden who seems stubborn in adolescence is often a Golden whose paycheck got boring and whose rules got fuzzy. Tighten those. Do not add pain.",
      ],
      links: [
        { href: "/library/exercise-by-age", label: "Daily exercise by age" },
        { href: "/library/settle-and-place", label: "Place, settle, and an off switch" },
        {
          href: "/library/golden-retriever-destructive-chewing",
          label: "Golden Retriever chewing everything",
        },
      ],
    },
  ],
};
