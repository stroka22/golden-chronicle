import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const colorAndTemperament: LibraryArticle = {
  slug: "color-and-temperament",
  title: "Coat color does not predict temperament",
  description:
    "Why GRCA and the Golden Retriever Club of Canada say shade is not health, soundness, purpose, or a calmer dog.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["english-cream-golden-retrievers", "field-and-show-golden-retrievers", "akc-color-standard", "cream-vs-field"],
  sources: [s.grcaCoat, s.grccCream, s.akcStandard],
  faqs: [
    {
      question: "Are cream Goldens calmer?",
      answer:
        "The Golden Retriever Club of Canada says the claim that cream dogs are healthier, better tempered, or longer-lived is not true, and that color is not a measure of breeding quality. GRCA’s coat-color review says none of the retriever coat colors influence health, soundness, or purpose. A pale coat is a coat.",
    },
    {
      question: "Are dark Goldens higher drive because they are “field color”?",
      answer:
        "No. The field-and-show article says color is not the split between field and show. Ask what the parents have done. Do not read drive off the ear. The standard wants one dog: a hunting dog with a kindly, confident temperament, shown in working condition.",
    },
    {
      question: "Does a shade change the health tests?",
      answer:
        "No. Hips, elbows, eyes, and heart are the same list. A fashionable color with no public clearances is an untested litter. The parent-test article does not have a color exception.",
    },
    {
      question: "What does the standard say temperament is?",
      answer:
        "Friendly, reliable, and trustworthy, with a kindly expression, eager, alert, and self-confident. Hostility toward people in ordinary situations is not in keeping with the breed. That paragraph is not attached to a shade.",
    },
  ],
  sections: [
    {
      heading: "The clubs already answered this",
      paragraphs: [
        "Ads sort Goldens by color and then attach a personality. The Golden Retriever Club of America’s coat-color review says none of the retriever coat colors influence health, soundness, or purpose. The Golden Retriever Club of Canada says cream dogs are not documented by the color to be calmer, healthier, or longer-lived, and that good breeders do not chase a shade in a way that narrows the gene pool. Those are the sentences. A breeder who says the pale ones are the gentle ones, or the dark ones are the workers, is offering a test that is the coat.",
        "The AKC standard’s temperament language is the breed’s, not a subsection for cream and a subsection for gold. Eager, alert, self-confident, kindly. Meet the adult dogs. A color cannot sit, recall, or be left alone.",
      ],
      links: [
        { href: "/library/english-cream-golden-retrievers", label: "English Cream Golden Retrievers" },
        { href: "/library/akc-color-standard", label: "The AKC Golden color standard, in plain language" },
      ],
    },
    {
      heading: "Field and show are not colors",
      paragraphs: [
        "The field-and-show article is the actual split people blur into shade: what a breeder has been selecting for, which is not a variety in the standard. A dark dog can be a conformation dog. A lighter dog can come from a field kennel. Titles and clearances are documents. Pigment is not.",
        "Energy is the energy article, which does not mention color. A household that needs a calm dog needs a dog whose adults are calm in the house you visit, plus the training you will do. The cream-versus-field page is why those two labels should not be used as opposites.",
      ],
      links: [
        { href: "/library/field-and-show-golden-retrievers", label: "Field-bred and show-bred Golden Retrievers" },
        { href: "/library/cream-vs-field", label: "English Cream versus a field Golden" },
        { href: "/library/energy-level", label: "Are Goldens high energy?" },
      ],
    },
    {
      heading: "Buy the dog, not the swatch",
      paragraphs: [
        "Look up the parents. Watch how the adult dogs greet a stranger and how they settle. Ask about exercise. The color you prefer is allowed to be a preference. It is not allowed to stand in for health or temperament, and GRCC warns that breeding only for a shade can magnify hereditary problems. That is a reason to widen the search, not a reason to fear a particular gold.",
        "Every legal shade sheds. The grooming article is the same brush. Pale fur shows dirt. Dark fur shows it on a light sofa. Neither fact is a personality.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
  ],
};
