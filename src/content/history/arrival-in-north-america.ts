import { sources } from "@/content/sources";
import type { HistoryPage } from "@/content/types";

export const arrivalInNorthAmerica: HistoryPage = {
  slug: "arrival-in-north-america",
  title: "Arrival in North America",
  summary:
    "How Goldens crossed the Atlantic with the Marjoribanks family in the 1890s, took hold in Canada and the United States in the 1920s and 1930s, and were recognised by the AKC (1925) and the Canadian Kennel Club (1927).",
  era: "1890s–1930s",
  reviewed: "2026-12-06",
  readingMinutes: 4,
  sections: [
    {
      heading: "Goldens cross the Atlantic",
      paragraphs: [
        "The first Goldens to reach North America travelled with the children of the breed’s founder. The Golden Retriever Club of Canada records that “one of the first Goldens to come to this country traveled with the children of Lord Tweedmouth in the 1890s.” His son the Hon. Archie Marjoribanks kept yellow retrievers at the Rocking Chair Ranch in Texas between 1891 and 1894, among them a bitch named Lady, ancestor of Lord Harcourt’s Culham Brass and Culham Rossa.",
        "A photograph taken in Ottawa in 1894 shows Archie’s sister Ishbel Marjoribanks — wife of Lord Aberdeen, the Governor General of Canada — with her family and a Golden named Lady, at a time when the family lived in Vernon, British Columbia. Another of Lord Tweedmouth’s sons, Couts Marjoribanks, lived for a time in North Dakota, where he raised Aberdeen cattle. (The Guisachan ancestry of these dogs is recorded by the GRCA and the Golden Retriever Club of Canada.)",
      ],
    },
    {
      heading: "Taking hold in the 1920s and 1930s",
      paragraphs: [
        "Early arrivals were scattered, and neither the British nor the Canadian Kennel Club yet recognised the breed, so many early North American Goldens went unrecorded. The Golden Retriever Club of Canada notes that “it was not until the 1920’s and ’30s that the breed truly ‘took hold’ in Canada,” helped by fanciers and kennels such as Colonel Samuel Magoffin’s Rockhaven in British Columbia, and by the import of strong English stock.",
        "Among the dogs who shaped the breed on this continent was Speedwell Pluto, imported from England to Vancouver, who became the first Golden to win a Best in Show in the United States in 1933 and whose name appears in the pedigrees of four U.S. National Retriever Trial champions and the winner of the Canadian field trial championship.",
      ],
    },
    {
      heading: "Recognition by the AKC and CKC",
      paragraphs: [
        "The American Kennel Club records that “The Golden Retriever was recognized as a breed by the AKC in 1925,” and that “The first registration of a Golden Retriever by the American Kennel Club was in November 1925.” (Some older accounts, including an earlier GRCA historical article and Wikipedia, give 1932 for the breed’s separate recognition.)",
        "In Canada, the Golden Retriever Club of Canada — a Canadian Kennel Club national breed club — records that “the first reference to the Golden in the Canadian Kennel Club Stud Books appear in 1927,” and that the breed was recognised later that same year. (Wikipedia likewise gives 1927 for Canadian Kennel Club recognition.)",
      ],
    },
  ],
  sources: [sources.grcaEarlyAncestors, sources.grccEarlyDays, sources.akcGolden, sources.wikipediaGolden],
  links: [
    {
      href: "/history/the-golden-retriever-club-of-america",
      label: "The Golden Retriever Club of America",
      description: "Founded in 1938 as the AKC’s parent club for the breed.",
    },
    {
      href: "/history/notable-goldens-and-milestones",
      label: "Notable Goldens and milestones",
      description: "From the first Obedience Champions to a Golden in the White House.",
    },
  ],
};
