import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const lordTweedmouth: LibraryArticle = {
  slug: "lord-tweedmouth",
  title: "Lord Tweedmouth and Guisachan",
  description:
    "Who developed the Golden Retriever, where the kennel was, and why the circus story does not survive the stud book.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["field-and-show-golden-retrievers", "golden-vs-flat-coated", "what-a-parent-club-does", "guide-dogs"],
  sources: [s.akcGolden, s.grcaOriginYellow],
  faqs: [
    {
      question: "Did Russian circus dogs found the breed?",
      answer:
        "No. The Earl of Ilchester’s account of the Guisachan stud book, which GRCA republishes, dismisses that story. Nous was already in the kennel records years before the circus tale, and no Russian dog enters those pedigrees.",
    },
    {
      question: "Where was Guisachan?",
      answer:
        "The AKC places the kennel at Lord Tweedmouth’s Guisachan estate near Tomich, in Inverness-shire, Scotland. He bought the estate in 1854. The history page has the longer map.",
    },
    {
      question: "Is every modern Golden from that kennel?",
      answer:
        "The stud book traces the yellow line to Nous and Belle and their 1868 litter. A pet’s papers, if any, are a different question. The registration article is what an AKC certificate does and does not prove.",
    },
  ],
  sections: [
    {
      heading: "The name the AKC puts first",
      paragraphs: [
        "The American Kennel Club calls Sir Dudley Coutts Marjoribanks, later the first Baron Tweedmouth, the most important name in the early history of the Golden Retriever. He developed the dogs at Guisachan. He was born in 1820, created baron in 1881, and died in 1894.",
        "What makes the story checkable is a stud book the gamekeepers kept from 1835 until about 1890. GRCA notes that those records were published in 1952 by his great-nephew, the sixth Earl of Ilchester. The origins page on this site walks through Nous, Belle, and the four yellow puppies. This page will not retell that litter in full.",
      ],
      links: [
        { href: "/history/origins-in-the-scottish-highlands", label: "Origins at Guisachan" },
      ],
    },
    {
      heading: "A sporting kennel, not a brand",
      paragraphs: [
        "Tweedmouth was breeding a hunting retriever. The standard still calls the Golden primarily a hunting dog, shown in working condition. Guisachan is not a coat color, a health guarantee, or a line you can buy from an ad that uses the estate’s name.",
        "After his death the dogs left the family kennel. The Britain page is that next chapter, including the years they were shown as Flat Coats (Golden).",
      ],
      links: [
        { href: "/history/recognition-in-britain", label: "Recognition in Britain" },
        { href: "/library/field-and-show-golden-retrievers", label: "Field and show" },
      ],
    },
    {
      heading: "What to do with the story",
      paragraphs: [
        "Use it to ignore a seller who says the breed is Russian, or that a pale coat is the original dog. Color is a later standard sentence, and the color article is where it lives.",
        "The gatherings page is the modern visit to the valley. It is not a pedigree service.",
      ],
      links: [
        { href: "/history/guisachan-gatherings", label: "Guisachan gatherings" },
        { href: "/library/akc-color-standard", label: "The color standard" },
      ],
    },
  ],
};
