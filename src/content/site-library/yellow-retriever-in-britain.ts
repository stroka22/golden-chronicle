import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const yellowRetrieverInBritain: LibraryArticle = {
  slug: "yellow-retriever-in-britain",
  title: "The yellow retriever in Britain",
  description:
    "How Goldens were shown in 1908 as Flat Coats (Golden), and when a British club asked for a name of their own.",
  metaTitle: "Yellow Retriever: The Golden in Britain · Golden Chronicle",
  metaDescription:
    "From Guisachan to the 1908 Crystal Palace show, where Goldens were listed as Flat Coats (Golden), to the 1911 club and recognition of the Yellow Retriever.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["golden-vs-flat-coated", "british-vs-american", "akc-color-standard", "field-and-show-golden-retrievers"],
  sources: [s.akcGolden, s.grcaEarlyAncestors],
  faqs: [
    {
      question: "Were Goldens a color of Flat-Coat?",
      answer:
        "At the 1908 Crystal Palace show, yes, in the catalog sense. The AKC says they were listed as Flat Coats (Golden). They are a separate breed now. The Flat-Coat comparison is why that old listing is not a modern identity.",
    },
    {
      question: "When did Britain recognize them?",
      answer:
        "GRCA records that shortly after the Golden Retriever Club of England was founded in 1911, the Kennel Club recognized the yellow retrievers as a separate variety, classified as Yellow or Golden. The history page is the longer account, including later changes to the name.",
    },
    {
      question: "Is a British Golden a different breed?",
      answer:
        "No. The British-versus-American article is about type and coat fashion, not a second registry breed. Read each country’s standard. Do not buy a nationality from an ad.",
    },
  ],
  sections: [
    {
      heading: "From one estate to a show bench",
      paragraphs: [
        "After Lord Tweedmouth died in 1894, dogs from Guisachan reached other kennels, including Lord Harcourt’s Culham dogs. The AKC records the first English show entries in 1908, listed as Flat Coats (Golden). That is a catalog line, not a reason to call a modern Flat-Coat a dark Golden.",
        "The origins page is the kennel they came from. This page starts when other people could see the dogs.",
      ],
      links: [
        { href: "/history/origins-in-the-scottish-highlands", label: "Guisachan" },
        { href: "/library/golden-vs-flat-coated", label: "Golden vs Flat-Coated Retriever" },
        { href: "/library/lord-tweedmouth", label: "Lord Tweedmouth and the Golden Retriever" },
      ],
    },
    {
      heading: "A club, then a variety",
      paragraphs: [
        "GRCA’s history notes the Golden Retriever Club of England in 1911, and the Kennel Club’s recognition of the yellow retrievers as Yellow or Golden soon after. A few years later, GRCA notes, the word Yellow was dropped.",
        "This site will not reprint a Kennel Club rulebook from memory. The history page cites the sources for the register dates. A current standard is the document that judges a dog today.",
      ],
      links: [{ href: "/history/recognition-in-britain", label: "Recognition in Britain" }],
    },
    {
      heading: "Yellow was a coat, not a health claim",
      paragraphs: [
        "The color those early dogs carried is not a variety you can order. The AKC standard wants a rich, lustrous golden of various shades and calls an extremely pale or extremely dark body color undesirable. Undesirable is not a disqualification.",
        "GRCA’s coat review says color does not decide health or temperament. The cream article is the marketing that grew up later.",
      ],
      links: [
        { href: "/library/akc-color-standard", label: "The AKC color standard" },
        { href: "/library/british-vs-american", label: "British versus American type" },
      ],
    },
  ],
};
