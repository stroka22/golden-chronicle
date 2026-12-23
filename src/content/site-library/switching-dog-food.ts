import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const switchingDogFood: LibraryArticle = {
  slug: "switching-dog-food",
  title: "Switching foods without an upset stomach",
  description:
    "How to change a Golden’s food over several days, and which stools are a reason to call instead of pushing through.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["feeding-by-life-stage", "puppy-diarrhea", "vomiting-and-diarrhea", "large-breed-puppy-food"],
  sources: [s.akcLargeBreedFood, s.aahaEmergency],
  faqs: [
    {
      question: "Can I switch in one meal?",
      answer:
        "You can, and a sudden swap is a common reason for soft stool. Mix more of the new food into the old over several days so the gut can adjust. If the dog is already sick, do not start a new food as the treatment. Call.",
    },
    {
      question: "How many days is several?",
      answer:
        "This page will not invent a seven-day calendar. Go gradually, and slow down if the stool softens. Your veterinarian can give a schedule for a dog with a sensitive stomach or a prescription diet. A healthy adult who tolerates the mix can move faster than a puppy who just came home.",
    },
    {
      question: "The puppy had soft stool the day we got him. Is that the food?",
      answer:
        "Maybe, and maybe not. Stress, parasites, and parvovirus can look like a diet change. Keep the food the breeder or rescue was feeding until the first veterinary visit unless the clinic says otherwise. The puppy-diarrhea article is the line between a note and an emergency.",
    },
    {
      question: "Should I add pumpkin or a probiotic while we switch?",
      answer:
        "Not as a plan you found online. Some of those additions are reasonable to ask about. None of them fix blood, repeated vomiting, or a dog who will not get up. Do not give a human anti-diarrheal.",
    },
  ],
  sections: [
    {
      heading: "Change the food. Do not surprise the gut.",
      paragraphs: [
        "The life-stage feeding guide says the transition should be gradual, over several days, mixing more of the new food into the old. A sudden swap is a common reason for soft stool. That is the whole method. Start with mostly the old food, then shift the proportion until the bowl is the new food. Keep the total amount appropriate for the dog. A switch is a bad moment to also free-feed or to double the treats.",
        "Use the switch for a reason: the puppy is ready for an adult food because the veterinarian said so, the clinic prescribed a different diet, or the old food is gone and you planned the overlap. Do not rotate brands every month because a review site changed its ranking. The large-breed puppy article is why a growing Golden’s bag is not a casual swap.",
      ],
      links: [
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden Retriever by life stage" },
        { href: "/library/golden-retriever-wont-eat-dry-food", label: "Golden Retriever won’t eat dry food" },
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
      ],
    },
    {
      heading: "Soft stool versus a sick dog",
      paragraphs: [
        "One soft stool in a bright dog who is still eating can be the transition. Note it and slow the mix. Watery diarrhea, blood, repeated vomiting, or a dog who is dull is not a reason to “give it a few more days.” AAHA treats ongoing vomiting or diarrhea as urgent, especially in a puppy or a senior. The vomiting article is that line. The puppy article is parvovirus, which does not care that you bought a better bag.",
        "Bring the names of both foods and about how fast you changed if you go in. A photo of the stool helps more than a color adjective. Do not start a leftover medication.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
        { href: "/library/puppy-diarrhea", label: "Diarrhea in a new Golden puppy" },
      ],
    },
    {
      heading: "Switches that are medical, not cosmetic",
      paragraphs: [
        "A prescription diet, a food trial for itchy skin, and a weight-loss diet are not the same project as a new bag of chicken kibble. A food trial only counts if it is strict: the food the veterinarian named, for as long as they say, with no other treats. The allergy article explains that. A weight-loss food still gets the body-condition check. A senior who stops eating is not a dog you surprise with a new flavor before the exam.",
        "If you must change in a hurry because you ran out, mix whatever overlap you have and keep the next few days boring: no scraps, no new chews, no long car ride if you can help it. Then return to the gradual habit the next time you have a choice.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/weight-loss-feeding", label: "Weight-loss feeding" },
        { href: "/library/feeding-a-senior", label: "Feeding a senior Golden" },
      ],
    },
  ],
};
