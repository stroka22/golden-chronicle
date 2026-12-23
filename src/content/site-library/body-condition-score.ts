import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const bodyConditionScore: LibraryArticle = {
  slug: "body-condition-score",
  title: "Body condition score, how to feel the ribs",
  description:
    "How to use the WSAVA 9-point chart on a Golden, whose coat hides both a lean dog and a heavy one.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["obesity", "how-much-to-feed-an-adult", "feeding-by-life-stage", "weight-loss-feeding"],
  sources: [s.wsavaBcs, s.wsavaNutritionFaq],
  faqs: [
    {
      question: "What number is ideal?",
      answer:
        "On the WSAVA 9-point dog chart, 4 and 5 are ideal. At 5, ribs are palpable without excess fat, a waist shows from above behind the ribs, and the abdomen tucks from the side. At 4 the ribs are easier to feel and the waist is obvious. A Golden’s coat makes both look rounder than they are.",
    },
    {
      question: "How do I feel the ribs through the coat?",
      answer:
        "Part the fur over the ribcage and use a light pass of your fingers, the way you would feel the bones on the back of your hand. You should not have to press through a pad of fat. If you are guessing from a photo taken in the yard, you are guessing. Hands, or a veterinarian parting the coat, are the measurement.",
    },
    {
      question: "When is the dog overweight?",
      answer:
        "Scores 6 through 9 run from overweight to obese. Ribs get harder to feel, the waist fades, and at the heavy end the abdomen can distend. This page will not assign your dog a number from a sentence. The clinic can, with the dog on the table. The obesity article is why the number is medicine.",
    },
    {
      question: "How often should I check?",
      answer:
        "WSAVA’s nutrition FAQ says to adjust the food about every two weeks at first until the dog holds an ideal condition, then keep watching. A monthly photo from the side, in even light, plus a rib check, beats memory. The coat changes. Memory is a poor scale.",
    },
  ],
  sections: [
    {
      heading: "Three views, one dog",
      paragraphs: [
        "The World Small Animal Veterinary Association’s body condition chart is a 9-point scale, not a vibe. Ideal is 4 or 5. Feel the ribs. Look down at the waist behind the ribs. Look from the side for an abdominal tuck. Do all three. A Golden can look plush from across the room and be lean under the fur, or look “athletic” in a winter coat and be a 7 when you actually touch the ribs.",
        "Scores climb as fat cover increases. By the heavy end, ribs are difficult or impossible to feel without pressure, the waist is gone, and fat sits over the lower back and the base of the tail. You do not need every line memorized to know that a missing waist is a veterinary conversation.",
      ],
      links: [
        { href: "/library/obesity", label: "Obesity as a disease" },
      ],
    },
    {
      heading: "Use it to change the food, not to scold the dog",
      paragraphs: [
        "WSAVA’s nutrition FAQ says label amounts are a starting point and that individual dogs can sit up to 50 percent above or below that start. Recheck about every two weeks while you are changing the amount. Hold the food steady once the ribs and the waist are where you and the clinic want them. Treats are part of the total. The adult feeding article is the cup. The treats article is the 10 percent ceiling.",
        "Puppies get the same hands and a different goal. A growing Golden should be lean, not a barrel, and not so thin that growth stalls. The large-breed puppy food article is why you do not “feed him up” to look sturdy. Extra calories during growth are the orthopedic problem, not the solution.",
      ],
      links: [
        { href: "/library/how-much-to-feed-an-adult", label: "How much to feed an adult Golden" },
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
      ],
    },
    {
      heading: "When the score is not the whole story",
      paragraphs: [
        "A senior can keep the same weight and lose muscle. Feel the thighs as well as the ribs, and say so at the visit. A dog who is losing condition while eating the usual amount is not a dog you put on a diet. Call. A dog who is heavy and sore needs the weight-loss plan the clinic writes, not a weekend of hunger you improvise.",
        "Bring a side photo if the dog is an angel at the clinic and a sofa at home. The chart is only useful if someone honest uses it.",
      ],
      links: [
        { href: "/library/feeding-a-senior", label: "Feeding a senior Golden" },
        { href: "/library/weight-loss-feeding", label: "Weight-loss feeding" },
      ],
    },
  ],
};
