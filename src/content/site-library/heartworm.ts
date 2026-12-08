import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const heartworm: LibraryArticle = {
  slug: "heartworm",
  title: "Heartworm disease",
  description:
    "Why the American Heartworm Society wants prevention all year, in every state, and why a “natural” product is not a preventive.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["flea-and-tick-prevention", "tick-season", "choosing-a-veterinarian", "core-vaccines"],
  sources: [s.ahsHeartworm],
  faqs: [
    {
      question: "Do we only need prevention in summer?",
      answer:
        "The American Heartworm Society recommends year-round prevention. Preventives work by clearing infections a mosquito delivered in the past month or longer, so a missed month is a gap, not a pause you can make up by starting when the weather turns warm. Give the product on time.",
    },
    {
      question: "We live where winters are cold. Are we exempt?",
      answer:
        "No. The Society says dogs have been diagnosed in every U.S. state, and that any place with mosquitoes, even a few, can have heartworm. Indoor dogs are not a separate category on that page. Mosquitoes come inside.",
    },
    {
      question: "Can I use a natural preventive?",
      answer:
        "The Society says there is no such thing as a natural heartworm preventive. Reducing mosquito exposure is useful and is not a substitute. Preventives are prescription products. Your veterinarian chooses the one that fits this dog and the other parasites in your area.",
    },
    {
      question: "What if the dog is already infected?",
      answer:
        "Treatment, the Society says, can be costly and difficult, with multiple veterinary visits and months of exercise restriction. That plan is not something to start from a webpage, and prevention is not the same drug conversation as treatment. If a test comes back positive, follow the clinic. Do not give extra doses of a preventive because you are worried.",
    },
  ],
  sections: [
    {
      heading: "A mosquito disease with a monthly bill",
      paragraphs: [
        "The American Heartworm Society’s owner page is short on purpose. Heartworm is spread by mosquitoes. Dogs have been diagnosed in every U.S. state. The Society estimates that more than a million dogs in the United States have heartworm disease, and it says the disease can be fatal. Cats and ferrets can be infected too. Those are the stakes. The rest of the page is how not to join the estimate.",
        "Preventives come as monthly chews, topical products, or an injection given every 6 or 12 months. They are available only by prescription. They work by treating heartworms that infected the pet within the past month or longer. That is why a dose has to land on time, every time, including in January. Skipping the cold months and restarting in May leaves the infections from the last warm bites untreated.",
      ],
    },
    {
      heading: "One product is not every parasite",
      paragraphs: [
        "The Society says some preventives cover only heartworm. Some add intestinal parasites. Some also cover fleas, ticks, and mites. Veterinarians know which parasites are common where they practice, so the choice is a conversation, not a shelf you browse. This page will not name a brand. The flea-and-tick article is the coat half of the same visit. The tick-season article is why “we will start when we see one” is late.",
        "A new puppy, a newly adopted adult, and a dog who missed several months are not the same prescription. Testing before you start, or before you restart, is the clinic’s call. Do not use a product left over from another pet, and do not use a dog product on a cat. Ask what to do if you are late by a few days. Write the answer on the calendar you will actually look at.",
      ],
      links: [
        { href: "/library/flea-and-tick-prevention", label: "Flea and tick prevention" },
        { href: "/library/tick-season", label: "Tick season and year-round prevention" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
    {
      heading: "What prevention is not",
      paragraphs: [
        "It is not a guarantee you can skip the annual test your veterinarian wants. It is not a reason to ignore a cough, a dog who tires on a walk they used to finish, or a belly that looks different. Those signs have many causes, including ones that are not heartworm. They are still a visit. The Society’s point about treatment is the one to remember if you are tempted to “see how he does” after a missed box of pills: treatment means restricted exercise for months. Prevention is the cheaper, kinder routine.",
        "Mosquito control around the yard is the extra the Society allows: fewer bites, still not a preventive. There is no herbal version that replaces the prescription. If cost is the obstacle, say so at the clinic. An injection schedule or a different product may fit the household better than a chew that gets forgotten. The core-vaccine article is the other standing plan. Heartworm sits beside it, not inside it.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for Golden Retrievers" },
      ],
    },
  ],
};
