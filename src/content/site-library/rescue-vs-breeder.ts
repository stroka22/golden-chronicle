import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const rescueVsBreeder: LibraryArticle = {
  slug: "rescue-vs-breeder",
  title: "Rescue or a breeder",
  description:
    "A decision frame for getting a Golden: what a screened litter can show you, what a CARE rescue can show you, and what neither one owes you.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["choosing-a-breeder-or-rescue", "grca-care", "ofa-lookup", "adopting-a-golden-retriever"],
  sources: [s.grcaParents, s.grcaCare, s.grcaEthics],
  faqs: [
    {
      question: "Is rescue the more ethical choice?",
      answer:
        "It is a different transaction. A careful breeder plans a litter and can show the parents’ health records. A CARE rescue places a dog who already needs a home. Both can be done honestly. A puppy mill and a scam ad are the failures, and they exist on both sides of the slogan.",
    },
    {
      question: "Which is cheaper?",
      answer:
        "This page will not quote either fee. The cost article says a high price is not proof of testing and a low price is not proof of a bargain. Ask what is included, then add the first-year veterinary costs, which you pay either way.",
    },
    {
      question: "I want a puppy. Does that end the rescue option?",
      answer:
        "Not always. Some rescues have puppies. They still may not have the parents’ OFA numbers. If parent clearances are the reason you want a puppy, a breeder who can show them is the path that has those documents. If a known adult temperament matters more, rescue is the path that has the dog.",
    },
    {
      question: "Can I do both searches at once?",
      answer:
        "Yes. Apply to a rescue and talk to breeders. Do not send a deposit to hold a place in both while you decide in a panic. The red-flag and scam articles are what to refuse while you wait.",
    },
  ],
  sections: [
    {
      heading: "What each path can actually prove",
      paragraphs: [
        "A breeder path, the way GRCA describes it, can show you both parents, their hips, elbows, eyes, and heart, and the house the puppy was born in. It cannot show you the adult personality with certainty, and it cannot promise the dog will not get cancer or a torn ligament. The code and the lookup articles are how you test the claim.",
        "A rescue path, through GRCA CARE, can show you the dog, the foster’s notes, and the veterinary work already done. It usually cannot show you the parents. The CARE and records articles are how you test that claim. An adult you can walk is information a puppy photograph does not contain.",
      ],
      links: [
        { href: "/library/grca-code-of-ethics", label: "The GRCA Code of Ethics" },
        { href: "/library/grca-care", label: "GRCA CARE" },
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
      ],
    },
    {
      heading: "The same dog, afterward",
      paragraphs: [
        "Either dog needs a veterinarian, training, a coat that sheds, and an emergency plan. The first-year cost article does not change because the dog was free. The insurance articles matter more if the rescue record already lists a diagnosis. The pre-existing article is that trap.",
        "Children, hours alone, and stairs are house facts. Bring them to the breeder interview and to the rescue application. A mismatch there is not fixed by the source of the dog.",
      ],
      links: [
        { href: "/library/first-year-vet-costs", label: "First-year veterinary costs" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
      ],
    },
    {
      heading: "How not to choose",
      paragraphs: [
        "Do not choose the puppy who is available this afternoon if you have not seen records. Do not choose the saddest photograph. Do not choose a color word. The English Cream and field-and-show articles are for after you know the dog is real.",
        "The choosing article is the longer version of this fork. This page is only the frame: proof you can read, a dog you can meet, and a person who will answer the phone after the money moves.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
        { href: "/library/puppy-scams", label: "Scam puppy ads" },
      ],
    },
  ],
};
