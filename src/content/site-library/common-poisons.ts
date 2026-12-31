import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const commonPoisons: LibraryArticle = {
  slug: "common-poisons",
  title: "Chocolate, xylitol, and other poisons",
  description:
    "The people-foods the ASPCA says to treat as urgent, the household hazards the AVMA names, and the phone numbers to call before anyone induces vomiting.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["holiday-foods", "puppy-proofing", "bloat-and-gdv", "vomiting-and-diarrhea"],
  sources: [s.aspcaFoods, s.avmaHousehold, s.avmaFirstAid],
  faqs: [
    {
      question: "How much chocolate is too much?",
      answer:
        "This page will not print a dose. The ASPCA says chocolate, coffee, and caffeine contain methylxanthines, and that darker chocolate carries more of them than white chocolate. Call with the type, the amount, and the dog’s weight. Do not wait for tremors to decide it counted.",
    },
    {
      question: "Are grapes a myth?",
      answer:
        "The ASPCA says grapes and raisins can injure kidneys, that tartaric acid is the suspected toxic component, and that there is no safe number on that page. One grape is a call, not a calculation.",
    },
    {
      question: "What is xylitol, in ordinary language?",
      answer:
        "A sweetener. The ASPCA says it can cause low blood sugar and potentially liver damage, and it names gum, candy, baked goods, and some toothpaste among the places it hides. The holiday-foods article adds nut butters and the label words birch sugar, wood sugar, and birch bark extract. A purse on the floor is a dispenser.",
    },
    {
      question: "Should I make the dog vomit?",
      answer:
        "Only if a veterinarian or a poison line tells you to. The AVMA first-aid brochure lists the ASPCA Animal Poison Control Center at 888-426-4435 and the Pet Poison Helpline at 855-764-7661. A fee may apply. Some substances do more harm on the way back up. Yeast dough is one reason not to improvise.",
    },
  ],
  sections: [
    {
      heading: "The foods that are not a treat",
      paragraphs: [
        "The holiday-foods article is the seasonal version of this list. The list itself is year-round, and the ASPCA’s people-foods page is the source. Chocolate, coffee, and caffeine can cause vomiting, diarrhea, panting, thirst, urination, hyperactivity, an abnormal heart rhythm, tremors, and seizures. Grapes and raisins can damage kidneys. Xylitol can drop blood sugar and, the ASPCA says, liver damage can follow within 12 to 24 hours and can affect clotting. Onions, garlic, and chives can irritate the gut and damage red blood cells. Alcohol is on the list. So are macadamia nuts. So is salt in large amounts.",
        "Yeast dough is the one that overlaps the bloat article. The ASPCA says dough can rise in the stomach, produce alcohol, and become a painful bloat that may twist. That is not a “wait and see if he burps” food. The bloat article is the retching and the swollen abdomen. If you are looking at both a rising belly and a dog who just ate raw dough, go.",
      ],
      links: [
        { href: "/library/holiday-foods", label: "Holiday foods" },
        { href: "/library/grape-toxicity", label: "Grape and raisin toxicity" },
        { href: "/library/can-golden-retrievers-eat-peanut-butter", label: "Can Golden Retrievers eat peanut butter?" },
        { href: "/library/golden-retriever-pooping-blood", label: "Golden Retriever pooping blood: red versus black stool" },
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
      ],
    },
    {
      heading: "The house, not only the kitchen",
      paragraphs: [
        "The AVMA’s household-hazards brochure is the other half, and the puppy-proofing article already walks a new house through it. Medicines, including human pain tablets, are a common poisoning. Cleaners, nicotine in any form, mothballs, and liquid potpourri are on that brochure’s list. Concentrated essential oils can harm pets. The brochure tells owners to ask a veterinarian before using a product that contains them. Ribbons, tinsel, and other small objects can need surgery if they are swallowed. Plants the holiday article names from the same family of warnings include lilies, poinsettias, holly, and mistletoe.",
        "A Golden will inventory a counter, a guest’s bag, and a trash can with equal professionalism. The proofing article is the locks and the cords. This page is what you do after the inventory succeeds. Note the product name and about how much is missing. Bring the package.",
      ],
      links: [
        { href: "/library/puppy-proofing", label: "Puppy-proofing a house for a Golden" },
      ],
    },
    {
      heading: "Call first",
      paragraphs: [
        "Your veterinarian or an emergency clinic if the dog is already in trouble. The AVMA first-aid brochure lists the ASPCA Animal Poison Control Center at 888-426-4435 and the Pet Poison Helpline at 855-764-7661, and it notes that a fee may apply. Have the package, the approximate amount, and the dog’s weight. Do not start hydrogen peroxide, milk, or a home remedy. Do not give a human pain tablet because the dog seems uncomfortable. Several of those drugs are a second poisoning.",
        "Then close the loop. The trash gets a lid. The gum leaves the open purse. The xylitol peanut butter leaves the shelf you can reach while cooking, because a retriever can reach it too. The vomiting article is what “he seems off” looks like an hour later, and which of those signs skip the wait. A dog who is collapsed, seizuring, or retching with a hard abdomen does not pause for a phone tree. The hospital comes first. You can call poison control from the parking lot.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
        { href: "/library/epilepsy-and-seizures", label: "Epilepsy and seizures" },
      ],
    },
  ],
};
