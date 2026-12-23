import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const holidayFoods: LibraryArticle = {
  slug: "holiday-foods",
  title: "Holiday foods that are dangerous for dogs",
  description:
    "What the ASPCA and the AVMA say to keep off a Golden’s menu at Thanksgiving, Christmas, and Halloween, and what to do if something is already eaten.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["goldens-and-children", "winter-paws", "bloat-and-gdv", "feeding-by-life-stage"],
  sources: [s.aspcaFoods, s.avmaHousehold, s.akcHumanFoods, s.avmaFirstAid],
  faqs: [
    {
      question: "How much chocolate is too much?",
      answer:
        "This page will not print a dose. The ASPCA says methylxanthines in chocolate and caffeine can cause vomiting, diarrhea, panting, thirst, a racing heart, tremors, seizures, and death, and that darker chocolate and baking chocolate are more dangerous than white chocolate. If your dog ate chocolate, call your veterinarian or a poison-control line and tell them the type and the amount. Do not wait for a chart to decide.",
    },
    {
      question: "Are grapes and raisins a real problem, or an old warning?",
      answer:
        "The ASPCA still lists them. It says tartaric acid is speculated to be the toxic piece, and that grapes and raisins can lead to kidney damage. The AKC adds that it is hard to predict which dog will be affected or how many it takes, and that raisins hide in bread, trail mix, and cookies. Call even if the dog looks normal.",
    },
    {
      question: "What is xylitol, and where is it hiding?",
      answer:
        "It is a sweetener in some gum, candy, baked goods, toothpaste, and other products. The ASPCA says it can drop a dog’s blood sugar and can damage the liver, with vomiting, lethargy, and loss of coordination that can progress to seizures. Liver injury can show up within 12 to 24 hours. The AKC notes it may also be labeled birch sugar, wood sugar, or birch bark extract. Read the label. Treat any suspected ingestion as urgent.",
    },
    {
      question: "Who do I call?",
      answer:
        "Your veterinarian or an emergency clinic first if the dog is in trouble. The AVMA’s first-aid brochure lists the ASPCA Animal Poison Control Center at 888-426-4435 and the Pet Poison Helpline at 855-764-7661. A fee may apply. Have the package, the approximate amount, and the dog’s weight ready. Do not induce vomiting unless a veterinarian tells you to.",
    },
  ],
  sections: [
    {
      heading: "The plate is the hazard",
      paragraphs: [
        "A Golden Retriever will attend a holiday more carefully than most of the guests, usually from under the table. The AVMA’s household-hazards brochure treats that interest as a medical problem, not a charming one. Guests who slip scraps, fatty and spicy food, and cooked bones are on its holiday list. Rich food can cause vomiting, diarrhea, and pancreatitis. Cooked poultry bones can splinter. Chocolate and xylitol-sweetened candy are named as Halloween hazards. The brochure also flags decorations: ribbons and tinsel that can require surgery if swallowed, plants such as lilies, poinsettias, holly, and mistletoe, and Christmas-tree water that has sat with preservatives or bacteria.",
        "The useful rule is dull. The dog eats the food they always eat. People food stays on people plates, and the plates stay out of reach. Children need the rule in one sentence before the meal, because a grape or a piece of gum is an ordinary kid snack and a veterinary emergency in a dog. The children article is the supervision half.",
      ],
      links: [
        { href: "/library/can-golden-retrievers-eat-bananas", label: "Can Golden Retrievers eat bananas?" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden by life stage" },
        { href: "/gear/christmas-gifts", label: "Best Christmas gifts for Golden Retrievers" },
      ],
    },
    {
      heading: "The foods the ASPCA tells you to treat as urgent",
      paragraphs: [
        "The ASPCA poison-control list is the one to keep. Chocolate, coffee, and caffeine contain methylxanthines. Darker chocolate and cocoa powder carry more of them than white chocolate. Signs can include vomiting, diarrhea, panting, thirst, urination, hyperactivity, an abnormal heart rhythm, tremors, and seizures. Grapes and raisins can injure kidneys. The ASPCA says tartaric acid is the suspected toxic component and that dogs do not process it. There is no safe number of grapes published on that page, so this article will not invent one.",
        "Xylitol is the sweetener that does not look like food. Gum, candy, baked goods, and some toothpaste. The ASPCA says it can cause low blood sugar and potentially liver damage, with vomiting, lethargy, and incoordination that can become seizures. Liver damage can follow within 12 to 24 hours and can affect clotting. The AKC’s foods page adds the label words birch sugar, wood sugar, and birch bark extract, and it lists gum, nut butters, drink mixes, and supplements among the places it hides. Onions, garlic, and chives are on the same ASPCA list: they can irritate the gut and damage red blood cells. Alcohol is there too. So are macadamia nuts, and yeast dough, which the ASPCA says can rise in the stomach, produce alcohol, and become a painful bloat that may twist. Large amounts of salt are on the list as well.",
      ],
    },
    {
      heading: "Fat, bones, and the things that are not “a toxin” and still hurt",
      paragraphs: [
        "The AVMA brochure separates a poison from a bad meal. Fatty scraps can be too much for the gut. Pancreatitis is the word clinics use when that becomes inflammation of the pancreas. You do not diagnose it at the table. Vomiting, a painful belly, or a dog who will not eat after a rich night is a call. Cooked bones are a mechanical injury: splinters in the mouth or the gut. Corn cobs, skewers, and string from a roast are the same category of “this should not be swallowed,” even when the food itself was plain.",
        "A single huge meal is also the wrong shape of dinner for a deep-chested breed. The bloat article explains GDV and why exercise right after a large feeding is on Cornell’s list of factors that may raise risk. Holiday leftovers piled into one bowl are not a kindness. If you want the dog included, a measured portion of their own food, served when the kitchen is calm, is the inclusion.",
      ],
      links: [
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
        { href: "/library/pancreatitis", label: "Pancreatitis" },
      ],
    },
    {
      heading: "If it is already eaten",
      paragraphs: [
        "Note what and about how much, and call. Your veterinarian, an emergency clinic, or a poison line can use the package and the dog’s weight. The AVMA first-aid brochure lists the ASPCA Animal Poison Control Center at 888-426-4435 and the Pet Poison Helpline at 855-764-7661, and it notes that a fee may apply. Do not start hydrogen peroxide, milk, or a home remedy because a comment thread said to. Some foods make vomiting the wrong first move. Let the person on the phone decide.",
        "Then change the room. The trash can gets a lid. The purse with gum goes in a cabinet. The coffee table loses the dish of chocolate. Guests get told, including the ones who think one bite will not matter. A Golden who has succeeded once will check the same spot tomorrow. The winter-paws article covers the driveway chemicals that show up the same week as the cookies. Different poison, same habit: look at what is on the floor before the dog does.",
      ],
      links: [
        { href: "/library/winter-paws", label: "Winter paws, salt, and ice melt" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
      ],
    },
  ],
};
