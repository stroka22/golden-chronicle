import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const weightRecords: LibraryArticle = {
  slug: "weight-records",
  title: "Weight trends to show your vet",
  description:
    "Why a written weight and a rib check beat a single number, and what change should move the appointment up.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["body-condition-score", "obesity", "feeding-by-life-stage", "senior-golden-care"],
  sources: [s.wsavaBcs, s.akcStandard],
  faqs: [
    {
      question: "How often should I weigh a Golden?",
      answer:
        "Often enough that you would notice a change before the next vaccine visit. At the clinic every time you go, and at home if you have a scale you trust. Write the date and the number. A trend is the point. One weigh-in after a big drink is not.",
    },
    {
      question: "What else besides the number?",
      answer:
        "The rib and waist check in the body-condition article. You should feel the ribs with a light pass, see a waist from above, and see the abdomen rise from the side. A Golden’s coat hides fat and can hide muscle loss. Hands, or a veterinarian parting the fur, are the other half of the scale.",
    },
    {
      question: "He is inside the standard’s pounds. Is that healthy?",
      answer:
        "The AKC standard lists males at 65 to 75 pounds and females at 55 to 65, and many pets fall outside it. Those are show ideals, not a medical clearance. A dog at 70 pounds can still be overfat or under-muscled. Feel the ribs. Do not use the standard as a target to feed toward.",
    },
    {
      question: "When is a change urgent?",
      answer:
        "Weight loss with more drinking, vomiting, a poor appetite, or a dog who is ravenous and still thinning. The kidney, drinking, and senior-feeding articles are those calls. A slow creep upward is the obesity article, still worth an earlier visit, not an emergency tonight.",
    },
  ],
  sections: [
    {
      heading: "A notebook is enough",
      paragraphs: [
        "Bring a list, not a vibe. Date, weight, and a word about the ribs: easy to feel, hard to feel, or bony. The body-condition article is how to make that word honest. WSAVA’s body-condition charts are the pictures clinics use. You do not need a special app. You need the same scale, or the clinic’s scale, more than once.",
        "Puppies change fast. Weigh them when you are at the veterinarian and write it down so a “he looks big” argument has a number. Adults and seniors change slowly, which is why a yearly memory is a poor instrument. The senior-care article says a stable number can hide muscle loss if fat replaces it. Feel the ribs anyway.",
      ],
      links: [
        { href: "/library/body-condition-score", label: "Body condition score" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "What the list is for",
      paragraphs: [
        "Show it when you ask whether to change food, whether a limp might be load, or whether thirst and a dropping weight belong together. The obesity article is the upward trend. The feeding article is how treats and meals share the day. Do not start a diet from the notebook alone if the dog is losing weight without trying. That loss is a medical question.",
        "The AKC weight bands are in the size article. Use them to know the dog is large. Use the ribs to know whether this large dog is lean. A number inside the band with no waist is not a success.",
      ],
      links: [
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/library/how-big-do-goldens-get", label: "How big do Golden Retrievers get?" },
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden by life stage" },
      ],
    },
    {
      heading: "Bring it to the wellness visit",
      paragraphs: [
        "The wellness article says the visit is a comparison. A weight list is the comparison. Mention appetite, water, and whether the stairs got harder in the same season the number moved. One fact at a time is how slow disease gets noticed.",
        "If you change food, write the date next to the weights so a drop or a gain has a cause you can see. Do not add a supplement because the line moved. Ask what the line means.",
      ],
      links: [
        { href: "/library/wellness-visit-checklist", label: "How to use a wellness visit" },
        { href: "/library/excessive-drinking", label: "When a Golden drinks too much" },
      ],
    },
  ],
};
