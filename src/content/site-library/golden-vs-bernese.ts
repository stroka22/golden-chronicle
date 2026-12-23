import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenVsBernese: LibraryArticle = {
  slug: "golden-vs-bernese",
  title: "Golden Retriever vs Bernese Mountain Dog",
  description:
    "A retriever and a mountain dog are different AKC breeds. What to read before you treat one as a calmer version of the other.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["golden-retriever-vs-labrador", "grooming-and-shedding", "exercise-needs", "golden-retriever-lifespan"],
  sources: [s.akcStandard, s.akcBernese, s.akcRightForYou],
  faqs: [
    {
      question: "Is a Bernese a large, calm Golden?",
      answer:
        "No. The AKC lists the Bernese Mountain Dog as its own breed. It is not a retriever and not a color of Golden. Read that standard for coat, size, and purpose before you choose.",
    },
    {
      question: "Which one is bigger?",
      answer:
        "This page will not print a Bernese height or weight it has not taken from the current standard. The Golden standard lists males at 23 to 24 inches and 65 to 75 pounds, females at 21½ to 22½ inches and 55 to 65 pounds. Many pets fall outside the show ideal. The other breed’s numbers belong on the other breed’s page.",
    },
    {
      question: "Do they share a health-test list?",
      answer:
        "No. GRCA’s list for Golden parents is hips, elbows, heart, and eyes. A Bernese buyer should use that parent club’s list. Do not assume the cancer questions are the same sentence in both breeds.",
    },
  ],
  sections: [
    {
      heading: "Different jobs",
      paragraphs: [
        "The Golden standard describes a hunting retriever: symmetrical, powerful, active, kindly, shown in hard working condition, with a golden coat and feathering. The Bernese Mountain Dog is a different AKC breed. Treating it as a fluffier or calmer Golden skips the standard that actually describes the dog.",
        "Coat care follows the coat you bring home. The Golden grooming article is weekly brushing and the blow. It is not a manual for a different breed’s coat. Read that breed’s grooming guidance too.",
      ],
      links: [{ href: "/library/grooming-and-shedding", label: "Grooming a Golden" }],
    },
    {
      heading: "Size is a standard, not a vibe",
      paragraphs: [
        "The AKC’s “right for you” article says most Goldens weigh about 55 to 75 pounds and typically live about 10 to 12 years. Those sentences are about Goldens. They are not a Bernese lifespan and not a Bernese weight. If a seller compares the breeds with a number, ask which standard it came from.",
        "Exercise needs do not shrink because a dog looks dignified. A Golden puppy still should not be jogged. The exercise article is the Golden schedule. Ask the other breed’s club what they recommend rather than copying it.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs" },
        { href: "/library/golden-retriever-lifespan", label: "Lifespan" },
      ],
    },
    {
      heading: "Clearances stay with the club",
      paragraphs: [
        "Hips, elbows, heart, and eyes are the GRCA list for a Golden litter, on the timetable in the parent-test article. A mountain-dog litter has its own list. “We do the same tests as Goldens” is only meaningful if you can look the results up.",
        "Color does not pick the healthier dog in either breed. The Golden color article is why shade is not a medical test.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/color-and-temperament", label: "Color and temperament" },
      ],
    },
  ],
};
