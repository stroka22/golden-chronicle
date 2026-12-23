import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const settleAndPlace: LibraryArticle = {
  slug: "settle-and-place",
  title: "Place, settle, and an off switch",
  description:
    "Why Merck treats a mat cue as a way to lower arousal, and how to teach a Golden to rest there before you need it in a storm or a kitchen.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["noise-fear", "alone-time", "training-basics", "counter-surfing"],
  sources: [s.merckBehavior, s.akcAdolescent, s.akcCrate],
  faqs: [
    {
      question: "Is place the same as a down-stay?",
      answer:
        "A down-stay is a position you release. Place, in the way this page uses it, is a spot the dog goes to and relaxes on, often a mat or a bed. Merck describes learning to relax on cue on a mat as a skill that helps a dog manage fear and arousal. The position matters less than the dog actually settling.",
    },
    {
      question: "How long should they stay?",
      answer:
        "This page will not invent a minute ladder. Start with a duration the dog can do while still relaxed, pay it, and stop before they pop up and rehearse failure. A Golden who can lie on a mat for a calm minute in the kitchen is more useful than a dog who did ten minutes once and then decided the mat was a trap.",
    },
    {
      question: "Can I use the crate instead of a mat?",
      answer:
        "Yes, if the crate is already a rest place. The AKC adolescent page keeps the crate in the picture so a growing dog has a spot that prevents trouble. The alone-time article is how that spot stays safe. A crate you only use when you are frustrated is not a settle cue.",
    },
    {
      question: "He will not settle when guests arrive. Is the cue broken?",
      answer:
        "The cue was probably never practiced with guests. Add the harder room last. Use a leash or a gate so the greeting is not the rehearsal. The noise article is the same idea: the safe place is built on a quiet day.",
    },
  ],
  sections: [
    {
      heading: "An off switch is a skill, not a mood",
      paragraphs: [
        "Golden Retrievers are often willing to keep going after the people are done. Fetch, guests, and a kitchen full of food all raise arousal. The Merck Veterinary Manual, in its guidance on fears and phobias, says learning to relax on cue on a mat or bed helps a dog manage that arousal. The same idea is useful on an ordinary Tuesday. A dog who can go to a spot and soften is a dog you can cook beside, and a dog you can move before a storm instead of during one.",
        "Pick one mat or bed and leave it where you actually need it. A mat that lives in a closet is not a cue. Guide the dog on, mark the moment they lie down or simply stay, and pay. Release them before they leave on their own. The AKC’s crate guidance is the same kindness in a box: the place predicts rest and something good, not only your absence.",
      ],
      links: [
        { href: "/library/golden-retriever-puts-paw-on-me", label: "Why does my Golden Retriever put a paw on me?" },
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/library/alone-time", label: "Alone-time training" },
      ],
    },
    {
      heading: "Where you will actually use it",
      paragraphs: [
        "In the kitchen, the mat is how counter surfing becomes a paid down instead of a heist. At the door, it is a place to wait while people come in, which is the jumping article’s problem from the other direction. During a predictable noise, Merck wants the dog in the safe haven before the sound starts. The noise article is that plan. You cannot install the mat emotionally in the first thirty seconds of thunder.",
        "The AKC adolescent page keeps a crate available even after house training is done, because a confident teenager will get into things the puppy did not. Settle is the daytime version of that management. It is not a substitute for exercise. A dog who has not moved will not relax on a mat because you said a word. The exercise article is the other half.",
      ],
      links: [
        { href: "/library/counter-surfing", label: "Counter surfing and stealing food" },
        { href: "/library/jumping", label: "Jumping on people" },
        { href: "/library/noise-fear", label: "Fear of thunderstorms and fireworks" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "What not to add",
      paragraphs: [
        "Do not drag a panicking dog onto the mat and hold them there. That is closer to the flooding Merck says not to do than to a relax cue. If the dog will not settle, lower the difficulty: a quieter room, a leash, a shorter stay, a better paycheck. End while it is still easy.",
        "Do not use the mat as the only place a child is allowed to climb on the dog. The children article is consent and supervision. A settle spot that gets pounced on is a spot the dog will avoid, or defend. Pay the dog for going there, and let them be done when you release them.",
      ],
      links: [
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
        { href: "/library/dog-and-new-baby", label: "A Golden and a new baby" },
      ],
    },
  ],
};
