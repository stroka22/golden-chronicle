import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const rawDiets: LibraryArticle = {
  slug: "raw-diets",
  title: "Raw diets, what is and is not known",
  description:
    "Why the AVMA discourages raw and undercooked animal protein for dogs, what an FDA study actually found, and what that evidence does not prove.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["feeding-by-life-stage", "grain-free-diets-and-dcm", "common-poisons", "obesity"],
  sources: [s.avmaRaw, s.fdaRaw],
  faqs: [
    {
      question: "Does the AVMA allow a raw diet if I freeze it?",
      answer:
        "The AVMA discourages feeding any raw or undercooked animal-sourced protein to dogs and cats because of the risk to people and to animals. Freezing is not the step that policy treats as enough. It supports diets processed by methods that reduce or eliminate pathogens, including cooking to a safe temperature and other validated technologies.",
    },
    {
      question: "What did the FDA actually count?",
      answer:
        "In a study of samples bought in 2010 through 2012, the FDA tested 196 commercial raw pet foods. Fifteen were positive for Salmonella and 32 for Listeria monocytogenes. That is one study of products purchased then, not a rate for every raw diet sold now. It is also not zero. The FDA’s concern was the pets eating the food and the people handling it.",
    },
    {
      question: "My dog looks healthy. Does that clear the food?",
      answer:
        "No. The AVMA says apparently healthy dogs and cats can carry these organisms without looking sick and can pass them to other animals and to people, especially the young, the elderly, pregnant people, and anyone immunocompromised. A shiny coat is not a culture result.",
    },
    {
      question: "Is this the same issue as grain-free food and heart disease?",
      answer:
        "No. The grain-free article is about diet and dilated cardiomyopathy. This page is about pathogens in raw animal protein. A cooked grain-free food and a raw diet can both be bad ideas for different reasons. Do not use one article to answer the other.",
    },
  ],
  sections: [
    {
      heading: "What the AVMA says",
      paragraphs: [
        "The American Veterinary Medical Association recognizes that people are interested in raw diets and still discourages feeding raw or undercooked animal-sourced protein to dogs and cats. The list includes meat, poultry, fish, eggs, and milk, from domestic or wild animals. The policy names pathogens reported in peer-reviewed studies and in recalls, including Salmonella, Campylobacter, Clostridium, E. coli, Listeria monocytogenes, and others. Dogs can get sick from contaminated food. People who handle it can get sick too.",
        "The AVMA supports diets processed so that the pathogen risk is reduced or eliminated. Cooking to a safe internal temperature is the traditional method. The policy also allows other scientifically validated technologies. It does not treat “I buy it frozen from a careful brand” as that step. Nursing puppies and their mother’s milk are the exception the footnote carves out, not a homemade raw menu for a grown Golden.",
      ],
    },
    {
      heading: "What a study showed, and what it did not",
      paragraphs: [
        "The FDA Center for Veterinary Medicine screened pet foods and, in the second year, 196 samples of commercial raw dog and cat food. Of those, 15 were positive for Salmonella and 32 for Listeria monocytogenes. In the same report, the other categories they tested, including dry dog food, were rarely positive. The agency said raw food was more likely to be contaminated than the other types in that study, and that owners who feed raw may have a higher risk of Salmonella and Listeria infection. That is the finding. It is not a percentage you can paste onto the bag in your freezer today, and it is not a reason to invent a “most raw food is safe” claim the study does not support.",
        "There is a separate, thinner evidence problem people argue about online: whether a raw diet is nutritionally complete, and whether it changes joints, coat, or cancer risk in Goldens. This page will not borrow those claims. They are not what the AVMA policy or the FDA study established. If you want a homemade diet, the person who can formulate one is a board-certified veterinary nutritionist, and the usual result of that consult is a cooked recipe, not a dare.",
      ],
      links: [
        { href: "/library/grain-free-diets-and-dcm", label: "Grain-free diets and dilated cardiomyopathy" },
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden Retriever by life stage" },
      ],
    },
    {
      heading: "If the household already feeds raw",
      paragraphs: [
        "The AVMA’s advice is not to. If you are going to handle it anyway, the FDA’s page is the hygiene, not a blessing. Wash hands with soap and water for at least 20 seconds after the food, the bowl, and the counter. Clean surfaces, then disinfect them. The FDA publishes a bleach dilution for that second step. Do not thaw meat on the counter. Do not rinse raw meat. The splash spreads bacteria. Keep it away from human food. Refrigerate or throw out what the dog does not eat. Do not let the dog lick your face after the meal.",
        "Children, older adults, pregnant people, and anyone with a weak immune system should not be the ones preparing it. A Golden who eats raw and then greets a baby is a reason to read the new-baby article and to talk to your veterinarian about stopping. The poisons article is a different emergency. This one is the quiet kind that shows up as a human stomach illness days later.",
      ],
      links: [
        { href: "/library/dog-and-new-baby", label: "A Golden and a new baby" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
      ],
    },
  ],
};
