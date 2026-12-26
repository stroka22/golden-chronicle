import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whatChicMeans: LibraryArticle = {
  slug: "what-chic-means",
  heroImage: {
    src: "/images/articles/golden-retriever-health-tested-portrait-park.webp",
    alt: "A healthy adult Golden Retriever with bright, clear eyes sitting on a sunlit park path framed by evergreens",
    caption: "A healthy, vibrant adult Golden Retriever.",
  },
  title: "What a CHIC number does not mean",
  description:
    "Why an OFA CHIC number means the parent club’s tests were done and made public, not that every result was normal.",
  metaTitle: "What Is a CHIC Number for Dogs? · Golden Chronicle",
  metaDescription:
    "A CHIC number means the parent club’s health tests were done and made public, not that every result was normal. What to read on the record.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["ofa-lookup", "pennhip-and-ofa", "reading-an-eye-clearance", "cardiac-clearances"],
  sources: [s.ofaChic, s.grcaParents],
  faqs: [
    {
      question: "Does CHIC mean the hips passed?",
      answer:
        "No. OFA says a CHIC number means the dog completed every screening the parent club requires and the owner released the results to the public. It does not mean the results were normal. Open the record and read the hip grade, the elbows, the eyes, and the heart.",
    },
    {
      question: "If the requirements change, is an old number revoked?",
      answer:
        "OFA says old numbers are not revoked. They meant the dog was complete under the requirements at that time. A number from years ago is not a promise that today’s Golden list was finished, and it does not refresh an eye exam.",
    },
    {
      question: "Is a microchip required?",
      answer:
        "OFA says permanent identification, a microchip or a tattoo, is required for CHIC. A number without a way to match it to the dog in front of you is a weaker document. Ask to see the chip scanned if you are buying the dog.",
    },
    {
      question: "Can a dog have clearances and no CHIC number?",
      answer:
        "Yes. CHIC is the package: every required test, publicly released. A dog can have a public hip grade and still lack a CHIC number if something else was not done or not released. Read the lines either way.",
    },
  ],
  sections: [
    {
      heading: "A completion badge, not a grade",
      paragraphs: [
        "CHIC is the Canine Health Information Center, the program OFA runs with parent clubs. For a Golden, the number means the screenings that club required were recorded and the owner let the public see them, including results that are not normal. The PennHIP article already states OFA’s point: the number does not imply normal results. It implies you are allowed to read them.",
        "That is why a listing that stops at “CHIC #12345” has not finished the sentence. Click through. The ofa-lookup article is how. If the hip line says moderate dysplasia and the CHIC number is real, both things are true.",
        "Save the public record when you look it up, including the date of each exam. It is easier to ask about a result when you and the breeder are looking at the same lines.",
      ],
      links: [
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
        { href: "/library/pennhip-and-ofa", label: "PennHIP and OFA hip screening" },
      ],
    },
    {
      heading: "What you still have to read",
      paragraphs: [
        "Hips, elbows, heart, and eyes are the four GRCA keeps sending buyers back to. A CHIC record should show them, with dates. An eye exam expires. A preliminary hip on a dog under 24 months is not a final hip. A basic cardiac listen is not the same document as an advanced clearance with an echocardiogram. Those articles are the differences. The number on the wallet card does not collapse them.",
        "DNA tests may appear too. They do not replace the four exams. The DNA article is which genes have a test and which diseases do not.",
      ],
      links: [
        { href: "/library/cardiac-clearances", label: "Cardiac clearances" },
        { href: "/library/reading-an-eye-clearance", label: "Reading an eye clearance" },
        { href: "/library/dna-tests", label: "DNA tests for Golden Retrievers" },
      ],
    },
    {
      heading: "How to use the number in a conversation",
      paragraphs: [
        "Thank the breeder for a public record. Then ask them to walk you through any result that is not normal, and any parent who is too young for a final orthopedic number. Honesty about a mild finding is more useful than a missing dog. The code-of-ethics article is what the club asks members to disclose.",
        "A rescue dog will often have no CHIC number because the parents are unknown. Do not treat that as the same problem as a breeder who hides one. The adoption article is the other door.",
      ],
      links: [
        { href: "/library/grca-code-of-ethics", label: "The GRCA Code of Ethics" },
        { href: "/library/adopting-a-golden-retriever", label: "Adopting a Golden Retriever" },
      ],
    },
  ],
};
