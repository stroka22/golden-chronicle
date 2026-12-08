import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const howMuchToFeedAnAdult: LibraryArticle = {
  slug: "how-much-to-feed-an-adult",
  title: "How much to feed an adult Golden",
  description:
    "Why the bag chart is a starting range, why WSAVA says individual dogs can sit well above or below it, and how body condition decides the cup.",
  stage: "adult",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["feeding-by-life-stage", "body-condition-score", "obesity", "treats-and-table-scraps"],
  sources: [s.wsavaNutritionFaq, s.akcLargeBreed, s.wsavaBcs],
  faqs: [
    {
      question: "How many cups does an adult Golden get?",
      answer:
        "This page will not print a number. WSAVA’s nutrition FAQ says label amounts are a starting point for an average dog at a given weight, and that individual dogs can vary up to 50 percent above or below that start. The adjustment is body condition, rechecked about every two weeks at first, not a breed chart.",
    },
    {
      question: "The bag says more than my dog seems to need. Who is wrong?",
      answer:
        "Neither, until you look at the dog. If you cannot feel ribs and there is no waist, the bag is too generous for this Golden. If the ribs are sharp and the waist is extreme, it is too little. The body-condition article is the hand check. The coat hides both mistakes.",
    },
    {
      question: "Do treats count?",
      answer:
        "Yes. WSAVA says treats, including chews and the food you use to give a pill, should stay at or under about 10 percent of the day’s calories, and they should not replace the meal. Subtract them from the measured food or the total creeps up.",
    },
    {
      question: "One meal or two?",
      answer:
        "Two measured meals suit most adult Goldens and avoid one very large feeding. The bloat article explains why a single huge meal is on Cornell’s list of factors that may raise risk. Ask your veterinarian if this dog is an exception.",
    },
  ],
  sections: [
    {
      heading: "Start from the label, then leave it",
      paragraphs: [
        "The World Small Animal Veterinary Association’s nutrition FAQ says feeding-chart amounts are based on expected calories for an average pet at a certain weight. They are a start. The same page says individual dogs can need as much as 50 percent more or 50 percent less, and that you adjust about every two weeks until the dog holds an ideal body condition. A Golden who hikes and a Golden who naps through the same job title are not the average dog on the bag.",
        "Weigh the food, or at least use the same cup the same way, leveled. “A scoop” changes when a different person pours it. Write the amount down. The feeding calculator on this site is arithmetic from the bag you already bought. It is not a diagnosis of this dog’s portion.",
      ],
      links: [
        { href: "/tools/feeding-calculator", label: "Feeding calculator" },
        { href: "/library/body-condition-score", label: "Body condition score" },
      ],
    },
    {
      heading: "What changes the amount",
      paragraphs: [
        "Activity, whether the dog is spayed or neutered, the weather, and a quiet month after an injury. The AKC large-breed care article links extra weight with musculoskeletal problems and other health risks. You do not need a breed obesity percentage to act. If the ribs disappear, reduce the measured food a little, trade some treats for play, and ask the clinic to rule out a medical reason before you decide the dog is spoiled.",
        "Table scraps are unmeasured fat and salt. A bite of plain cooked meat you counted is different from the plate going into the bowl. The treats article is that distinction. Begging is a training problem on top of a calorie problem. Everyone in the house follows one rule or the dog shops the easiest person.",
      ],
      links: [
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/library/spay-and-neuter-timing", label: "Spay and neuter timing" },
      ],
    },
    {
      heading: "When the amount is a medical question",
      paragraphs: [
        "A dog who is suddenly ravenous, or who is leaving food, or who is losing weight while eating the same cup, needs an exam. Those changes are not a cue to keep topping the bowl. The senior feeding article is the older dog whose scale weight stays the same while muscle leaves. The weight-loss article is the dog who is already heavy and needs a plan, not a weekend of smaller dinners you invent.",
        "Two meals, a measured cup, and a rib check twice a month will do more than any brand comparison this page refuses to make.",
      ],
      links: [
        { href: "/library/feeding-a-senior", label: "Feeding a senior Golden" },
        { href: "/library/weight-loss-feeding", label: "Weight-loss feeding" },
        { href: "/library/meal-size-and-bowls", label: "Meal size and bowls" },
      ],
    },
  ],
};
