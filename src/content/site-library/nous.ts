import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const nous: LibraryArticle = {
  slug: "nous",
  title: "Nous and the early stud book",
  description:
    "The yellow wavy-coated retriever the Guisachan records name as the first, and the circus story those records do not support.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["lord-tweedmouth", "yellow-retriever-in-britain", "field-and-show-golden-retrievers", "akc-color-standard"],
  sources: [s.grcaOriginYellow, s.akcGolden],
  faqs: [
    {
      question: "Who was Nous?",
      answer:
        "The Guisachan stud book, as the Earl of Ilchester published it and GRCA reprints, records Nous as Lord Chichester’s breed, purchased at Brighton in June 1864. He was the only yellow puppy in an otherwise black litter of wavy-coated retrievers. Ilchester wrote that everyone agreed Nous was yellow and was the first of that yellow line at Guisachan.",
    },
    {
      question: "Was he a circus dog?",
      answer:
        "The stud book does not say so. Ilchester’s account dismisses the Russian circus story. Nous was already in the records before that tale’s date, and no Russian dog enters the Guisachan pedigrees.",
    },
    {
      question: "Are modern Goldens his descendants?",
      answer:
        "The origins page traces the line through his mating with Belle, a Tweed Water Spaniel, and the four yellow puppies born in 1868. A puppy’s registration papers, if any, are a separate question. The registration article is what a modern certificate proves.",
    },
  ],
  sections: [
    {
      heading: "A dog in a book",
      paragraphs: [
        "Nous is the foundation sire the breed’s early records name. The AKC calls Lord Tweedmouth the most important early name and points at the Guisachan kennel books, kept from 1835 until about 1890. GRCA’s reprint of Ilchester’s 1952 Country Life article is the account this site uses for Nous himself: purchased at Brighton in June 1864, the only yellow in a black litter.",
        "The origins page has Belle and the 1868 litter. This page stops at the sire and the book that makes him checkable.",
      ],
      links: [{ href: "/history/origins-in-the-scottish-highlands", label: "Origins at Guisachan" }],
    },
    {
      heading: "What the book ended",
      paragraphs: [
        "A romantic version had the breed coming from Russian circus dogs. Ilchester’s reading of the stud book dismisses it. Use that when a seller repeats the circus line. Do not use Nous as a coat color you can order.",
        "The Tweedmouth article is the person. The Britain article is what happened after the dogs left the estate.",
      ],
      links: [
        { href: "/library/lord-tweedmouth", label: "Lord Tweedmouth" },
        { href: "/library/yellow-retriever-in-britain", label: "The yellow retriever in Britain" },
      ],
    },
    {
      heading: "A wavy coat is not a variety",
      paragraphs: [
        "Nous is described as a yellow wavy-coated retriever. The modern AKC standard allows a straight or wavy outer coat. Wavy is not a second breed and not a health claim. The coat-texture article is that sentence.",
        "Color still does not predict temperament. The color article is why a shade is not a personality.",
      ],
      links: [
        { href: "/library/coat-texture", label: "Coat texture" },
        { href: "/library/akc-color-standard", label: "The color standard" },
      ],
    },
  ],
};
