import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const taurineAndPulses: LibraryArticle = {
  slug: "taurine-and-pulses",
  title: "Taurine, pulses, and diet-associated DCM",
  description:
    "What the FDA and Tufts have said about pulses and taurine in the dilated-cardiomyopathy investigation, and what a Golden owner should not add on a hunch.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grain-free-diets-and-dcm", "feeding-by-life-stage", "subvalvular-aortic-stenosis", "supplements"],
  sources: [s.fdaDcm, s.fdaDcmQa, s.tuftsDcm],
  faqs: [
    {
      question: "Is diet-associated DCM a taurine deficiency?",
      answer:
        "Tufts veterinary nutrition, in the June 2026 update already used on the DCM article, says a taurine deficiency does not appear to be the main explanation. Do not add a taurine supplement because a comment said that was the mechanism. If a cardiologist wants a taurine level, they will order it.",
    },
    {
      question: "What is a pulse?",
      answer:
        "The FDA’s investigation describes legume seeds, also called pulses, such as peas and lentils, often high on the ingredient list of diets in the reports. Tufts names peas, lentils, chickpeas, and beans, and says some grain-inclusive diets are in that pattern too. “Grain-free” on the front of the bag is not the ingredient list.",
    },
    {
      question: "Did the FDA prove these foods cause heart disease?",
      answer:
        "No. On December 23, 2022, the FDA said adverse-event counts do not by themselves prove a causal link, and that it would not issue another public update until it had meaningful new science. The DCM article has the report counts and the limits. This page does not add a new number.",
    },
    {
      question: "Should I throw out every bag with peas?",
      answer:
        "Not from this page. You can see whether pulses or potatoes sit high on a label. You cannot see, from the bag, whether that recipe was tied to a case. If a cardiologist has diagnosed DCM and discussed a diet change, follow that plan. If the dog is well, talk with your veterinarian. Do not let a headline override a kidney diet or a food trial already in place.",
    },
  ],
  sections: [
    {
      heading: "The investigation was about an ingredient pattern",
      paragraphs: [
        "The grain-free article is the full FDA record this site uses. The short version, for this search, is the agency’s own description: reports of dilated cardiomyopathy in dogs eating certain foods, many labeled grain-free, many with peas, lentils, other pulses, or potatoes high in the ingredient list. The FDA said from the start that the possible link looked complex. In 2022 it said the counts are a signal, not proof of cause, and it stopped routine public updates pending new science.",
        "Tufts’ June 2026 summary says the disease appears linked to diets high in pulses, including some foods that contain grain, that it does not appear to be caused by the absence of grain, and that taurine deficiency does not appear to be the main explanation. The way those ingredients might injure a heart, Tufts says, has not been identified.",
      ],
      links: [
        { href: "/library/grain-free-diets-and-dcm", label: "Grain-free diets and DCM" },
        { href: "/library/subvalvular-aortic-stenosis", label: "Subvalvular aortic stenosis" },
      ],
    },
    {
      heading: "Do not treat a theory with a bottle",
      paragraphs: [
        "A taurine capsule is not an echocardiogram. Tufts says diet-associated DCM can slowly improve if the diet is changed, especially when it is caught early, and that it remains potentially deadly. That is a statement about dogs under veterinary care. It is not instructions to swap bags tonight and skip the cardiologist.",
        "The supplements article is the general rule: do not add a product to outrun a headline. If your veterinarian measures taurine and prescribes it, follow that. A Golden who is coughing, fainting, or tiring on a walk that used to be easy needs an exam, not a new powder.",
      ],
      links: [
        { href: "/library/supplements", label: "Supplements: what not to add" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
      ],
    },
    {
      heading: "How to read the bag",
      paragraphs: [
        "Look at the ingredient panel, not the front. Peas, lentils, chickpeas, beans, and potatoes in their many forms, sitting high, are the pattern the FDA and Tufts describe. A food with grain in the name can still be built on pulses. A food with rice is not automatically the right food. The FDA has not published a shopping ban this site will treat as a list.",
        "Puppies still have the growth question, which is separate. The large-breed food article does not depend on this investigation. Write down what you feed, brand and variety and dates, in case anyone ever has to report a problem. Your veterinarian decides whether a report is appropriate.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden by life stage" },
      ],
    },
  ],
};
