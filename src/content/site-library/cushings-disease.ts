import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const cushingsDisease: LibraryArticle = {
  slug: "cushings-disease",
  title: "Cushing’s disease",
  description:
    "What Merck says causes excess cortisol in dogs, including long-term steroid drugs, and why this page will not invent a symptom checklist.",
  stage: "adult",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["addisons-disease", "excessive-drinking", "senior-bloodwork", "senior-golden-care"],
  sources: [s.merckAdrenal],
  faqs: [
    {
      question: "What is Cushing’s disease?",
      answer:
        "Merck calls it hyperadrenocorticism, a common endocrine disease in adult and aged dogs. The signs come from a chronic excess of cortisol. This page will not print a symptom list the owner text does not spell out. If your dog is drinking more, losing hair, or looking different through the belly, that is a veterinary visit, not a self-diagnosis.",
    },
    {
      question: "What causes it?",
      answer:
        "Merck says the most common cause, 85 to 90 percent of cases, is a pituitary tumor that drives the adrenal glands. Less often, 10 to 15 percent, a tumor is in the adrenal glands themselves. Long-term corticosteroid drugs, used for inflammation or immune disease, can also cause the signs. That is a reason not to give leftover steroids because a dog seems itchy or stiff.",
    },
    {
      question: "Is this the opposite of Addison’s?",
      answer:
        "They are both adrenal-hormone problems, in opposite directions. Addison’s, on the same Merck page, is a deficiency. Cushing’s is an excess. You cannot tell them apart from thirst or a bad week. The Addison’s article is the deficiency. The tests are the clinic’s.",
    },
    {
      question: "Can I treat it with a supplement?",
      answer:
        "No. Diagnosis and any drug belong to the veterinarian who has examined this dog. This page will not name a medicine or a dose. Do not stop a prescribed steroid on your own either. Ask how to taper if they say a taper belongs.",
    },
  ],
  sections: [
    {
      heading: "Excess cortisol, three ways",
      paragraphs: [
        "Merck’s owner page on adrenal disorders describes Cushing’s disease as common in adult and older dogs. The signs result from too much cortisol over time. The same page gives the split owners ask for: a pituitary tumor in most cases, an adrenal tumor in a minority, and long-term corticosteroid drugs as a third route that can mimic the disease. Those percentages describe the mechanisms Merck reports. They are not a Golden-only rate, and the page does not put Golden Retrievers on a special list.",
        "A drug the dog has been taking for months is part of the history. Bring the bottle. Itching, a bad back, or an immune problem may be why the steroid was started. Stopping it overnight can be its own emergency. Ask before you change anything.",
      ],
      links: [
        { href: "/library/addisons-disease", label: "Addison’s disease" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
      ],
    },
    {
      heading: "Do not diagnose from a search",
      paragraphs: [
        "People arrive at this word because a dog is thirsty, hungry, pot-bellied, or losing coat. Those are reasons to call. They are also reasons other diseases exist, including the kidney article’s early thirst and the thyroid article’s coat. Merck’s page, as read for this article, states the cause and the hormone. It does not hand an owner a checklist to confirm at home. The bloodwork article is how to ask what test would actually change the plan.",
        "If the dog is weak, vomiting, or collapsed, that is the same urgent car ride as any other collapse. Cushing’s is not the assumption you make on the way. Addison’s crisis, bloat, and heatstroke live in that same hour.",
      ],
      links: [
        { href: "/library/excessive-drinking", label: "When a Golden drinks too much" },
        { href: "/library/kidney-disease", label: "Kidney disease in older Goldens" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
      ],
    },
    {
      heading: "Questions for the visit",
      paragraphs: [
        "What are you testing, and what would an abnormal result change. Could the medicine he is already on explain this. What should I watch after we start or stop anything. How will we know it is helping. Write the answers. A Cushing’s label from a forum is not one of them.",
        "Weight, muscle, and drinking still get mentioned even if the tests are pending. The senior-care article is the week around the diagnosis. Comfort and a measured body matter while you wait for a name.",
      ],
      links: [
        { href: "/library/senior-bloodwork", label: "Senior bloodwork, questions to ask" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
  ],
};
