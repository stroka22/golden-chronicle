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
  // History section sources
  grcaBreedHistory: {
    title: "Breed History",
    publisher: grca,
    url: "https://grca.org/about-the-breed/breed-history/",
  },
  grcaOriginYellow: {
    title: "Origin of the Yellow Retriever (Country Life, July 25, 1952, by the Earl of Ilchester)",
    publisher: grca,
    url: "https://grca.org/about-the-breed/breed-history/origin-of-the-yellow-retriever/",
  },
  grcaEarlyAncestors: {
    title: "Early Ancestors of the Golden Retriever (by Mrs. Mark D. Elliott)",
    publisher: grca,
    url: "https://grca.org/about-the-breed/breed-history/early-ancestors-of-the-golden-retriever/",
  },
  grcaAbout: {
    title: "About GRCA",
    publisher: grca,
    url: "https://grca.org/about-grca/",
  },
  norcalGrcHistory: {
    title: "Field History of the Norcal Golden Retriever Club",
    publisher: "Norcal Golden Retriever Club",
    url: "https://norcalgrc.org/wp-content/uploads/2020/09/NORCAL-GRC-History.pdf",
  },
  grcaFindAGoldenRescue: {
    title: "Find a Golden — National Rescue Committee",
    publisher: grca,
    url: "https://www.grca-nrc.org/",
  },
  goldenRetrieverFoundation: {
    title: "The Golden Retriever Foundation",
    publisher: "Golden Retriever Foundation",
    url: "https://www.goldenretrieverfoundation.org/",
  },
  fordLibraryPets: {
    title: "Pets — Liberty (from President Ford's memoir A Time to Heal and Mrs. Ford's The Times of My Life)",
    publisher: "Gerald R. Ford Presidential Library and Museum (NARA)",
    url: "https://www.fordlibrarymuseum.gov/the-fords/pets",
  },
  whhaLiberty: {
    title: "Liberty: America's Dog",
    publisher: "White House Historical Association",
    url: "https://www.whitehousehistory.org/liberty-americas-dog",
  },
  friendsOfGuisachan: {
    title: "2013 Guisachan Gathering (by Doreen McGugan, Chairman, Golden Retriever Club of Scotland)",
    publisher: "Friends of Guisachan",
    url: "https://friendsofguisachan.org/main/events-2/",
  },
  grccEarlyDays: {
    title: "The Early Days of the Golden Retriever in Canada (by Jennifer Abramson, GRNews)",
    publisher: "Golden Retriever Club of Canada (a Canadian Kennel Club national breed club)",
    url: "https://grcc.net/the-early-days-of-the-golden-retriever-in-canada/",
  },
  wikipediaGolden: {
    title: "Golden Retriever (secondary reference)",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Golden_Retriever",
  },
  wikipediaLiberty: {
    title: "Liberty (dog) (secondary reference)",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Liberty_(dog)",
  },
} as const satisfies Record<string, Source>;
