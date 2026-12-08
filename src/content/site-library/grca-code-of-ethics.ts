import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const grcaCodeOfEthics: LibraryArticle = {
  slug: "grca-code-of-ethics",
  title: "The GRCA Code of Ethics",
  description:
    "What Golden Retriever Club of America members agree to, which health reports the code names, and what a code cannot enforce.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["choosing-a-breeder-or-rescue", "breeder-visit-questions", "cardiac-clearances", "pennhip-and-ofa"],
  sources: [s.grcaEthics, s.grcaParents],
  faqs: [
    {
      question: "Is the code a law?",
      answer:
        "No. It is a guideline for GRCA members. New members agree to it when they join, and members reaffirm it when they renew. A non-member can still breed a litter. The code tells you what the parent club asks of its own people. It does not shut anyone else’s website down.",
    },
    {
      question: "What health reports does it name?",
      answer:
        "For dogs in the United States: hips by OFA or PennHIP at 24 months or older, elbows by OFA at 24 months or older, a heart report at 12 months or older from a cardiology diplomate, and an eye report from an ophthalmology diplomate within 12 months before a breeding. Results should be public. Dogs who produce puppies should keep having yearly eye exams for life. PennHIP does not publish itself, so the code says those results still go in an approved database.",
    },
    {
      question: "Does membership prove this litter was screened?",
      answer:
        "No. Membership means the person agreed to the code. The OFA record is what shows the screening. Look up the parents. A club roster is not a hip grade.",
    },
    {
      question: "What else is in it besides health tests?",
      answer:
        "The code says breeding dogs should be stable, friendly, and trainable, with breed-typical conformation and overall good health, and that they are generally not mature until about two years. Members should be honest, including when a screening was not done, should not sell at auction or to brokers, and should be prepared to take a dog back or help rehome it. Written contracts are encouraged.",
    },
  ],
  sections: [
    {
      heading: "A promise members make to the club",
      paragraphs: [
        "The Golden Retriever Club of America does not publish a national list of approved breeders. The code is the standard it asks members to meet. Read it as a checklist you can test, not as a seal on a website banner. Temperament, honesty, and a take-back are as much the document as the hip form.",
        "“About two years” is the code’s maturity line. A litter from a very young dam is a question even before you open OFA. Final hip and elbow numbers also wait until 24 months, so a young parent can only have preliminary orthopedic results. The choosing article is how that fits the rest of the visit.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
        { href: "/library/breeder-visit-questions", label: "Questions for a breeder visit" },
      ],
    },
    {
      heading: "The four reports, in the code’s words",
      paragraphs: [
        "Hips: OFA or PennHIP at 24 months or older, recorded where you can see them. Elbows: OFA at 24 months or older. PennHIP does not replace elbows. Heart: a diplomate in cardiology, at 12 months or older. Eyes: a diplomate in ophthalmology, within 12 months before the breeding, and yearly for life after the dog has produced puppies. The cardiac article is why a general practitioner’s listen is a different database. The eye article is why “clear” last year is not clear this year.",
        "DNA tests are additional. The code names examples. They do not cross off the four reports. The DNA article is the list.",
      ],
      links: [
        { href: "/library/cardiac-clearances", label: "Cardiac clearances" },
        { href: "/library/reading-an-eye-clearance", label: "Reading an eye clearance" },
        { href: "/library/dna-tests", label: "DNA tests for Golden Retrievers" },
      ],
    },
    {
      heading: "What you can check, and what you cannot",
      paragraphs: [
        "You can look up the parents. You can ask whether the breeder is a member and whether they will take the dog back. You can read the contract before you pay. You cannot make the club discipline someone from a webpage, and you should not treat a non-member who shows the same records as automatically worse than a member who will not show them. Records first.",
        "The red-flag article is the listing that fails this list in public: no names, a puppy “already cleared,” payment only by wire, no visit. The code is the positive version of that list.",
      ],
      links: [
        { href: "/library/puppy-listing-red-flags", label: "Red flags in a puppy listing" },
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
      ],
    },
  ],
};
