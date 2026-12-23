import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const dropItAndLeaveIt: LibraryArticle = {
  slug: "drop-it-and-leave-it",
  title: "Drop it and leave it",
  description:
    "Why the AKC treats drop it as a trade and leave it as a refusal, and when a stiff dog over a stolen object is a guarding problem instead.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["resource-guarding", "common-poisons", "counter-surfing", "training-basics"],
  sources: [s.akcDropIt, s.akcLeaveIt, s.akcStealing],
  faqs: [
    {
      question: "What is the difference?",
      answer:
        "Leave it means do not take it. Drop it means it is already in the mouth, and it comes out. The AKC teaches them as different skills. A dog who will ignore a treat on the floor may still need a separate trade for the sock they already grabbed.",
    },
    {
      question: "Should I pry the mouth open?",
      answer:
        "No. The AKC drop-it method is a trade: a better payoff for releasing, and, during practice, the toy comes back so the dog learns that giving it up is not the end of the game. Prying, chasing, and yelling teach the dog to swallow or to run. Chasing is a game to a retriever.",
    },
    {
      question: "What if the dog growls when I reach?",
      answer:
        "Stop the exercise. The AKC says not to practice trading with a dog who already guards objects, and to get a trainer or a behavior professional. Stiffening, a hard stare, or a growl is the resource-guarding article. Do not “win” that moment.",
    },
    {
      question: "Will they get the chocolate back if I trade?",
      answer:
        "No. During practice you return a boring toy so the cue stays worth doing. The AKC is explicit that you do not give back medication, chocolate, or anything dangerous. In that moment the trade is a handful of food tossed away from the object, and then the object is gone. Practice the game with safe toys before you need it on the sidewalk.",
    },
  ],
  sections: [
    {
      heading: "Leave it: the thing stays where it is",
      paragraphs: [
        "The American Kennel Club’s leave-it lesson starts with a treat in a closed fist. The dog paws and noses. The instant they stop, you mark and then open the hand with a take-it cue. The point is that backing off is what earns the food. When that is easy, the treat moves to an open palm, then to the floor under your hand, then under a foot, on a leash so a miss is not a snack. The reward comes from your other hand, and it should be better than the thing on the floor. Dropped medication is never the prize.",
        "The AKC’s aim is a dog who looks to you before eating off the ground, because you will not always see the hazard first. That is a long project for a Golden who was bred to pick things up. Short sessions, a leash outdoors, and a higher-value paycheck than the leaf, the goose dropping, or the sidewalk chicken bone.",
      ],
      links: [
        { href: "/library/golden-retriever-eating-rocks", label: "Golden Retriever eating rocks" },
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
      ],
    },
    {
      heading: "Drop it: a trade, not a robbery",
      paragraphs: [
        "The AKC drop-it page starts with a low-value toy, a few seconds of play, and a high-value treat at the nose. When the toy falls, you mark and pay. While the dog eats, the toy goes behind your back, then it comes out again. After the dog will drop for the sight of the treat, you add the words. Later the words come first and the treat follows. If the dog races you back to the toy, toss the treat a few feet away so you are not in a snatch contest.",
        "Give the toy back during practice. That is what makes the cue a double bonus instead of a loss. Do not give back the dangerous item in real life. And do not chase. The AKC notes that chase is fun, so it makes the next theft more likely, and it raises the chance the dog swallows the object. A retriever who is pursued with a sock has won the game they wanted.",
      ],
      links: [
        { href: "/library/counter-surfing", label: "Counter surfing and stealing food" },
      ],
    },
    {
      heading: "When the object is not a game",
      paragraphs: [
        "If the dog already stiffens, freezes, or growls over a stolen thing, the AKC says to consult a trainer or a behavior professional before you drill drop it. The resource-guarding article is that dog. A trade that goes well with a boring toy can go badly with a bone. Do not find out in the kitchen with a child nearby.",
        "The cue is lifesaving when it is boring and fluent: medication on the floor, a grape, a rib bone at a picnic. Practice on toys until the drop is cheerful. Then practice on items you do not mind losing, on a leash. The holiday and poisons articles are the objects you hope you never need the cue for, and the reason you teach it anyway.",
      ],
      links: [
        { href: "/library/resource-guarding", label: "Resource guarding" },
        { href: "/library/holiday-foods", label: "Holiday foods" },
        { href: "/library/adolescent-regression", label: "Adolescent regression" },
      ],
    },
  ],
};
