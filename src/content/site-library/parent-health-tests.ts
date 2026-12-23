import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const parentHealthTests: LibraryArticle = {
  slug: "parent-health-tests",
  title: "What health tests should Golden parents have?",
  description:
    "The screenings GRCA’s code asks of breeding dogs in the United States, and what a CHIC number does not promise.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grca-code-of-ethics", "what-chic-means", "ofa-lookup", "breeder-visit-questions"],
  sources: [s.grcaEthics, s.ofaChic],
  faqs: [
    {
      question: "What is the minimum list?",
      answer:
        "For dogs in the United States, GRCA’s code says hips by OFA or PennHIP at 24 months or older, elbows by OFA at 24 months or older, a heart report at 12 months or older from a cardiology diplomate, and an eye report from an ophthalmology diplomate within 12 months before a breeding. Results should be public. Dogs who produce puppies should keep having yearly eye exams.",
    },
    {
      question: "Does a CHIC number mean the parents are healthy?",
      answer:
        "No. OFA says a CHIC number means the dog completed every screening the parent club requires and the owner released the results. It does not mean the results were normal. Open the record. Read the hips, the elbows, the eyes, and the heart.",
    },
    {
      question: "The parents are under two. Can they be finished?",
      answer:
        "Final hip and elbow numbers wait until 24 months. A younger dog can only have preliminary orthopedic results. GRCA’s code also says breeding dogs are generally not mature until about two years. A litter from a very young dam is a question before you open the database.",
    },
    {
      question: "Do these tests prevent cancer?",
      answer:
        "No. The common-health article says no parental clearance rules cancer out. Hips, elbows, eyes, and heart are the conditions those screenings can evaluate. Ears, allergies, and cancer are not on that warranty.",
    },
  ],
  sections: [
    {
      heading: "The list the parent club prints",
      paragraphs: [
        "GRCA’s code of ethics is a guideline for its members, and it is specific about screening for dogs in the United States. Hips by OFA or PennHIP at 24 months or older. Elbows by OFA at 24 months or older. PennHIP does not replace elbows. Heart by a diplomate in cardiology at 12 months or older. Eyes by a diplomate in ophthalmology within 12 months before the breeding, and yearly for life after the dog has produced puppies. Results should be public. PennHIP does not publish itself, so the code says those results still go in an approved database.",
        "A general practitioner’s listen is not the heart evaluation that code describes. The cardiac article is that difference. An eye form from three years ago is not the eye evaluation. The eye article is why “clear” expires.",
      ],
      links: [
        { href: "/library/grca-code-of-ethics", label: "The GRCA code of ethics" },
        { href: "/library/cardiac-clearances", label: "Cardiac clearances" },
        { href: "/library/reading-an-eye-clearance", label: "How to read an eye clearance" },
      ],
    },
    {
      heading: "Look it up. Do not take the listing’s word.",
      paragraphs: [
        "Ask for the registered names and numbers of both parents, then open OFA yourself. The lookup article is how. Compare what you were told with what the record shows. A breeder who will not give you the names has ended the health conversation.",
        "OFA says a CHIC number means the required screenings were done and made public, not that every result was normal. Thank them for a public record, then ask about any result that is not normal. Honesty about a mild finding is more useful than a missing dog. Old CHIC numbers are not revoked, and they are not a promise that today’s list was finished.",
      ],
      links: [
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
        { href: "/library/what-chic-means", label: "What a CHIC number is, and is not" },
        { href: "/library/pennhip-and-ofa", label: "PennHIP and OFA hip screening" },
      ],
    },
    {
      heading: "What the list cannot do",
      paragraphs: [
        "Clearances reduce risk for the conditions they measure. They do not make a puppy immune to ears, skin, or cancer. The why-cancer article is that limit. A DNA test is a different drawer. The DNA article is why a panel is not a substitute for the hips and the eyes.",
        "A rescue puppy often has no parental record because the parents are unknown. That is not the same failure as a breeder who hides one. The adoption-records article is the folder you ask for instead. Either way, the veterinarian in the first week knows more about the dog in front of you than a database knows about a promise.",
      ],
      links: [
        { href: "/library/why-cancer", label: "Why do Goldens get cancer?" },
        { href: "/library/dna-tests", label: "DNA tests" },
        { href: "/library/breeder-visit-questions", label: "Questions to ask a Golden breeder" },
      ],
    },
  ],
};
