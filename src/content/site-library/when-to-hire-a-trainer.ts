import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whenToHireATrainer: LibraryArticle = {
  slug: "when-to-hire-a-trainer",
  title: "When to hire a trainer",
  description:
    "A manners class is ordinary. A growl, a bite, or a plan that is getting harsh is a different call, including a veterinarian.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["force-free-training", "puppy-classes", "are-goldens-aggressive", "separation-anxiety"],
  sources: [s.avsabHumaneTraining, s.dacvbWhat, s.akcLeashAggression],
  faqs: [
    {
      question: "Do I need a trainer for a normal puppy?",
      answer:
        "A class is worth it even if you are doing fine. The puppy-class article is when AVSAB says class can start. A person who can see your leash will catch the mistake you cannot see. You do not need a crisis to book that.",
    },
    {
      question: "When is a class not enough?",
      answer:
        "If the dog has growled, snapped, or bitten, if you are afraid of the next walk or the next child, or if panic starts when you leave. The AKC’s leash article says to get a professional in those cases: a behavior consultant, a trainer experienced with aggression, or a veterinary behaviorist. There is no single plan. Also call your veterinarian if the behavior is new. Pain changes the threshold.",
    },
    {
      question: "Who is a veterinary behaviorist?",
      answer:
        "The American College of Veterinary Behaviorists describes a Diplomate as a veterinarian who can look for a medical cause and build a behavior plan, including medication when it belongs. Not every state has one. Many will consult with your local veterinarian. A trainer is not a substitute after a bite toward a person.",
    },
    {
      question: "What if the trainer wants a shock collar?",
      answer:
        "That is not the method AVSAB’s humane-training statement says is necessary. The force-free article is that statement. You can leave. A board-and-train that will not let you watch is a reason to leave before you drop the dog off.",
    },
  ],
  sections: [
    {
      heading: "Two different hires",
      paragraphs: [
        "Most Golden owners need a manners teacher: sit, leash, recall, a puppy class, a refresher when the teenage months get rude. That hire is ordinary and early. The puppy-class and training-basics articles are the syllabus. Waiting until the dog is stronger does not make the class easier.",
        "The second hire is for a problem that is already unsafe or already misery: bites, lunging you cannot interrupt, destruction and panic when you leave, a dog who is afraid of ordinary life. That hire starts with a veterinarian, because pain, illness, and medication belong in the story before a training plan does.",
      ],
      links: [
        { href: "/library/puppy-classes", label: "Puppy classes" },
        { href: "/library/training-basics", label: "Training basics" },
      ],
    },
    {
      heading: "What to ask before you pay",
      paragraphs: [
        "What methods do you use when the dog gets it wrong. May I watch. What do you do if the dog is afraid. Will you work with my veterinarian. A clear answer that matches AVSAB’s reward-based statement is the one this site points to. A vague answer about “balance” or “leadership” is a reason to ask specifically about prongs, shock, and alpha rolls.",
        "The AKC, on the leash-reactivity page this site already uses, says there is no single plan for every aggressive or reactive dog, and it names a behavior consultant, an experienced trainer, or a veterinary behaviorist. Match the person to the problem. A puppy-kindergarten teacher may be the wrong sole plan after a bite.",
      ],
      links: [
        { href: "/library/force-free-training", label: "Force-free training, what the words mean" },
        { href: "/library/leash-reactivity", label: "Reactivity on walks" },
      ],
    },
    {
      heading: "While you are waiting for the appointment",
      paragraphs: [
        "Make the world smaller. Leash, gates, no greetings with strange dogs, children and the dog together only with an adult right there. The children article is that rule after a growl. Do not “socialize it out” at the dog park. Do not add a harsher tool because the appointment is two weeks away.",
        "If you are angry enough that the training is getting harsh, stop and say so when you call. That is a reason for help, not a confession to hide. A Golden can learn. The week you are in does not have to be the method.",
      ],
      links: [
        { href: "/library/are-goldens-aggressive", label: "Are Golden Retrievers aggressive?" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
        { href: "/library/separation-anxiety", label: "Separation anxiety" },
      ],
    },
  ],
};
