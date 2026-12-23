import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const grcaCare: LibraryArticle = {
  slug: "grca-care",
  title: "GRCA CARE, how affiliation works",
  description:
    "What the Golden Retriever Club of America’s rescue committee is, and what an affiliated group is not promising you.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["adopting-a-golden-retriever", "rescue-vs-breeder", "puppy-scams", "first-30-days-rescue"],
  sources: [s.grcaCare],
  faqs: [
    {
      question: "Does CARE run one national rescue?",
      answer:
        "No. CARE, the Committee to Assist Rescue Efforts, is the club’s way of publishing criteria and a list of affiliated Golden Retriever rescues. Each group is its own organization, with its own dogs, fees, and rules. GRCA’s page remains the primary list.",
    },
    {
      question: "Is every good rescue on the list?",
      answer:
        "Not necessarily. Affiliation is a standard groups can meet, not a census of every decent foster. A group that is not listed has not been checked by that process. That is a reason to do more homework, not an automatic accusation. Start with the list when you can.",
    },
    {
      question: "Does affiliation mean this dog is healthy?",
      answer:
        "No. It means the organization met the club’s criteria for how a rescue operates. The dog still needs the records they actually have, and a veterinary exam after you bring them home. The medical-records article is what to request.",
    },
    {
      question: "Is Golden Chronicle’s directory the same list?",
      answer:
        "The rescue directory on this site repeats the public CARE list and links each group’s own site. It is not a second network, and a listing is not an endorsement. If the club’s page and a social post disagree, trust the club’s page and the group’s own site.",
    },
  ],
  sections: [
    {
      heading: "A committee and a list, not a kennel",
      paragraphs: [
        "The adoption article already says to start with GRCA CARE rather than a generic online ad. This page is the mechanism. The committee publishes criteria for affiliated rescues and a way to find them. You are not applying to GRCA for a dog. You are using GRCA to find a group, then applying to that group.",
        "Expect an application, references, and often a home visit or a long conversation. Those steps are the rescue protecting the dog. A group that hands you a Golden in a parking lot the day you email is not showing you the process the club’s materials describe.",
      ],
      links: [
        { href: "/library/adopting-a-golden-retriever", label: "Adopting a Golden Retriever" },
        { href: "/golden-retriever-rescues", label: "Golden Retriever rescues" },
      ],
    },
    {
      heading: "What to confirm on the group’s own site",
      paragraphs: [
        "Open the rescue’s website from the CARE list, not from an ad that borrowed the logo. Look for the dog you were offered. Ask what veterinary care is already done, what is not, and whether the fee includes it. Ask the return policy if the match is wrong. A rescue that wants the dog back is safer than a transfer that disappears once the fee is paid.",
        "The scam article is the payment app with no organization. CARE affiliation is one way to leave that world. It is not a background check you can skip reading.",
      ],
      links: [
        { href: "/library/puppy-scams", label: "Scam puppy ads" },
        { href: "/library/adoption-medical-records", label: "Medical records to request at adoption" },
      ],
    },
    {
      heading: "After the approval",
      paragraphs: [
        "The first 30 days are a transition, not a finished dog. The senior-adoption article is the older dog whose pace is the point. The rescue-versus-breeder article is the choice you already made if you are reading this. Neither path owes you a puppy who matches a photograph’s energy.",
        "If you want to help without adopting, ask the group what they actually need. Foster, transport, and funds are their words, not a generic donation button on a stranger’s post.",
      ],
      links: [
        { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
        { href: "/library/adopting-a-senior", label: "Adopting a senior Golden" },
        { href: "/library/rescue-vs-breeder", label: "Rescue or a breeder" },
      ],
    },
  ],
};
