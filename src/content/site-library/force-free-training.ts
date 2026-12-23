import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const forceFreeTraining: LibraryArticle = {
  slug: "force-free-training",
  title: "Force-free training, what the words mean",
  description:
    "AVSAB’s 2021 statement in plain language: reward-based training for ordinary skills and for unwanted behavior, and no evidence that aversives are required.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["training-basics", "jumping", "barking", "when-to-hire-a-trainer"],
  sources: [s.avsabHumaneTraining, s.avsabPuppySocialization],
  faqs: [
    {
      question: "What does force-free mean here?",
      answer:
        "This site uses it the way AVSAB’s 2021 position statement describes humane training: reward-based methods for ordinary skills and for unwanted behavior. Food, play, praise, and petting. The statement says there is no evidence aversive methods are necessary. It is not a brand, and it is not permission to skip management.",
    },
    {
      question: "Does that include prong collars and shock?",
      answer:
        "Those are aversives. AVSAB says they are not necessary for the training it is talking about, and the socialization statement cites an association between punishment and dominance-style training and more behavior problems, not fewer. A Golden who already wants to be near you does not need pain to learn a sit.",
    },
    {
      question: "Is saying no allowed?",
      answer:
        "Yes. Ending the game, taking away the chance, and asking for a different behavior are not the same as a correction that hurts or frightens. Management — a gate, a leash, a crate that is not a punishment — is part of the plan. The jumping article is the version for greetings.",
    },
    {
      question: "What if reward training is not working?",
      answer:
        "Look at the setup before you look for a harsher tool. Too much distance, too much distraction, pain, or fear. The hire-a-trainer article is when to get help. For anxiety and aggression, AVSAB says the plan includes management, behavior modification, and sometimes medication. That is a veterinarian, not a bigger correction.",
    },
  ],
  sections: [
    {
      heading: "The statement, not the slogan",
      paragraphs: [
        "“Force-free” is a crowded phrase. The document this page uses is the American Veterinary Society of Animal Behavior’s 2021 position statement on humane dog training. It says reward-based methods should be used for teaching ordinary skills and for changing unwanted behavior, and that there is no evidence aversive methods are necessary. The puppy socialization statement adds that class and home training should use food, play, praise, and petting, and that punishment-based and dominance-style methods are associated with more problems.",
        "That is the bar for a Golden class, a board-and-train ad, and a friend who says the dog needs a firmer hand. Ask what they do when the dog is wrong. If the answer is pain, fear, or a tool that delivers either, it is not the method these statements describe.",
      ],
      links: [
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/library/puppy-classes", label: "Puppy classes" },
      ],
    },
    {
      heading: "What you still have to do",
      paragraphs: [
        "Reward-based is not permissive. You arrange the house so the dog cannot practice the thing you do not want, and you pay the thing you do. A gate at the door. A leash. Dinner used as training pay. The settle article is a mat that predicts rest. The barking article is a quiet hello that earns the door. None of that requires a yank.",
        "Short sessions. Quit while the dog can still take food. An overtired Golden will not learn a new cue, which is the nap article. Force is a poor substitute for a dog who needed a sleep.",
      ],
      links: [
        { href: "/library/settle-and-place", label: "Settle and place" },
        { href: "/library/jumping", label: "Jumping on people" },
        { href: "/library/barking", label: "Barking at the door" },
      ],
    },
    {
      heading: "When the words get misused",
      paragraphs: [
        "A trainer can say force-free and still frighten a dog. Watch a session. The dog should be able to leave, to eat, and to try again. A shut-down dog who is “obedient” because he is afraid has not learned the skill you think he has. AVSAB’s concern with aversives includes that stress.",
        "Fear, aggression, and separation panic are not a weekend board-and-train. The hire-a-trainer article is the split between a manners class and a veterinary behaviorist. Medication, if it belongs, is the veterinarian’s. A method label does not replace that referral.",
      ],
      links: [
        { href: "/library/when-to-hire-a-trainer", label: "When to hire a trainer" },
        { href: "/library/separation-anxiety", label: "Separation anxiety" },
      ],
    },
  ],
};
