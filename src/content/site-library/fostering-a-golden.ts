import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const fosteringAGolden: LibraryArticle = {
  slug: "fostering-a-golden",
  title: "Fostering a Golden Retriever",
  description:
    "What a foster home is asked to be, and what GRCA CARE affiliation does not promise about the dog or the group.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grca-care", "adopting-a-golden-retriever", "first-30-days-rescue", "rescue-vs-breeder"],
  sources: [s.grcaCare],
  faqs: [
    {
      question: "Does fostering mean I will adopt the dog?",
      answer:
        "Not unless you and the group both agree. A foster home is temporary care while the group looks for a permanent home. Falling in love is common. It is not the job description.",
    },
    {
      question: "Does CARE assign me a dog?",
      answer:
        "No. CARE is a committee and a list of affiliated groups. Each group is its own organization, with its own dogs and its own rules. You apply to a group, not to a national kennel.",
    },
    {
      question: "What if the dog is not what the listing said?",
      answer:
        "Tell the group what you actually see. A foster who hides a bite, a limp, or a house-training gap is how the next family gets surprised. Unknown history is allowed. A polished story is not required.",
    },
  ],
  sections: [
    {
      heading: "Temporary care, not a second owner",
      paragraphs: [
        "A foster home keeps a dog safe, fed, and observed until the rescue places them. You do not get to change the adoption rules, promise the dog to a friend, or skip the veterinary plan the group already started. If you cannot follow the group’s rules, do not take the dog.",
        "The Golden Retriever Club of America describes CARE as a committee that publishes criteria and a list of affiliated rescues. Affiliation is not a health guarantee and not one national network. Start with that list, then read the group’s own page.",
      ],
      links: [{ href: "/library/grca-care", label: "GRCA CARE" }],
    },
    {
      heading: "Be honest about your house",
      paragraphs: [
        "Tell the group about children, other dogs, cats, stairs, and how many hours the house is empty. A Golden who cannot be left alone is a bad fit for a foster who works twelve-hour days, even if the foster is kind. The alone-time and multi-dog articles are the questions to answer before you say yes.",
        "The first weeks look like the first 30 days of an adoption: quiet, a routine, and no parade of visitors. You are learning the dog so the group can describe them accurately.",
      ],
      links: [
        { href: "/library/can-goldens-be-left-alone", label: "Being left alone" },
        { href: "/library/multi-dog-households", label: "Multi-dog households" },
        { href: "/library/first-30-days-rescue", label: "The first 30 days" },
      ],
    },
    {
      heading: "What you report",
      paragraphs: [
        "Food, stool, sleep, fear, and how the dog is with people and other animals are the notes that matter. A limp is a call to the group and a veterinarian, not a weekend to walk off. Do not start a new food, a new supplement, or a training method the group did not ask for.",
        "If you are hoping to adopt rather than foster, say so. The adoption article is that path. Fostering to meet the dog is fair only when the group agrees it is fair.",
      ],
      links: [{ href: "/library/adopting-a-golden-retriever", label: "Adopting a Golden" }],
    },
  ],
};
