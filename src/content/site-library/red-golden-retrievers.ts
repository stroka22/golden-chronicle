import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const redGoldenRetrievers: LibraryArticle = {
  slug: "red-golden-retrievers",
  heroImage: {
    src: "/images/articles/dark-red-golden-retriever-autumn-meadow.webp",
    alt: "A dark red field-bred Golden Retriever standing alert in a golden-hour meadow with pine trees behind",
    caption: "A field-bred Golden showing a rich, deep-red coat.",
  },
  title: "Red Golden Retrievers",
  description:
    "Why “red Golden” is a sales phrase, what the Kennel Club excludes, and what the AKC calls extremely dark.",
  metaTitle: "Dark Red Golden Retrievers: What It Means · Golden Chronicle",
  metaDescription:
    "“Red Golden Retriever” is a sales phrase, not a breed. What the AKC standard says about very dark coats, and what the Kennel Club excludes.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["dark-goldens", "akc-color-standard", "english-cream-golden-retrievers", "british-vs-american"],
  sources: [s.akcStandard, s.kcGolden, s.grcaCoat],
  faqs: [
    {
      question: "Is a red Golden a separate breed?",
      answer:
        "No. The AKC registers one Golden Retriever. “Red” is not a variety in that standard. The Kennel Club standard allows any shade of gold or cream and says neither red nor mahogany. A listing that sells a red Golden as a type is using a word at least one major standard sets aside.",
    },
    {
      question: "What does the AKC say instead?",
      answer:
        "A rich, lustrous golden of various shades. A predominant body color that is extremely dark is undesirable, not a disqualification. A noticeable area of black or other off-color hair is a serious fault. Extremely dark gold and a patch of black are not the same sentence. The color-standard article is the rest.",
    },
    {
      question: "Are red Goldens field dogs?",
      answer:
        "Not by the coat. GRCA says color does not influence purpose. The dark-Golden article is the same mistake from the word dark. Ask what the parents have done.",
    },
    {
      question: "Are they healthier?",
      answer:
        "No club source used on this site says a redder coat is healthier, calmer, or longer-lived. The color-and-temperament article is that refusal. Clearances are the same list for every shade.",
    },
  ],
  sections: [
    {
      heading: "Red is a caption",
      paragraphs: [
        "The English Cream article is the pale version of this sale. “Red Golden” is the dark version. The Kennel Club standard, as the British-and-American article already quotes it, allows any shade of gold or cream and neither red nor mahogany. The AKC standard does not establish a red variety. It wants a rich golden and calls an extremely dark body color undesirable. Undesirable is ring language. It is not a new breed and it is not a ban.",
        "GRCA’s coat-color review says color does not influence health, soundness, or purpose. A litter can contain many shades. A kennel that prices “red” above gold is pricing a word.",
      ],
      links: [
        { href: "/library/akc-color-standard", label: "The AKC Golden color standard, in plain language" },
        { href: "/library/british-vs-american", label: "British, American, and the words that are not breeds" },
        { href: "/library/english-cream-golden-retrievers", label: "English Cream Golden Retrievers" },
      ],
    },
    {
      heading: "Look at the dog in daylight",
      paragraphs: [
        "Screens push gold toward orange. A deep gold in the sun may be the rich color the AKC describes, or it may be the extremely dark coat the standard calls undesirable. You cannot settle that from a filtered photo. Feathering may be lighter than the body. That lighter edge is not proof the dog is “really red.”",
        "A patch of black or off-color hair is the serious-fault sentence, not a stylish point. Ask to see it. Do not pay extra for it.",
        "Judge the coat in daylight, from the side, not only in a filtered photo. A shade name on a listing is sales language. Health tests and the parents still matter more than how dark the coat looks.",
      ],
      links: [
        { href: "/library/dark-goldens", label: "Dark Goldens" },
        { href: "/library/white-markings", label: "White markings" },
      ],
    },
    {
      heading: "The dog under the color",
      paragraphs: [
        "Temperament, health tests, and shedding do not come with the word red. The color-and-temperament article is the club language. The parent-test article is hips, elbows, eyes, and heart. The grooming article is the coat you will brush either way.",
        "If you like a deeper gold, like it as a preference. Buy the parents’ records and the adult dogs’ behavior. The shade is the least documented part of the ad.",
      ],
      links: [
        { href: "/library/color-and-temperament", label: "Coat color does not predict temperament" },
        { href: "/library/parent-health-tests", label: "What health tests should parents have?" },
      ],
    },
  ],
};
