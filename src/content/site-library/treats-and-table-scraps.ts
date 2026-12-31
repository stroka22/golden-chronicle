import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const treatsAndTableScraps: LibraryArticle = {
  slug: "treats-and-table-scraps",
  title: "Treats and table scraps",
  description:
    "Why WSAVA counts chews, pill foods, and scraps in the day’s calories, and which “just a bite” foods are not a bite.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["how-much-to-feed-an-adult", "obesity", "holiday-foods", "common-poisons"],
  sources: [s.wsavaTreats, s.wsavaNutritionFaq, s.aspcaFoods],
  faqs: [
    {
      question: "How many treats are allowed?",
      answer:
        "WSAVA says treats should make up no more than about 10 percent of the day’s calories, and less is the habit they want. That includes chews, supplements, and the food you hide a pill in. It is not 10 percent on top of a full dinner plus whatever fell off the plate. Ask the clinic for this dog’s calorie need. A chart for an average dog is only a start.",
    },
    {
      question: "Can I use the dog’s kibble as the treat?",
      answer:
        "Yes. That is the cleanest way to stay inside the measured day. Take the training pieces out of the meal instead of adding them. The dog still gets paid. The bowl is just smaller.",
    },
    {
      question: "Are bones and antlers fine if they are natural?",
      answer:
        "WSAVA says cooked and raw bones can cause serious damage, and that very hard chews such as antlers and hooves, and chews with sharp edges, should be avoided. A natural label is not a safety test. Supervise anything you do offer, and skip it if you would not want it in pieces in a stomach.",
    },
    {
      question: "Which people-foods are not negotiable?",
      answer:
        "WSAVA’s unsafe list includes chocolate, macadamia nuts, onions and the rest of that family, grapes and raisins, xylitol, alcohol, raw yeast dough, and caffeinated drinks. The ASPCA page behind the poisons article is the longer version. There is no safe number of grapes on that page.",
    },
  ],
  sections: [
    {
      heading: "A treat is any food that is not the meal",
      paragraphs: [
        "The World Small Animal Veterinary Association defines treats as anything given besides a complete and balanced diet: snacks, chews, supplements, and the food used to give medicine, whether you bought it or cooked it. They can pay for training and they can unbalance the diet or add weight. The rule on the treat guide is that they stay at or under about 10 percent of daily calories and never replace the meal. WSAVA’s nutrition FAQ says the same thing in slightly softer words: no more than about 10 percent.",
        "Commercial treats do not always print the calories. WSAVA says to ask the manufacturer if the label is silent. Human foods have calorie lists, and one ounce of cheese or one chew can be the whole day’s treat budget for some dogs. This page will not print a Golden’s allowance. Weights differ, and WSAVA says the table is for an average adult in ideal condition. Your clinic can do the arithmetic for this dog.",
      ],
      links: [
        { href: "/library/can-golden-retrievers-eat-bananas", label: "Can Golden Retrievers eat bananas?" },
        { href: "/library/can-golden-retrievers-eat-peanut-butter", label: "Can Golden Retrievers eat peanut butter?" },
        { href: "/library/how-much-to-feed-an-adult", label: "How much to feed an adult Golden" },
        { href: "/library/body-condition-score", label: "Body condition score" },
        { href: "/library/golden-retriever-wont-eat-dry-food", label: "Golden Retriever won’t eat dry food" },
        { href: "/library/best-treats-for-golden-retrievers", label: "Best treats for Golden Retrievers" },
      ],
    },
    {
      heading: "The plate is not a second bowl",
      paragraphs: [
        "WSAVA says human food and table scraps can be unhealthy and can be dangerous. Fatty scraps are how a festive night becomes vomiting and a painful belly. The holiday-foods article is that meal. The poisons article is the foods that are urgent even in a small amount. A carrot or a piece of plain cooked meat that you counted is a treat. The rest of the plate, delivered because the dog looked sad, is how the 10 percent disappears.",
        "Begging is trained by success. If the rule is “no scraps,” it has to be everyone’s rule, including guests. The children article is the supervision. A Golden will shop the smallest person in the room.",
      ],
      links: [
        { href: "/library/holiday-foods", label: "Holiday foods" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
      ],
    },
    {
      heading: "Chews, and the dog who is already on a prescription diet",
      paragraphs: [
        "WSAVA says the wrong treat can mean obesity, a broken tooth, an obstruction, or worse. Bones are called out specifically. So are raw animal treats, because of pathogens. If the dog is on a food your veterinarian prescribed, a grocery chew can undo the point of the diet. Ask before you add one. The raw article is the pathogen half. The dental article is why a hard chew is not a substitute for brushing.",
        "Training still needs a paycheck. Use the dog’s own food, or a treat the clinic has already approved, in pieces small enough that ten of them are still inside the budget. A tired dog who was paid in cheese is not a well-trained dog. They are a heavier one.",
      ],
      links: [
        { href: "/library/raw-diets", label: "Raw diets" },
        { href: "/library/dental-care", label: "Dental care for Golden Retrievers" },
        { href: "/library/weight-loss-feeding", label: "Weight-loss feeding" },
      ],
    },
  ],
};
