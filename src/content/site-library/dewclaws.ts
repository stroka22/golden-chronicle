import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const dewclaws: LibraryArticle = {
  slug: "dewclaws",
  title: "Dewclaws",
  description:
    "Why a dewclaw that never touches the ground still grows, and why removal is not a kitchen trim.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["nail-trims", "paw-care", "cost-of-owning-a-golden-retriever", "puppy-weeks-8-to-10"],
  sources: [s.akcGrooming],
  faqs: [
    {
      question: "Do dewclaws wear down on walks?",
      answer:
        "No. The AKC grooming guidance, as the nail article uses it, is that dewclaws do not touch the ground and still grow. If you only shorten the four nails that click, the dewclaw can curl into the leg.",
    },
    {
      question: "Should I cut a dewclaw off at home?",
      answer:
        "No. Trimming the nail, a little at a time, is the nail article. Removing the toe is surgery. A torn dewclaw that is bleeding is a veterinary call, not a pair of scissors and a blog.",
    },
    {
      question: "Did the breeder already remove them?",
      answer:
        "Ask. The cost article lists dewclaw removal as one of the things to ask is included, because it is not a health clearance and it is not automatic. A missing dewclaw is not proof of anything else about the litter.",
    },
  ],
  sections: [
    {
      heading: "The nail that does not click",
      paragraphs: [
        "The AKC’s Golden grooming guidance treats nails that click as too long. Dewclaws sit up the leg. They do not click on the floor, so they are easy to forget, and they still grow. A curl into the skin is the injury you get from looking only at the four that touch down.",
        "The nail-trim article is how to take a little off without making the quick the lesson. Include the dewclaw in that session if it is still there.",
      ],
      links: [{ href: "/library/nail-trims", label: "Nail trims" }],
    },
    {
      heading: "Removal is a veterinary decision",
      paragraphs: [
        "Some puppies leave the breeder without dewclaws. Some keep them for life. This page will not say which is required. It will say you do not perform the removal in the kitchen, and you do not “finish the job” on a half-healed toe.",
        "If a dewclaw snags and bleeds, pressure and a call are the plan. The paw article is the rest of the foot. Do not wrap it so tightly that the toes swell, and do not wait a weekend if the toe is dangling.",
      ],
      links: [{ href: "/library/paw-care", label: "Paw care" }],
    },
    {
      heading: "Ask before you pay",
      paragraphs: [
        "The cost-of-owning article already tells buyers to ask whether dewclaw removal is included with the puppy. Put the answer next to the vaccine record. It is not a substitute for hips, elbows, heart, and eyes.",
        "An adult rescue may still have dewclaws. Check them at the first groom. The first-month article is the rest of settling in. Nails are part of it.",
      ],
      links: [
        { href: "/library/best-dog-nail-clippers-for-large-dogs", label: "Best dog nail clippers for large dogs" },
        { href: "/library/cost-of-owning-a-golden-retriever", label: "Cost of owning" },
        { href: "/library/first-30-days-rescue", label: "The first 30 days" },
      ],
    },
  ],
};
