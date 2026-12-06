import { sources } from "@/content/sources";
import type { GuideChapter } from "@/content/types";

export const vetVisitsNutritionAndGrowth: GuideChapter = {
  slug: "vet-visits-nutrition-and-growth",
  chapter: 7,
  title: "Vet visits, nutrition, and growth",
  summary:
    "Working with your veterinarian on vaccines and preventive care, choosing a food for a growing large-breed puppy, and keeping your Golden lean as they grow.",
  reviewed: "2026-12-06",
  readingMinutes: 3,
  healthNote: true,
  sections: [
    {
      heading: "Your vet is your partner",
      paragraphs: [
        "The American Veterinary Medical Association (AVMA) describes keeping animals healthy as teamwork, with owners an important part of the team. Your veterinarian can advise not only on illness but on nutrition, behavior, weight, and exercise. Choose a vet you feel comfortable asking anything, and bring your puppy’s records from the breeder or rescue to the first visit.",
      ],
    },
    {
      heading: "Questions for the first visits",
      paragraphs: [
        "Vaccines and preventive care are planned around each puppy, their health, and where you live, so follow your own vet’s schedule rather than one from the internet. Useful questions include:",
      ],
      bullets: [
        "Which vaccines does my puppy need, and when should we come back?",
        "Which parasites should we protect against here, and how?",
        "When will it be safe for my puppy to meet other dogs and visit public places?",
        "Is my puppy microchipped, and is the chip registered to me?",
        "Which food and portion size do you recommend, and how should we track growth?",
        "When should we talk about spaying or neutering?",
      ],
    },
    {
      heading: "On spay and neuter timing",
      paragraphs: [
        "When to spay or neuter a Golden is a question on which experts do not all agree. The Golden Retriever Club of America (GRCA) lists information on the effects of early spay or neuter in Golden Retrievers on its Health & Research page. Read it if you wish, then talk it through with your veterinarian, who can weigh the options for your dog and your circumstances.",
      ],
    },
    {
      heading: "Feeding for slow, steady growth",
      paragraphs: [
        "A Golden puppy should grow steadily, not as fast as possible. GRCA notes that overfeeding that leads to rapid growth in early puppyhood may increase the risk and severity of hip and elbow dysplasia. Ask your vet about a food made for large-breed puppies, measure meals, and count treats as part of the day’s food.",
        "GRCA’s Health & Research page also includes information on diet-associated heart disease in Golden Retrievers: one more reason to choose your puppy’s food with your veterinarian’s advice rather than by marketing alone.",
      ],
    },
    {
      heading: "Keep your puppy lean",
      paragraphs: [
        "Ask your vet to show you how to check body condition with your hands: ribs easy to feel under a thin layer of fat, a waist when you look from above, and a tuck behind the chest when you look from the side. Weigh your puppy at each visit and note the number. Pair lean growth with moderate, self-paced exercise; the American Kennel Club (AKC) recommends talking with a vet before any strenuous or high-impact activity.",
      ],
    },
  ],
  sources: [sources.avmaPetOwners, sources.grcaParents, sources.grcaHealth, sources.akcGolden],
  library: ["healthy-growth-puppy-feeding", "exercise-while-growing"],
};
