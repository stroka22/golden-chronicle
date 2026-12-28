import { sources } from "@/content/sources";
import type { HistoryPage } from "@/content/types";

export const theGoldenRetrieverClubOfAmerica: HistoryPage = {
  slug: "the-golden-retriever-club-of-america",
  title: "The Golden Retriever Club of America",
  summary:
    "Founded in 1938, the GRCA is the AKC’s parent club for the Golden Retriever — guardian of the breed standard, a code of ethics, education, rescue, and the Golden Retriever Foundation.",
  metaTitle: "Golden Retriever Club of America (GRCA) · Golden Chronicle",
  metaDescription:
    "The Golden Retriever Club of America (GRCA), founded in 1938, is the AKC parent club for Goldens. What it does: breed standard, ethics, health, and rescue.",
  era: "1938–today",
  reviewed: "2026-12-25",
  readingMinutes: 2,
  sections: [
    {
      heading: "A parent club for the breed",
      paragraphs: [
        "The American Kennel Club records that “Founded in 1938, the Golden Retriever Club of America is the official AKC Parent Club for the Golden.” (An older GRCA historical article gives 1939; the AKC and the club’s current materials give 1938.) A regional club history places the founding meeting in May 1938, in Colorado.",
        "As the AKC parent club, the GRCA is the body that determines the breed standard and the code of ethics for Goldens in the United States. Its own statement describes the club as “the primary guardian of the Golden Retriever breed,” whose members “determine the breed standard, code of ethics and performance standards.”",
      ],
    },
    {
      heading: "What the club does today",
      paragraphs: [
        "The GRCA’s work today spans education, health, and rescue. It publishes guidance to help owners find and care for healthy Goldens from reputable breeders, supports research into the breed’s inherited diseases, and helps shape rules affecting the breed.",
        "For an owner, the useful part is practical: the breed standard, the code of ethics, health guidance, and the rescue network. Those pages are a better starting point than a social post that borrows the club’s name.",
        "Through its National Rescue Committee, the GRCA supports a network of Golden Retriever rescue organisations across the country. The independent Golden Retriever Foundation, closely tied to the breed community, funds health research and rescue — the kind of long-term, breed-wide work that a parent club is uniquely placed to lead.",
      ],
    },
  ],
  sources: [sources.akcGolden, sources.grcaAbout, sources.norcalGrcHistory, sources.grcaFindAGoldenRescue, sources.goldenRetrieverFoundation],
  links: [
    {
      href: "/history/notable-goldens-and-milestones",
      label: "Notable Goldens and milestones",
      description: "Obedience firsts and a presidential Golden.",
    },
    {
      href: "/knowledge",
      label: "The Golden Knowledge Library",
      description: "Plain-English guidance for every stage of a Golden’s life.",
    },
  ],
};
