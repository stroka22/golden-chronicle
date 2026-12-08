import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenVsToller: LibraryArticle = {
  slug: "golden-vs-toller",
  title: "Golden Retriever vs Nova Scotia Duck Tolling Retriever",
  description:
    "Two AKC retriever breeds. Why a Toller is not a small Golden, and which numbers this page will not invent.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["golden-retriever-vs-labrador", "exercise-needs", "grooming-and-shedding", "parent-health-tests"],
  sources: [s.akcStandard, s.akcToller, s.akcRightForYou],
  faqs: [
    {
      question: "Is a Toller a miniature Golden?",
      answer:
        "No. The AKC lists the Nova Scotia Duck Tolling Retriever as its own breed. A Golden is not a color variety of a Toller, and a Toller is not a small Golden. Read each standard for size and coat.",
    },
    {
      question: "How big is a Toller?",
      answer:
        "This page will not print a height or weight it has not taken from the current Toller standard. The Golden standard lists males at 23 to 24 inches and 65 to 75 pounds, females at 21½ to 22½ inches and 55 to 65 pounds. The AKC’s “right for you” article puts most pet Goldens around 55 to 75 pounds. Use the Toller standard for the other dog.",
    },
    {
      question: "Do they need the same clearances?",
      answer:
        "No. GRCA’s parent list for Goldens is hips, elbows, heart, and eyes. A Toller buyer should read that breed’s parent-club list rather than copy the Golden one.",
    },
  ],
  sections: [
    {
      heading: "Separate breeds",
      paragraphs: [
        "Both are retrievers, and both are AKC breeds with their own standards. That is the comparison that holds. “Smaller Golden” is a sales sentence, not a standard. If you want a smaller dog, read the Toller standard and meet adult Tollers. Do not pick an undersized Golden and call it the same thing.",
        "The Golden standard asks for a rich, lustrous golden of various shades, a dense water-repellent coat with feathering, and a kindly, confident hunting dog shown in working condition. Anything you have heard about Toller color or tolling behavior belongs in that breed’s own standard and club materials, which this page will not paraphrase from memory.",
      ],
      links: [{ href: "/library/akc-color-standard", label: "The Golden color standard" }],
    },
    {
      heading: "The life at home is still a retriever’s",
      paragraphs: [
        "A pet Golden needs exercise, training, and grooming. The exercise and grooming articles are those jobs. A Toller is also a sporting dog. Neither breed is a low-energy apartment default. The apartment article is why “they’re smaller” is not a floor-plan.",
        "Puppies of either breed still have growth plates. The stairs article is the Golden version of that limit. Do not jog either puppy because the adult size looks manageable.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs" },
        { href: "/library/apartment-dogs", label: "Apartment dogs" },
      ],
    },
    {
      heading: "Health tests do not transfer",
      paragraphs: [
        "Ask each breeder for the clearances their parent club publishes, on dogs you can look up. A Golden litter without hips, elbows, heart, and eyes is an untested Golden litter even if the seller mentions another retriever breed in the same breath.",
        "Lifespan comparisons need a source for both breeds. This page has the AKC’s typical Golden range of about 10 to 12 years from the “right for you” article. It does not have a Toller figure it is willing to invent beside that.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/golden-retriever-lifespan", label: "Golden Retriever lifespan" },
      ],
    },
  ],
};
