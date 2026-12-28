import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenVsGreatPyrenees: LibraryArticle = {
  slug: "golden-vs-great-pyrenees",
  title: "Golden Retriever vs Great Pyrenees",
  description:
    "A retriever and a different AKC breed. What to read before you treat one as a calmer, larger Golden.",
  metaTitle: "Great Pyrenees vs Golden Retriever · Golden Chronicle",
  metaDescription:
    "Are Great Pyrenees related to Golden Retrievers? No, they are separate AKC breeds. Compare purpose, coat, size, and the health tests to ask each breeder.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-25",
  heroImage: {
    src: "/images/articles/golden-retriever-vs-great-pyrenees-yard.webp",
    alt: "Golden Retriever and Great Pyrenees lying side by side on a sunlit lawn with evergreen trees behind them",
    caption: "A Golden Retriever and a Great Pyrenees resting together on a lawn at golden hour.",
  },
  related: ["golden-retriever-vs-labrador", "exercise-needs", "grooming-and-shedding", "apartment-dogs"],
  sources: [s.akcStandard, s.akcPyrenees, s.akcRightForYou],
  faqs: [
    {
      question: "Is a Great Pyrenees a large white Golden?",
      answer:
        "No. The AKC lists the Great Pyrenees as its own breed. It is not a retriever and not a color of Golden. Read that standard for coat, size, and purpose before you choose.",
    },
    {
      question: "Which one is bigger?",
      answer:
        "This page will not print a Pyrenees height or weight. The Golden standard lists males at 23 to 24 inches and 65 to 75 pounds, females at 21½ to 22½ inches and 55 to 65 pounds. Many pets fall outside the show ideal. The other breed’s numbers belong on the other breed’s page.",
    },
    {
      question: "Will either be fine in a small apartment because they are calm?",
      answer:
        "The apartment article is why a Golden’s size and exercise are a floor-plan question. Do not answer it for a different breed with a Golden article. Meet adult dogs. A puppy nap is not the adult week.",
    },
  ],
  sections: [
    {
      heading: "Different breeds",
      paragraphs: [
        "The Golden standard describes a hunting retriever: symmetrical, powerful, active, kindly, shown in hard working condition, with a golden coat and feathering. The Great Pyrenees is a separate AKC breed. Treating it as a fluffier or calmer Golden skips the standard that actually describes the dog.",
        "People often start from a photo of a pale, calm-looking dog and assume a larger, quieter Golden. Color and one quiet moment do not tell you the job the dog was bred for. Meet adult dogs of the breed you are considering, and ask that breed’s club what an ordinary week looks like, rather than borrowing a Golden checklist.",
        "Coat care follows the coat you bring home. The Golden grooming article is weekly brushing and the blow. It is not a manual for a different breed.",
      ],
      links: [{ href: "/library/grooming-and-shedding", label: "Grooming a Golden" }],
    },
    {
      heading: "Numbers this page will quote",
      paragraphs: [
        "The AKC’s “right for you” article says most Goldens weigh about 55 to 75 pounds and typically live about 10 to 12 years. Those sentences are about Goldens. They are not a Pyrenees weight and not a Pyrenees lifespan. If a comparison chart has no source under the other column, ignore the column.",
        "Exercise needs do not shrink because a dog looks dignified. A Golden puppy still should not be jogged. Ask the other breed’s club what they recommend rather than copying the Golden week.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs" },
        { href: "/library/golden-retriever-lifespan", label: "Lifespan" },
      ],
    },
    {
      heading: "Health tests do not transfer",
      paragraphs: [
        "Hips, elbows, heart, and eyes are the GRCA list for a Golden litter. Another breed has its own list. “We do the same tests as Goldens” only helps if you can look the results up.",
        "Purpose, coat, and barking are questions for that breed’s standard, not for a Golden temperament article.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/golden-vs-labrador", label: "Golden Retriever vs Labrador Retriever" },
        { href: "/library/golden-vs-bernese", label: "Golden Retriever vs Bernese Mountain Dog" },
      ],
    },
  ],
};
