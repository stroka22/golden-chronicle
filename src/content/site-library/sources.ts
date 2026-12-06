import type { Source } from "@/content/types";

const akc = "American Kennel Club";
const grca = "Golden Retriever Club of America";
const ofa = "Orthopedic Foundation for Animals";
const morris = "Morris Animal Foundation";
const avma = "American Veterinary Medical Association";
const aaha = "American Animal Hospital Association";
const naic = "National Association of Insurance Commissioners";

export const librarySources = {
  akcBreed: {
    title: "Golden Retriever",
    publisher: akc,
    url: "https://www.akc.org/dog-breeds/golden-retriever/",
  },
  akcRightForYou: {
    title: "Is the Golden Retriever the Right Dog Breed for You?",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/dog-breeds/golden-retriever-right-for-you/",
  },
  akcGrooming: {
    title: "How to Groom a Golden Retriever",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/health/how-to-groom-golden-retriever/",
  },
  akcLargeBreed: {
    title: "How to Care for Your Large-Breed Dog",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/puppy-information/how-to-care-for-your-large-breed-dog/",
  },
  akcLargeBreedFood: {
    title: "Best Dog Food for Large Breeds: What to Know",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/nutrition/general-nutrition/food-for-large-breeds/",
  },
  akcCrate: {
    title: "How to Crate Train Your Dog",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/how-to-crate-train-dog/",
  },
  akcPuppyTimeline: {
    title: "How to Train a Golden Retriever Puppy: Growth and Training Timeline",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/golden-retriever-puppy-training-timeline/",
  },
  akcSwimming: {
    title: "Can All Dogs Swim? How to Teach a Dog to Swim",
    publisher: akc,
    url: "https://www.akc.org/expert-advice/training/teaching-a-dog-to-swim-canine-swimming-lesson-101/",
  },
  grcaHealth: {
    title: "Health and Research",
    publisher: grca,
    url: "https://grca.org/about-the-breed/health-research/",
  },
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
  grcaCare: {
    title: "CARE: GRCA Committee to Assist Rescue Efforts",
    publisher: grca,
    url: "https://grca.org/find-a-golden/care-grca-committee-to-assist-rescue-efforts/",
  },
  ofa: {
    title: "Orthopedic Foundation for Animals",
    publisher: ofa,
    url: "https://ofa.org/",
  },
  ofaHip: {
    title: "Hip Dysplasia",
    publisher: ofa,
    url: "https://ofa.org/diseases/hip-dysplasia/",
  },
  ofaElbow: {
    title: "Elbow Dysplasia",
    publisher: ofa,
    url: "https://ofa.org/diseases/elbow-dysplasia/",
  },
  morrisStudy: {
    title: "Golden Retriever Lifetime Study",
    publisher: morris,
    url: "https://www.morrisanimalfoundation.org/golden-retriever-lifetime-study",
  },
  morrisFaq: {
    title: "Golden Retriever Lifetime Study: Frequently Asked Questions",
    publisher: morris,
    url: "https://www.morrisanimalfoundation.org/golden-retriever-lifetime-study-faqs",
  },
  aahaVaccines: {
    title: "2022 AAHA Canine Vaccination Guidelines",
    publisher: aaha,
    url: "https://www.aaha.org/resources/2022-aaha-canine-vaccination-guidelines/",
  },
  aahaCore: {
    title: "Recommendations for core and noncore canine vaccines",
    publisher: aaha,
    url: "https://www.aaha.org/resources/2022-aaha-canine-vaccination-guidelines/recommendations-for-core-and-noncore-canine-vaccines/",
  },
  avmaPetOwners: {
    title: "Pet owners",
    publisher: avma,
    url: "https://www.avma.org/resources-tools/pet-owners",
  },
  avmaFirstAid: {
    title: "Pet First Aid (client brochure, 2025)",
    publisher: avma,
    url: "https://ebusiness.avma.org/files/productdownloads/mcm-client-brochures-pet-first-aid-2025.pdf",
  },
  avmaDental: {
    title: "Pet Dental Care (client brochure)",
    publisher: avma,
    url: "https://ebusiness.avma.org/files/productdownloads/petdentalcare_brochure.pdf",
  },
  avmaEuthanasia: {
    title: "Euthanasia",
    publisher: avma,
    url: "https://www.avma.org/resources-tools/pet-owners/petcare/euthanasia",
  },
  naicPetInsurance: {
    title: "Pet Insurance",
    publisher: naic,
    url: "https://content.naic.org/insurance-topics/pet-insurance",
  },
  naicConsumer: {
    title: "Pet Insurance: It Could Save Your Pet's Life (and Could Save You Money)",
    publisher: naic,
    url: "https://content.naic.org/article/consumer-insight-pet-insurance-it-could-save-your-pets-life-could-save-you-money",
  },
} as const satisfies Record<string, Source>;
