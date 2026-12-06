import { sources } from "@/content/sources";
import type { HistoryPage } from "@/content/types";

export const recognitionInBritain: HistoryPage = {
  slug: "recognition-in-britain",
  title: "Recognition in Britain",
  summary:
    "From the kennels of Guisachan to the show bench and the Kennel Club register: the first showings as “Flat Coats (Golden),” the founding of the Golden Retriever Club in 1911, and the name settling on “Golden Retriever.”",
  era: "1903–1920",
  reviewed: "2026-12-06",
  readingMinutes: 3,
  sections: [
    {
      heading: "From the estate to the show bench",
      paragraphs: [
        "After Lord Tweedmouth died in 1894, his Guisachan dogs passed out of the family and several reached Lord Harcourt, who owned the Culham kennel. The Earl of Ilchester recorded that Lord Harcourt was “given a number of those dogs which remained in the Guisachan kennels by Lord Tweedmouth, when he sold the property in 1905 or 1906,” and that he “immediately began to exhibit his dogs on the show-bench.” Two of these dogs, Culham Brass and Culham Rossa, were among the earliest to be shown as Yellow or Golden Retrievers.",
        "The American Kennel Club records that “Golden Retrievers were first shown in England at the Crystal Palace show in 1908, and were listed as Flat Coats (Golden).” At this stage the breed was treated as a colour variety of the flat-coated retriever, not a separate breed. (Wikipedia places the first entries in the Kennel Club’s register in 1903, with the first dogs exhibited at conformation shows in 1908.)",
      ],
    },
    {
      heading: "A breed club, and a name of its own",
      paragraphs: [
        "Recognition followed the founding of a breed club. The Golden Retriever Club of America (GRCA) records that “shortly after the founding of the Golden Retriever Club of England, in 1911, the British Kennel Club granted official recognition to the yellow retrievers as a separate variety, classifying them as ‘Yellow or Golden.’” A few years later, the GRCA notes, “the name ‘Yellow’ was dropped altogether.”",
        "The breed club owed much to Winifred Charlesworth, who helped establish it and drew up the first breed standard, which the Kennel Club adopted and which, with only minor amendments, remains essentially unchanged (per Wikipedia). It was Charlesworth, too, who bred and exhibited the first Golden Retriever Show Champion and championed the breed’s working instincts at field trials.",
      ],
    },
    {
      heading: "Settling on “Golden Retriever”",
      paragraphs: [
        "The new register and the simpler name came over the next decade. According to Wikipedia, the Kennel Club began recording Goldens on a separate breed register from the flat-coated retriever in 1913, and in 1920 the “Yellow or” was dropped from the breed name, leaving them officially the “Golden Retriever.”",
        "From a colour of wavy-coated retriever kept on one Scottish estate, the Golden had become, in less than sixty years, a recognised British breed with its own club, its own standard, and its own name.",
      ],
    },
  ],
  sources: [sources.grcaOriginYellow, sources.grcaEarlyAncestors, sources.akcGolden, sources.wikipediaGolden],
  links: [
    {
      href: "/history/origins-in-the-scottish-highlands",
      label: "Origins in the Scottish Highlands",
      description: "The Guisachan breeding programme that produced the first yellow retrievers.",
    },
    {
      href: "/history/arrival-in-north-america",
      label: "Arrival in North America",
      description: "How the breed crossed the Atlantic and was recognised by the AKC and CKC.",
    },
  ],
};
