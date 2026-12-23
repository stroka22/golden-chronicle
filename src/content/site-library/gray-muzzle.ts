import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const grayMuzzle: LibraryArticle = {
  slug: "gray-muzzle",
  title: "A gray muzzle",
  description:
    "Why the AKC standard excepts greying from age, and why a white face is not a diagnosis of how many years are left.",
  stage: "senior",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["when-is-a-golden-a-senior", "white-markings", "golden-retriever-lifespan", "senior-golden-care"],
  sources: [s.akcStandard, s.akcRightForYou],
  faqs: [
    {
      question: "Is a gray muzzle a fault?",
      answer:
        "The AKC standard penalizes white markings by how extensive they are, and it excepts greying from age. A white face that arrived with the years is not the same sentence as a white blaze on a puppy.",
    },
    {
      question: "Does gray mean the dog is senior?",
      answer:
        "Not by itself. This site’s senior label is about eight years and on, which is a filing band. AAHA defines senior as the last 25 percent of estimated lifespan. The AKC’s typical range for Goldens is about 10 to 12 years. A gray muzzle can show up before or after any of those lines. Your veterinarian dates the dog, not the chin.",
    },
    {
      question: "Will the color come back?",
      answer:
        "This page will not promise that. Greying from age is the standard’s phrase for a change that stays. Dye, and a coat darkener, are not care.",
    },
  ],
  sections: [
    {
      heading: "What the standard is excepting",
      paragraphs: [
        "The AKC color language penalizes white markings, other than a few white hairs on the chest, according to how extensive they are. Greying from age is the exception in that sentence. The white-markings article is the rest: a puppy with a white foot is not “going gray.”",
        "A gray or white muzzle on an older Golden is common enough that people treat it as a clock. It is a coat change. It is not a blood test.",
      ],
      links: [{ href: "/library/white-markings", label: "White markings" }],
    },
    {
      heading: "Age is a different article",
      paragraphs: [
        "The AKC’s “right for you” article says Golden Retrievers typically live about 10 to 12 years. The senior article on this site explains why AAHA does not use one birthday, and why a stiff seven-year-old and a hiking nine-year-old can both be accurate. Gray hair does not pick which dog you have.",
        "Use the senior-care article for pain, stairs, and what to ask at the visit. Do not wait for the muzzle to turn before you book the exam you were already due for.",
      ],
      links: [
        { href: "/library/when-is-a-golden-a-senior", label: "When a Golden becomes a senior" },
        { href: "/library/senior-golden-care", label: "Senior care" },
      ],
    },
    {
      heading: "Do not dye it, and do not fear it",
      paragraphs: [
        "A pale face is not an illness by itself. Sudden hair loss, itching, or bald patches are the skin article, not “he’s just aging.” Call if the change is patchy or the skin is red.",
        "Lifespan pages will not get more precise because the chin is white. The range stays a range.",
      ],
      links: [
        { href: "/library/golden-retriever-lifespan", label: "Lifespan" },
        { href: "/library/hot-spots", label: "Hot spots" },
      ],
    },
  ],
};
