import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const darkGoldens: LibraryArticle = {
  slug: "dark-goldens",
  title: "Dark Goldens",
  description:
    "What the AKC standard says about an extremely dark coat, and why dark is not a field-line certificate.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["akc-color-standard", "field-and-show-golden-retrievers", "color-and-temperament", "red-golden-retrievers"],
  sources: [s.akcStandard, s.grcaCoat],
  faqs: [
    {
      question: "Does the AKC allow a dark Golden?",
      answer:
        "A predominant body color that is extremely dark is undesirable in the AKC standard. Undesirable is not the same word as disqualification. The height disqualification is more than an inch off the ideal. A dark dog can be shown. It is not the color the standard prefers. A noticeable area of black or other off-color hair is a serious fault, which is a different sentence from a deep gold.",
    },
    {
      question: "Does dark mean field-bred?",
      answer:
        "No. GRCA’s coat-color review says color does not influence health, soundness, or purpose, and that a litter can contain many shades. The field-and-show article says to ask what the parents have done, not to read it off the ear.",
    },
    {
      question: "Are dark Goldens healthier or higher drive?",
      answer:
        "The color-and-temperament article is the club answer: shade is not health or temperament. GRCA says coat color does not sort purpose. Meet the adults. A dark coat does not train itself.",
    },
    {
      question: "Is setter red the same as dark gold?",
      answer:
        "People use “red” and “dark” as if they were one product. The red-Golden article is the Kennel Club’s “neither red nor mahogany” line next to the AKC’s “extremely dark is undesirable.” They are not a breed. Look at the dog in daylight.",
    },
  ],
  sections: [
    {
      heading: "Dark is a shade, not a type",
      paragraphs: [
        "The AKC standard asks for a rich, lustrous golden of various shades and says a predominant body color that is extremely pale or extremely dark is undesirable. Feathering may be lighter than the body. A light puppy whose color may deepen can be given some latitude. None of that creates a variety called the dark Golden.",
        "The color-standard article is the full plain-language reading. This page is the search that treats dark as a bloodline. GRCA’s coat-color review says none of the retriever coat colors influence health, soundness, or purpose. A litter can hold many shades. Pigment is not a pedigree.",
      ],
      links: [
        { href: "/library/akc-color-standard", label: "The AKC Golden color standard, in plain language" },
        { href: "/library/color-and-temperament", label: "Coat color does not predict temperament" },
      ],
    },
    {
      heading: "Field work is not a color",
      paragraphs: [
        "The standard also says the Golden is primarily a hunting dog, shown in hard working condition. That sentence is about the breed, not about the darkest puppy in the pen. The field-and-show article is how to ask whether a breeder has been selecting for field trials or for the conformation ring. Titles and clearances answer. The ear does not.",
        "A dark show dog and a lighter field dog both exist. Buying “the dark one” to get drive, or refusing a dark dog because you wanted a pet, is the cream-versus-field confusion from the other side.",
      ],
      links: [
        { href: "/library/field-and-show-golden-retrievers", label: "Field-bred and show-bred Golden Retrievers" },
        { href: "/library/cream-vs-field", label: "English Cream versus a field Golden" },
      ],
    },
    {
      heading: "What to look at instead",
      paragraphs: [
        "Parents’ hips, elbows, eyes, and heart. Temperament in the adult dogs. A coat you can brush, which every legal shade requires. The grooming article does not change because the gold is deep. Dirt shows differently. Shedding does not stop.",
        "Photos make dogs darker or redder than daylight. Ask for a video outside. A listing that charges more for dark is selling a preference. The parent-test article is the quality that has a record.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
        { href: "/library/red-golden-retrievers", label: "Red Golden Retrievers" },
      ],
    },
  ],
};
