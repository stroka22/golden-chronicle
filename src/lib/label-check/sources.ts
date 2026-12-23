import type { SourceRef } from "./types";

export const DISCLAIMER = "Educational only, not veterinary advice.";

export const labelCheckSources = {
  aspcaFoods: {
    title: "People Foods to Avoid Feeding Your Pets",
    publisher: "ASPCA",
    url: "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets",
  },
  fdaXylitol: {
    title: "Paws Off Xylitol; It's Dangerous for Dogs",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs",
  },
  fdaGrapes: {
    title: "Potentially Dangerous Items for Your Pet",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/animal-veterinary/animal-health-literacy/potentially-dangerous-items-your-pet",
  },
  fdaDcm: {
    title: "FDA Investigation into Potential Link between Certain Diets and Canine Dilated Cardiomyopathy",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/animal-veterinary/outbreaks-and-advisories/fda-investigation-potential-link-between-certain-diets-and-canine-dilated-cardiomyopathy",
  },
  fdaDcmQa: {
    title: "Questions & Answers: FDA’s Work on Potential Causes of Non-Hereditary DCM in Dogs",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/animal-veterinary/animal-health-literacy/questions-answers-fdas-work-potential-causes-non-hereditary-dcm-dogs",
  },
  fdaPetFood: {
    title: "FDA’s Regulation of Pet Food",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/animal-veterinary/animal-health-literacy/fdas-regulation-pet-food",
  },
  fdaPropyleneGlycolCats: {
    title: "Import Alert 72-06: propylene glycol in cat food",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.accessdata.fda.gov/cms_ia/importalert_1041.html",
  },
  fdaRecalls: {
    title: "Recalls & Withdrawals",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/animal-veterinary/safety-health/recalls-withdrawals",
  },
  aafcoLabels: {
    title: "Reading Pet Food Labels",
    publisher: "Association of American Feed Control Officials",
    url: "https://www.aafco.org/consumers/understanding-pet-food/reading-labels/",
  },
  akcLargeBreedFood: {
    title: "Best Dog Food for Large Breeds: What to Know",
    publisher: "American Kennel Club",
    url: "https://www.akc.org/expert-advice/nutrition/general-nutrition/food-for-large-breeds/",
  },
  wsavaTreats: {
    title: "Feeding treats to your dog",
    publisher: "World Small Animal Veterinary Association",
    url: "https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf",
  },
  openFda: {
    title: "openFDA food enforcement API",
    publisher: "U.S. Food and Drug Administration",
    url: "https://open.fda.gov/apis/food/enforcement/",
  },
  openPetFoodFacts: {
    title: "Open Pet Food Facts product API",
    publisher: "Open Pet Food Facts",
    url: "https://world.openpetfoodfacts.org/data",
  },
} as const satisfies Record<string, SourceRef>;
