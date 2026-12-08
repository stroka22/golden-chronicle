import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const weightLossFeeding: LibraryArticle = {
  slug: "weight-loss-feeding",
  title: "Weight-loss feeding",
  description:
    "How to take weight off a Golden with the food you measure and the body condition you recheck, without a crash diet or a made-up weekly target.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["obesity", "body-condition-score", "how-much-to-feed-an-adult", "exercise-needs"],
  sources: [s.wsavaNutritionFaq, s.wsavaTreats, s.wsavaBcs, s.akcLargeBreed],
  faqs: [
    {
      question: "Can I just feed less of the same food?",
      answer:
        "Sometimes that is the plan, and sometimes the veterinarian wants a different food so the dog still gets a complete diet at a lower calorie count. Do not cut a puppy’s growth food in half, and do not put a growing Golden on an adult “diet” bag from the aisle. Ask before you invent the cut.",
    },
    {
      question: "How fast should the weight come off?",
      answer:
        "This page will not print a percent per week. WSAVA says to adjust the amount and recheck about every two weeks so the dog moves toward an ideal body condition. Too fast is a problem in a puppy and in a senior who has muscle to lose. The clinic sets the rate for this dog.",
    },
    {
      question: "Do walks replace the smaller dinner?",
      answer:
        "No. Movement helps, and a sore or heavy Golden should not be jogged into a deficit. The exercise article is what a sound dog needs. Pain control, if it is prescribed, is for pain. It is not permission to ignore the scale.",
    },
    {
      question: "The whole family feeds him. How does a plan survive that?",
      answer:
        "One measured amount, written down, including treats. WSAVA counts chews, pill foods, and scraps in the treat budget, which should stay at or under about 10 percent of the day’s calories. If two people each think their bite “doesn’t count,” the plan is already over.",
    },
  ],
  sections: [
    {
      heading: "The goal is a score, not a smaller dog in the mirror",
      paragraphs: [
        "The obesity article is why extra weight is a disease in a Golden: joints, cruciate risk, and the simple fact that a missing waist is already the patient. This page is the feeding half. The World Small Animal Veterinary Association’s chart puts ideal at 4 or 5. Ribs you can feel, a waist from above, a tuck from the side. Take a starting photo and a starting weight at the clinic. Memory will insist the dog has always looked like this.",
        "WSAVA’s nutrition FAQ says label amounts are only a start, and that you adjust about every two weeks against body condition. A weight-loss plan is that same loop with a downward aim. It is not a weekend of hunger. A complete diet at a lower calorie level is the usual shape. Which bag, and whether a therapeutic diet belongs in the conversation, is the veterinarian’s.",
      ],
      links: [
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/library/body-condition-score", label: "Body condition score" },
      ],
    },
    {
      heading: "Where the calories actually hide",
      paragraphs: [
        "WSAVA’s treat guide says treats include snacks, chews, supplements, and the food you use to give medicine, and that they should stay at or under 10 percent of daily calories. They should not replace the meal. One generous chew can blow the budget for a dog whose treat allowance is small. Cheese, peanut butter on the pill, and the other dog’s leftover kibble are the usual leaks.",
        "Table scraps are the other leak, and some of them are not just calories. The poisons article is grapes, xylitol, onions, and the rest. A plain green bean you counted is a different object from the fatty plate. Write the treat calories into the day’s total or stop pretending the dinner cup is the whole diet.",
      ],
      links: [
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
      ],
    },
    {
      heading: "Who should not be on a homemade cut",
      paragraphs: [
        "Puppies. A large-breed growth food and a lean body, yes. A crash diet, no. The puppy-food article is the label. Seniors who are losing muscle need the senior feeding article and an exam, not a smaller bowl by default. A dog who is suddenly heavy, or suddenly ravenous, needs a medical check before a diet. Hypothyroidism is one of several reasons a Golden’s weight can change. The thyroid article is why you do not diagnose it from the sofa.",
        "Recheck. If the ribs are not easier to feel after the interval your clinic named, call. More exercise on sore joints is the wrong next step. The arthritis and pain articles are that dog. Success is a waist that returns, measured, not a supplement.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/hypothyroidism", label: "Hypothyroidism in Golden Retrievers" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/arthritis", label: "Arthritis in dogs" },
      ],
    },
  ],
};
