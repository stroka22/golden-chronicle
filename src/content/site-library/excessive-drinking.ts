import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const excessiveDrinking: LibraryArticle = {
  slug: "excessive-drinking",
  title: "When a Golden drinks too much",
  description:
    "Why a sudden increase in water is a reason to call, and what Merck lists as an early sign of chronic kidney disease rather than a habit you ration.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["urinary-tract-infections", "senior-bloodwork", "senior-golden-care", "vomiting-and-diarrhea"],
  sources: [s.merckCkd, s.merckUrine],
  faqs: [
    {
      question: "How many bowls a day is too many?",
      answer:
        "This page will not print a number of cups. Dogs differ, and so do weather, food, and exercise. What matters is a change: a dog who empties the bowl more often than his own normal, or who asks to go out with it. Write down what changed and call. Do not ration the water to make the number look better.",
    },
    {
      question: "Is thirst just the heat or the food?",
      answer:
        "It can be. A hot day, a salty meal, or more exercise can raise drinking for a day. If it continues, or it comes with more urine, accidents, vomiting, or weight loss, it is not the weather. Merck’s kidney page says early chronic kidney disease often has no signs until later, and that the early signs are usually drinking and urinating more than usual.",
    },
    {
      question: "Could it be a urinary infection?",
      answer:
        "It can be one of several problems, and you cannot tell from the bowl. Merck’s urinary page says some dogs with infection show very little, especially when another disease is present, and that accidents and frequency belong on the list. The urinary article is why you do not decide it is “just age.” Bring a note. Let the clinic choose the tests.",
    },
    {
      question: "Should I start a kidney diet or a supplement?",
      answer:
        "No. Merck says treatment depends on the stage and the complications, and that it is aimed at comfort and controlling signs. A diet change, if it belongs, is the veterinarian’s. Do not buy a kidney food or fish oil because a list mentioned them. Restricting water is not a treatment.",
    },
  ],
  sections: [
    {
      heading: "A change in the bowl is a sign, not a personality",
      paragraphs: [
        "Golden Retrievers drink sloppily, which makes every bowl look dramatic. The useful comparison is this dog against himself. More trips to the water, a heavier puddle, accidents in a dog who was reliable, or a senior who cannot seem to get enough are reasons to call. The senior-care article already lists drinking more next to appetite and night waking. None of those is “just old age” until someone has looked.",
        "Merck’s owner page on chronic kidney disease says dogs often show no signs until kidney function is greatly decreased, and that the early signs are usually drinking and urinating more than usual. Later signs on that page include vomiting, tiredness, poor appetite, weight loss, dehydration, mouth sores, and diarrhea. You will not see “early” from the kitchen. That is why the increase itself is the appointment.",
      ],
      links: [
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/senior-bloodwork", label: "Senior bloodwork, questions to ask" },
      ],
    },
    {
      heading: "Do not diagnose the cause from the water bill",
      paragraphs: [
        "Thirst and extra urine show up with more than one disease. Merck’s urinary page is the infection route, including dogs who look almost well. The incontinence article is the older dog who leaks. The pancreatitis article mentions diabetes as something a veterinarian watches for after pancreatic disease. This page will not sort those for you. It will say restricting water hides the sign and can make a sick dog worse.",
        "Bring the pattern: how long, any vomit or diarrhea, any weight change, any new medicine or steroid, and whether the urine looks bloody or the dog strains. Ask whether blood and urine tests belong. The wellness article is the habit of saying the thing you were going to skip.",
      ],
      links: [
        { href: "/library/urinary-tract-infections", label: "Urinary tract infections" },
        { href: "/library/senior-incontinence", label: "Leaking in an older Golden" },
        { href: "/library/wellness-visit-checklist", label: "How to use a wellness visit" },
      ],
    },
    {
      heading: "What you do while you wait for the visit",
      paragraphs: [
        "Leave water available. Let the dog out more often so accidents are not the way you measure thirst. Note the bowl if you can do it without turning the house into a laboratory. A video of the dog drinking, and a puddle you would not have seen last month, is enough.",
        "If the dog is vomiting, weak, or not eating, do not wait for a convenient slot. The vomiting article is that urgency. A kidney diet, a phosphorus binder, or a supplement is a plan after tests, not before them. Merck says treatment depends on the stage. You do not know the stage from the bowl.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
        { href: "/library/addisons-disease", label: "Addison’s disease" },
        { href: "/library/kidney-disease", label: "Kidney disease in older Goldens" },
        {
          href: "/library/best-water-fountain-for-golden-retriever",
          label: "Best water fountain for a Golden Retriever",
        },
      ],
    },
  ],
};
