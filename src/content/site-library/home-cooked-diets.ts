import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const homeCookedDiets: LibraryArticle = {
  slug: "home-cooked-diets",
  title: "Home-cooked diets",
  description:
    "Why a homemade Golden diet belongs with a board-certified veterinary nutritionist, and why this page will not print a recipe.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["raw-diets", "feeding-by-life-stage", "large-breed-puppy-food", "supplements"],
  sources: [s.avmaRaw, s.fdaRaw],
  faqs: [
    {
      question: "Can I cook for my Golden from a blog recipe?",
      answer:
        "Not as the whole diet. The raw-diet article on this site already says the person who can formulate a homemade diet is a board-certified veterinary nutritionist, and that the usual result of that consult is a cooked recipe, not a dare. A recipe that is mostly chicken, rice, and a vitamin you guessed at is not that consult.",
    },
    {
      question: "Is home-cooked safer than raw?",
      answer:
        "Cooking addresses a different problem than balance. The AVMA discourages raw and undercooked animal-source protein because of pathogens, which the raw article explains. A cooked diet can still be missing nutrients or overloaded with them. Safe from bacteria is not the same as complete.",
    },
    {
      question: "What about puppies?",
      answer:
        "A growing large-breed puppy is the wrong place to experiment. The puppy-food article is why extra calcium and fast growth are joint questions. If a veterinarian wants a home-cooked plan for a puppy, it comes from a nutritionist who formulates for growth, not from a scaled-down adult stew.",
    },
    {
      question: "Can I add supplements to fix a homemade bowl?",
      answer:
        "Only the ones the nutritionist put in the recipe, in the amounts they named. The supplements article is why stacking powders on your own is not a correction. Do not add taurine, calcium, or a “balancer” because a comment said the recipe was close.",
    },
  ],
  sections: [
    {
      heading: "A recipe is a formulation, or it is a guess",
      paragraphs: [
        "Owners cook for Goldens because a bag worried them, a dog itched, or they want to see the ingredients. Those are fair motives. They do not make a kitchen scale into a nutrition service. This site’s raw-diet page sends homemade feeding to a board-certified veterinary nutritionist, and it notes that the usual product of that visit is a cooked recipe. This page will not compete with that person by printing ingredients.",
        "The AVMA’s concern with raw diets is pathogens in undercooked animal protein, for the dog and for the people in the house. The FDA page used on the raw article is the same warning. If you cook, you still handle meat as food safety requires. Cooking does not answer whether the bowl meets a dog’s nutrient targets.",
      ],
      links: [
        { href: "/library/raw-diets", label: "Raw diets, what is and is not known" },
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden by life stage" },
      ],
    },
    {
      heading: "Who formulates, and who should not",
      paragraphs: [
        "Ask your veterinarian for a referral to a board-certified veterinary nutritionist. Bring the dog’s weight, the diagnosis if there is one, and every supplement already in the bowl. A general “Golden recipe” does not know about kidney disease, a heart plan, a food trial, or a puppy’s growth plates.",
        "If the dog is well and eating a complete commercial diet you and your veterinarian are happy with, you do not need to cook to be a good owner. Home-cooked is a project with a reason. It is not a moral upgrade.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/kidney-disease", label: "Kidney disease in older Goldens" },
        { href: "/library/grain-free-diets-and-dcm", label: "Grain-free diets and DCM" },
      ],
    },
    {
      heading: "If you are already cooking",
      paragraphs: [
        "Write the recipe down, including amounts, and take it to the nutritionist or your veterinarian before you call it the diet. Do not rotate proteins every week and call that balance. Do not feed the stew and a full bowl of kibble unless someone has counted both. Treats still count, which is the treats article.",
        "Vomiting, weight loss, a dull coat, or a growing puppy who looks wrong on the ribs is a call, not a new oil. Stop and get the bowl reviewed. A dog who has been “fine for years” on an unbalanced recipe can still be accumulating a deficiency you cannot see.",
      ],
      links: [
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
        { href: "/library/supplements", label: "Supplements: what not to add" },
        { href: "/library/body-condition-score", label: "Body condition score" },
      ],
    },
  ],
};
