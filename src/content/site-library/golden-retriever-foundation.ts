import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverFoundation: LibraryArticle = {
  slug: "golden-retriever-foundation",
  title: "The Golden Retriever Foundation",
  description:
    "What the foundation says it funds, and how that differs from GRCA, from CARE, and from a rescue you can adopt from.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["what-a-parent-club-does", "grca-care", "lifetime-study-guide", "hemangiosarcoma-research"],
  sources: [s.goldenRetrieverFoundation, s.grcaAbout],
  faqs: [
    {
      question: "Is the foundation the same as the GRCA?",
      answer:
        "No. GRCA is the AKC parent club. The Golden Retriever Foundation is a separate organization. Its site describes a mission of research, rescue support, and education. It is not the club’s membership office.",
    },
    {
      question: "Can I adopt a dog from the foundation?",
      answer:
        "Not as if it were a kennel. The foundation says its rescue work is to foster and promote rehabilitation and placement of displaced Goldens. Dogs live with rescue groups. CARE is the club’s list of affiliated groups. Start there when you want a dog.",
    },
    {
      question: "Does a grant mean a treatment works?",
      answer:
        "No. Funding a study is not a result. The hemangiosarcoma and lifetime-study articles are how to read research without turning a donation page into a cure.",
    },
  ],
  sections: [
    {
      heading: "Three jobs, in the foundation’s words",
      paragraphs: [
        "The Golden Retriever Foundation’s site states a mission in three parts: research into diseases and genetic disorders that affect dogs and Golden Retrievers in particular; rescue, meaning support for rehabilitation and placement of displaced Goldens; and education.",
        "That is a grant-maker and an educator. It is not a veterinarian, and it is not a promise that a funded project will change your dog’s treatment. Ask your own clinic before you change a plan because a foundation page mentioned a disease.",
      ],
    },
    {
      heading: "Not the parent club, not CARE",
      paragraphs: [
        "The AKC names the Golden Retriever Club of America, founded in 1938, as the parent club. The club’s about page describes members as determining the standard, the code of ethics, and performance standards. The foundation sits beside that world. It does not replace the code a buyer can check.",
        "Rescue placement still runs through groups. The CARE article is how affiliation works, and why a list is not a health guarantee.",
      ],
      links: [
        { href: "/library/what-a-parent-club-does", label: "What a parent club does" },
        { href: "/library/grca-care", label: "GRCA CARE" },
      ],
    },
    {
      heading: "How to read a research gift",
      paragraphs: [
        "A tribute gift or a research grant is a donation. It does not enroll your dog in a study, and it does not publish a survival number this site will repeat. The lifetime-study guide is the Morris Animal Foundation project people mix up with breed-club grants. They are different organizations.",
        "If you are looking for a dog, the foundation’s name on a website is not a breeder credential. Parent clearances are still hips, elbows, heart, and eyes.",
      ],
      links: [
        { href: "/library/lifetime-study-guide", label: "The lifetime study" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
  ],
};
