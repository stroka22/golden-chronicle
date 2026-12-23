import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const counterSurfing: LibraryArticle = {
  slug: "counter-surfing",
  title: "Counter surfing and stealing food",
  description:
    "Why a Golden who steals from the counter is paid for it, and how management and a trade beat a chase through the house.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["drop-it-and-leave-it", "common-poisons", "holiday-foods", "resource-guarding"],
  sources: [s.akcStealing, s.akcDropIt],
  faqs: [
    {
      question: "If I yell, will he learn the counter is wrong?",
      answer:
        "Yelling after he already has the food usually arrives as attention, or as a cue to run. The AKC drop-it guidance says chasing a dog who has something is a game, and it raises the chance they swallow it. Clear the counter. Trade if it is safe. Do not turn the sandwich into a race.",
    },
    {
      question: "Is a Golden tall enough that “just this once” matters?",
      answer:
        "Yes. One success teaches the next check of the counter. The food has to be gone when nobody is watching, not only when you are standing there. A dog who is honest under your eye and a thief when you leave the room has learned exactly that.",
    },
    {
      question: "What if he growls when I take it?",
      answer:
        "Stop and get help. The AKC says not to practice trades with a dog who already guards objects. Stiffness or a growl is the resource-guarding article, not a manners drill.",
    },
    {
      question: "Can I leave a decoy on the counter to catch him?",
      answer:
        "A trap that startles or hurts is a good way to make the kitchen scary and a poor way to teach a leave-it. The leave-it article is the skill. The setup is an empty counter and a dog who is paid for four feet on the floor while you cook.",
    },
  ],
  sections: [
    {
      heading: "The counter is a vending machine until it isn’t",
      paragraphs: [
        "A Golden is tall, food-motivated, and built to pick things up. A stick of butter at nose height is not a moral test. It is a paycheck. The American Kennel Club’s stealing guidance, and its drop-it page, agree on the chase: running after the dog makes the theft a game and makes swallowing more likely. If you only notice once the food is in the mouth, you are late for prevention and on time for a trade.",
        "Prevention is the larger half. Food lives in the oven drawer, the fridge, or a latched cabinet, not on the cutting board while you answer the door. The puppy-proofing article is the same idea for a shorter dog. A full-grown Golden simply reaches higher. Guests who set a plate on the coffee table have joined the training plan whether they meant to or not.",
      ],
      links: [
        { href: "/library/puppy-proofing", label: "Puppy-proofing a house for a Golden" },
        { href: "/library/holiday-foods", label: "Holiday foods" },
      ],
    },
    {
      heading: "Four feet on the floor gets paid",
      paragraphs: [
        "While you cook, the dog can be on a mat, behind a gate, or on a leash if the mat is still a rumor. The settle article is that mat. Pay the dog for staying there with a portion of their own dinner, so the kitchen predicts food that is legal. The AKC leave-it and drop-it lessons are the skills for the moment something does fall. Teach them with boring toys before you need them for a rib roast.",
        "If something safe is already stolen and the dog is not guarding, trade. A handful of kibble tossed away from you buys the object back without a pry. If the object is chocolate, xylitol gum, grapes, or medicine, the poisons article is the phone call, and you still do not stick a hand into a closed mouth. If the dog stiffens, you are in the guarding article and you stop.",
      ],
      links: [
        { href: "/library/settle-and-place", label: "Place, settle, and an off switch" },
        { href: "/library/drop-it-and-leave-it", label: "Drop it and leave it" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
        { href: "/library/resource-guarding", label: "Resource guarding" },
      ],
    },
    {
      heading: "Adolescents and visitors",
      paragraphs: [
        "The teenage stretch is when a dog who never jumped the counter discovers they can. The adolescent article is why you do not answer that with a harsher correction and a still-available sandwich. Management first, then the mat, then the leave-it. A dog who is hungry because dinner was late will shop harder. Feed on time.",
        "Tell guests the rule in one sentence before they sit down. A Golden who succeeds with one person will check that person again. The children article matters because a toddler’s snack on a low table is a counter a Golden does not even have to rear up for.",
      ],
      links: [
        { href: "/library/adolescent-regression", label: "Adolescent regression" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
      ],
    },
  ],
};
