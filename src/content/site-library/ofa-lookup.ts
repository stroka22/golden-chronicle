import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const ofaLookup: LibraryArticle = {
  slug: "ofa-lookup",
  heroImage: {
    src: "/images/articles/golden-retriever-vet-examining-back-and-hips.webp",
    alt: "A Golden Retriever standing calmly in a bright clinic while a veterinarian's hands rest along its back and hips",
    caption: "A calm hands-on exam of a Golden's back and hips.",
  },
  title: "How to look up a dog on OFA",
  description:
    "How to search the Orthopedic Foundation for Animals with a registered name or number, and what a missing dog usually means.",
  metaTitle: "OFA Lookup: Search a Dog’s Health Results · Golden Chronicle",
  metaDescription:
    "OFA database search: look up a dog by registered name or number, read the hip, elbow, eye, and heart results and dates, and know what “not found” can mean.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["pennhip-and-ofa", "what-chic-means", "reading-an-eye-clearance", "choosing-a-breeder-or-rescue"],
  sources: [s.ofa, s.grcaParents],
  faqs: [
    {
      question: "What do I type in the search box?",
      answer:
        "The dog’s full registered name, spelled the way the breeder gave it to you, or the registration number. GRCA tells buyers to verify parents in the OFA database rather than trust the phrase “health tested.” A call name, a kennel nickname, or a photo caption is not the search.",
    },
    {
      question: "The dog is not listed. Did they fail?",
      answer:
        "OFA’s public record, as this site already uses it from the club’s buyer guidance, includes normal results submitted since 1974, and abnormal results only when the owner allowed them to be released. A missing dog may never have been screened there, or an abnormal result may be unreleased. It is not a pass you are failing to find.",
    },
    {
      question: "Which lines should I read?",
      answer:
        "Hips, elbows, heart, and eyes, plus the dates. An eye result older than 12 months is not current under GRCA’s breeding rule. A hip number on a dog under 24 months is a preliminary, not a final certification. The CHIC article is why a single number at the top is not those four lines.",
    },
    {
      question: "Can I look up a puppy?",
      answer:
        "You look up the parents. An eight-week-old puppy does not have a final hip or elbow clearance. If a listing claims the puppy does, that listing is using the words wrong. The elbow article says the same thing.",
    },
  ],
  sections: [
    {
      heading: "Get the name before you get the story",
      paragraphs: [
        "Ask for the registered name and the registration number of the sire and of the dam. OFA’s public search is the check GRCA tells buyers to do themselves. Search the spelling you were given. If nothing comes up, try the number. If the breeder will not give you either, you cannot do the only lookup the club describes.",
        "Read every line, not the summary a website pasted above the photo. Dates matter as much as grades. The eye-clearance article is how to read cysts and a passing eye number. The PennHIP article is why a distraction index is not an OFA hip grade.",
      ],
      links: [
        { href: "/library/pennhip-and-ofa", label: "PennHIP and OFA hip screening" },
        { href: "/library/reading-an-eye-clearance", label: "Reading an eye clearance" },
      ],
    },
    {
      heading: "What “not found” is allowed to mean",
      paragraphs: [
        "A careful breeder will help you find the record. A missing listing is a question, not a verdict you invent. OFA’s own description, as used on this site’s breeder guidance, is that it is fair to assume the dog was not screened there or that an abnormal result was not released. Ask which of those it is. “We use a different clinic” is not an answer until you can see the report.",
        "Grandparents are extra. They do not replace the parents. A famous kennel name in the fifth generation does not put a hip grade on the dam.",
      ],
      links: [
        { href: "/library/hip-dysplasia", label: "Hip dysplasia in Golden Retrievers" },
        { href: "/library/elbow-dysplasia", label: "Elbow dysplasia in Golden Retrievers" },
      ],
    },
    {
      heading: "Write down what you found",
      paragraphs: [
        "Copy the name, the numbers, the dates, and whether each result is normal, preliminary, or abnormal. Bring that note to the puppy visit. The choosing article is the rest of the visit: contract, return policy, and the dogs you actually meet. A database does not socialize a puppy.",
        "Rescue dogs often have no parents to look up. That is not a moral failing. The adoption-records article is what you can still ask for. Do not pretend an OFA search of a call name from a shelter kennel card will produce a pedigree.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
        { href: "/library/adoption-medical-records", label: "Medical records to request at adoption" },
        { href: "/library/parent-health-tests", label: "Parent health tests for a Golden litter" },
      ],
    },
  ],
};
