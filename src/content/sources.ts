import type { Source } from "@/content/types";

const grca = "Golden Retriever Club of America";
const ofa = "Orthopedic Foundation for Animals";
const morris = "Morris Animal Foundation";
const avma = "American Veterinary Medical Association";

export const sources = {
  grcaParents: {
    title: "Health Screenings for the Parents of a Litter",
    publisher: grca,
    url: "https://grca.org/about-the-breed/health-research/health-screenings-for-the-parents-of-a-litter/",
  },
  grcaFindAGolden: {
    title: "Find a Golden",
    publisher: grca,
    url: "https://grca.org/find-a-golden/",
  },
  grcaHealth: {
    title: "Health & Research",
    publisher: grca,
    url: "https://grca.org/about-the-breed/health-research/",
  },
  grcaCare: {
    title: "CARE: GRCA Committee to Assist Rescue Efforts",
    publisher: grca,
    url: "https://grca.org/find-a-golden/care-grca-committee-to-assist-rescue-efforts/",
  },
  akcGolden: {
    title: "Golden Retriever Dog Breed Information",
    publisher: "American Kennel Club",
    url: "https://www.akc.org/dog-breeds/golden-retriever/",
  },
  ofa: {
    title: "Orthopedic Foundation for Animals (OFA)",
    publisher: ofa,
    url: "https://ofa.org/",
  },
  ofaStats: {
    title: "Disease Statistics by Breed",
    publisher: ofa,
    url: "https://ofa.org/diseases/disease-statistics/",
  },
  morrisFaq: {
    title: "Frequently Asked Questions: Golden Retriever Lifetime Study",
    publisher: morris,
    url: "https://www.morrisanimalfoundation.org/golden-retriever-lifetime-study-faqs",
  },
  morrisUpdate2026: {
    title: "What the Golden Retriever Lifetime Study Tells Us About Dog Health",
    publisher: morris,
    url: "https://www.morrisanimalfoundation.org/article/golden-retriever-lifetime-study-2026-update",
  },
  grfResearch: {
    title: "Research",
    publisher: "Golden Retriever Foundation",
    url: "https://www.goldenretrieverfoundation.org/research",
  },
  avmaPetOwners: {
    title: "Resources for pet owners",
    publisher: avma,
    url: "https://www.avma.org/resources-tools/pet-owners",
  },
  avmaEuthanasia: {
    title: "Euthanasia",
    publisher: avma,
    url: "https://www.avma.org/resources-tools/pet-owners/petcare/euthanasia",
  },
  pennhip: {
    title: "PennHIP",
    publisher: "Antech Imaging Services",
    url: "https://www.antechimagingservices.com/antechweb/pennhip",
  },
} as const satisfies Record<string, Source>;
