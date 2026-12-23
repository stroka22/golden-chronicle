import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const lymphomaQuestionsForTheOncologist: LibraryArticle = {
  slug: "lymphoma-questions-for-the-oncologist",
  title: "Lymphoma questions to ask",
  description:
    "What to ask after a Golden’s lymphoma diagnosis, without a drug list or a prognosis copied from someone else’s dog.",
  stage: "adult",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["lymphoma", "hemangiosarcoma", "why-cancer", "senior-golden-care"],
  sources: [s.grcaCancer, s.grcaCancerPdf],
  faqs: [
    {
      question: "Should I ask for a protocol by name?",
      answer:
        "Ask what they recommend for this dog and what it is meant to change. This page will not name chemotherapy drugs or a schedule. GRCA’s cancer materials distinguish lymphoma, which starts in lymphocytes, from hemangiosarcoma, which starts in blood-vessel cells. The oncologist’s plan follows the disease they actually found.",
    },
    {
      question: "Can the lifetime study tell us what to do?",
      answer:
        "No. The study follows a closed cohort. It is not a treatment and not a forecast for your dog. The reader’s guide is how to read an update. The oncologist who has the biopsy is the person with a plan.",
    },
    {
      question: "What if we do not treat?",
      answer:
        "That is a fair question. Ask what the disease usually does without treatment, in the terms they will use for this dog, and what comfort care looks like. Do not take a timeline from a comment thread. The hospice article is the comfort conversation when that is the choice.",
    },
    {
      question: "Are swollen nodes always lymphoma?",
      answer:
        "No. Infection and other illness can enlarge nodes. The lymphoma article is why a new lump or a chain of nodes gets seen promptly, and why you do not decide the cell type at home.",
    },
  ],
  sections: [
    {
      heading: "Start with what was found",
      paragraphs: [
        "GRCA’s cancer overview says cancers are named for the cell they start in. Lymphoma starts in lymphocytes. That is a different disease from hemangiosarcoma, and the lymphoma article is the longer distinction. Before you ask about “chemo for Goldens,” ask what the sample showed, where it is, and what stage or type they are using those words for. A plan that is not tied to this dog’s result is a plan for a different patient.",
        "Bring the records. A fine-needle result and a biopsy are not the same sentence. Ask which one they have, and whether they want another test before they recommend treatment. Write it down.",
      ],
      links: [
        { href: "/library/lymphoma", label: "Lymphoma in Golden Retrievers" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
      ],
    },
    {
      heading: "Questions that change the week",
      paragraphs: [
        "What is the goal: a longer remission, a shorter course, or comfort. What should I watch in the first days, and which of those signs means I come back the same day. What happens to appetite, drinking, and energy. Who do I call after hours. What will this cost, asked before you agree, which is the habit of the cost articles and not a price this page will print.",
        "Ask what they do not recommend, and why. A supplement that claims to treat lymphoma is ahead of GRCA’s published caution, on the hemangiosarcoma page, that lifestyle products are not prevention. Treatment claims are the oncologist’s to accept or refuse.",
      ],
      links: [
        { href: "/library/why-cancer", label: "Why do Goldens get cancer?" },
        { href: "/library/first-year-vet-costs", label: "First-year veterinary costs" },
      ],
    },
    {
      heading: "The dog still needs ordinary care",
      paragraphs: [
        "Pain, nausea, and a dog who will not eat are medical, not a character change. Tell the clinic. Do not add a new food, a raw diet, or a stack of supplements on the day of the diagnosis. The senior-care article is the household: rugs, shorter walks, a quiet place. Quality of life is the hospice article when you need that language. It is not a score you calculate alone the first night.",
        "A second opinion is reasonable. Ask for the records in a form the next clinician can read. The goal is a clear plan, not a collection of conflicting drug names from the internet.",
      ],
      links: [
        { href: "/library/hospice-care", label: "Hospice questions" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
  ],
};
