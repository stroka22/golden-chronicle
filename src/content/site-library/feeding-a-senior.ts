import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const feedingASenior: LibraryArticle = {
  slug: "feeding-a-senior",
  title: "Feeding a senior Golden",
  description:
    "Why a bag that says senior is not a plan, and which appetite changes in an older Golden belong to the veterinarian.",
  stage: "senior",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["feeding-by-life-stage", "senior-golden-care", "dental-care", "obesity"],
  sources: [s.akcLargeBreed, s.aahaSeniorCare, s.wsavaBcs, s.avmaDental],
  faqs: [
    {
      question: "Should every older Golden switch to a senior food?",
      answer:
        "No. A food marketed as senior is not automatically right. Some older dogs need fewer calories because they move less. Others need more, or a different texture, because the mouth hurts or a disease has cut appetite. Your veterinarian looks at this dog. The bag does not.",
    },
    {
      question: "The scale has not changed. Are we fine?",
      answer:
        "Not by itself. Muscle can leave the thighs while fat stays through the middle and the number holds still. Feel the ribs and look at the waist, the same WSAVA check as in a young dog. Mention a changing shape even when the weight looks loyal.",
    },
    {
      question: "He is leaving kibble. Can I pour gravy on it?",
      answer:
        "Call first. Eating less, drinking more, or a previously reliable dog who asks to go out at night can be pain, dental disease, organ disease, or cognitive change. Gravy hides the clue and adds calories you did not measure. A warm water rinse is a texture help only after the clinic has said the mouth is the issue.",
    },
    {
      question: "Is a raised bowl required?",
      answer:
        "Only if a veterinarian has suggested it for this dog. The bloat article notes that a raised bowl is on Cornell’s list of factors that may raise GDV risk. Comfort and that risk are a conversation, not a default for every gray muzzle.",
    },
  ],
  sections: [
    {
      heading: "Senior is not a recipe",
      paragraphs: [
        "The life-stage feeding guide already says the useful part. Some older Goldens need fewer calories. Some need more. A stable weight can hide muscle loss. Smaller meals can be easier. A homemade or raw diet is not a retirement gift you start from an article. The AAHA senior-care guidelines are why the visit matters more with age: pain, cognition, and organ disease show up as behavior and appetite before they show up as a drama.",
        "Keep the body-condition habit. Ribs you can feel with a light pass, a waist from above, an abdomen that tucks from the side. The coat gets thicker in memory than on the dog. Part it. Weigh the dog at visits and write the number next to a one-line note about stairs and appetite.",
      ],
      links: [
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden Retriever by life stage" },
        { href: "/library/body-condition-score", label: "Body condition score" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "The mouth is part of the meal",
      paragraphs: [
        "The American Veterinary Medical Association notes that periodontal disease is the most common dental condition in pets and that much of the damage sits below the gumline. Dropping food, chewing on one side, or a dog who wants the meal and then walks away can be a painful mouth. Softening food forever without an exam leaves the pain in place. The dental article is the appointment. Anesthesia in an older dog is a risk-and-benefit talk with the clinic, not a reason to skip a needed mouth forever.",
        "If the veterinarian says a softer texture is appropriate while you wait, use what they name. Do not swap in a raw diet, a grain-free experiment, or a pile of table fat because the kibble is unpopular. The raw article and the DCM article are different problems. Neither one is a senior shortcut.",
      ],
      links: [
        { href: "/library/dental-care", label: "Dental care for Golden Retrievers" },
        { href: "/library/raw-diets", label: "Raw diets" },
        { href: "/library/grain-free-diets-and-dcm", label: "Grain-free diets and dilated cardiomyopathy" },
      ],
    },
    {
      heading: "Appetite changes that should not wait",
      paragraphs: [
        "Eating less, drinking more, vomiting, or a dog who is ravenous and still losing weight gets a call. So does a dog who seems confused about the bowl, which can overlap the cognitive-dysfunction article. Pain that makes standing to eat hard is the pain-signs list. Do not add a second dinner to “keep his strength up” until someone has looked.",
        "Treats still count. A senior who moves less has less room for cheese. The weight-loss article is the heavy dog. A thin senior is the opposite problem and still a clinic visit, not a buffet.",
      ],
      links: [
        { href: "/library/cognitive-dysfunction", label: "Canine cognitive dysfunction" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/weight-loss-feeding", label: "Weight-loss feeding" },
      ],
    },
  ],
};
