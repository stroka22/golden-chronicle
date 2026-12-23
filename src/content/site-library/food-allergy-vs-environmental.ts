import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const foodAllergyVsEnvironmental: LibraryArticle = {
  slug: "food-allergy-vs-environmental",
  title: "Food allergy and environmental allergy",
  description:
    "Why itchy skin does not tell you which allergy it is, and what a food trial has to look like before anyone calls the diet the answer.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["allergies-and-itchy-skin", "ear-infections", "pyoderma", "grain-free-diets-and-dcm"],
  sources: [s.akcEars, s.merckPyoderma],
  faqs: [
    {
      question: "Can I tell food allergy from environmental allergy by the season?",
      answer:
        "Not reliably. An itch that is only in pollen season suggests the environment, and an itch that is identical in January and July can be food, fleas, or an environmental allergy to something indoors. The AKC notes that the ear is often the first or only sign of a food or environmental allergy. The calendar is a clue. The exam and the trial are the test.",
    },
    {
      question: "Is grain-free the food trial?",
      answer:
        "No. Grain-free is a marketing category, and it is tangled up in the heart question in the DCM article. A food trial is the diet your veterinarian names, for as long as they say, with no other foods. A new bag you picked because it looked limited is not that trial.",
    },
    {
      question: "What has to be excluded for the trial to count?",
      answer:
        "Treats, flavored chews, table scraps, flavored medicines, and the other dog’s bowl. The allergy article already says this. If the dog still gets a biscuit, you did not test the diet. You tested a diet plus a biscuit.",
    },
    {
      question: "If the food trial fails, was it a waste?",
      answer:
        "A strict trial that does not help is information. It pushes the plan toward environmental allergy, infection, parasites, or a different food, which is a conversation with the clinic, not a reason to start five proteins in a month. Merck lists both food allergy and atopic dermatitis among the triggers of skin infection. You can have infection on top of either.",
    },
  ],
  sections: [
    {
      heading: "Same itch, different homework",
      paragraphs: [
        "Food allergy and environmental allergy, the atopic disease people mean by pollen and dust, both make a Golden scratch, lick paws, and grow infected ears. The allergy article is the full picture, including why you cannot sort the causes by looking at a bald spot. This page is only the fork: a diet question and an environment question are not answered by the same bag.",
        "The AKC’s ear guidance is the detail that keeps families in the wrong lane. In a lot of dogs the ear is the first or only sign of either allergy. A dog who “just has dirty ears” may be a dog whose skin is inflamed in the one place you can smell. Treating the ear forever without asking which allergy, or whether it is an allergy, is how a year disappears.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
      ],
    },
    {
      heading: "The food trial is a rule, not a shopping trip",
      paragraphs: [
        "A trial only means something if it is the food the veterinarian specifies, for the length they specify, with nothing else edible. That includes the pill pocket, the toothpaste flavor, and the piece of cheese around a heartworm tablet. Ask for a way to give medicine that does not break the trial. Hydrolyzed diets and novel-protein diets are tools they may name. This page will not choose one.",
        "Grain-free is not a synonym for hypoallergenic. The DCM article is why a casual switch to a boutique grain-free food can add a heart question you did not have. Mention both problems if you are about to change foods for an itch.",
      ],
      links: [
        { href: "/library/grain-free-diets-and-dcm", label: "Grain-free diets and dilated cardiomyopathy" },
        { href: "/library/switching-dog-food", label: "Switching foods" },
      ],
    },
    {
      heading: "The environment is not solved by a different kibble",
      paragraphs: [
        "If the trial was strict and the itch remains, the next step is not another grocery brand. It may be flea control you thought you did not need, a referral to a dermatologist, or a medicine that reduces itch while the environment is sorted. Merck lists flea allergy, atopic dermatitis, and food allergy together as triggers of pyoderma, which is why the skin infection keeps returning until the trigger is named. The pyoderma article is that loop.",
        "Wiping paws after a walk and washing bedding are reasonable habits. They are not a diagnosis. Ask what success looks like in weeks, and what should make you call sooner. An itch that wakes the dog is not a personality.",
      ],
      links: [
        { href: "/library/pyoderma", label: "Pyoderma and skin infections" },
        { href: "/library/flea-and-tick-prevention", label: "Flea and tick prevention" },
        { href: "/library/hot-spots", label: "Hot spots" },
      ],
    },
  ],
};
