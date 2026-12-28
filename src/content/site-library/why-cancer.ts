import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whyCancer: LibraryArticle = {
  slug: "why-cancer",
  title: "Why do Goldens get cancer?",
  description:
    "What GRCA and the Morris Animal Foundation actually say about inherited and environmental risk, and why a single percentage or a supplement is not an explanation.",
  metaTitle: "Why Goldens Get Cancer: What Research Says · Golden Chronicle",
  metaDescription:
    "Why do Golden Retrievers get cancer? What GRCA and the Morris Animal Foundation say about inherited and environmental risk factors, and what isn’t proven.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-28",
  related: ["hemangiosarcoma", "lymphoma", "common-health-issues", "lifetime-study-guide"],
  sources: [s.grcaCancerPdf, s.grcaCancer, s.morrisFaq, s.grcaHsaModiano, s.ucdavisHart2013],
  faqs: [
    {
      question: "Why are Golden Retrievers so prone to cancer?",
      answer:
        "The sources cited here do not give one reason. GRCA’s Rhonda Hovan writes that cancer in Goldens is partially inherited and partially not inherited, and that both inheritance and environmental exposures contribute. Morris Animal Foundation’s Lifetime Study is looking at nutritional, environmental, lifestyle, and genetic risk factors.",
    },
    {
      question: "Is cancer in Golden Retrievers genetic?",
      answer:
        "Partly. Hovan writes that inherited mutations can be the first steps toward cancer, giving a puppy a predisposition, while later steps happen during the dog’s life. A 2019 GRCA article by Dr. Jaime Modiano says hemangiosarcoma is not amenable to genetic management through breeding strategies.",
    },
    {
      question: "Is there one cause?",
      answer:
        "Not one that these sources will let a webpage name. Morris Animal Foundation built the Golden Retriever Lifetime Study to look for nutritional, environmental, lifestyle, and genetic risk factors for cancer and other diseases. A post that blames one food, one vaccine, or one lawn chemical is ahead of the research.",
    },
    {
      question: "Do hip and heart clearances prevent it?",
      answer:
        "No. GRCA’s breeding screenings cover hips, elbows, eyes, and heart. Goldens are not routinely screened for cancer. Clearances still matter. They are not a cancer warranty.",
    },
    {
      question: "Can I enroll my dog in the lifetime study?",
      answer:
        "No. The Foundation’s FAQ says enrollment is closed. Dogs joined from 2012 to 2015, and the cohort reached 3,044 Goldens. The study follows those dogs. It is not a test and it is not a forecast for your household.",
    },
    {
      question: "What can I do to lower the risk?",
      answer:
        "No one can guarantee prevention, but owners can lower some risks and catch changes early. Our guide to preventing cancer in Golden Retrievers covers lean body condition, spay and neuter timing, smoke and lawn chemical exposure, monthly lump checks, and senior exams.",
    },
  ],
  sections: [
    {
      heading: "Why do Golden Retrievers get cancer? The short answer",
      paragraphs: [
        "Nobody has named a single cause. In her GRCA article “Understanding Cancer in Golden Retrievers,” Rhonda Hovan writes that cancer in Goldens is “partially inherited, and partially not inherited,” and that neither inheritance nor environmental exposures alone cause it, but both contribute. Morris Animal Foundation describes the risk factors its Golden Retriever Lifetime Study is investigating in the same broad terms: nutritional, environmental, lifestyle, and genetic.",
        "So the honest answer to “why” is several kinds of risk, still being sorted out, not a single cause you can buy your way out of. If your question is what you can do about it, our prevention guide covers the steps owners can take to lower risk and catch cancer early.",
      ],
      links: [
        { href: "/knowledge/cancer-awareness-in-goldens", label: "How to prevent cancer in Golden Retrievers" },
      ],
    },
    {
      heading: "How common is cancer in Golden Retrievers?",
      paragraphs: [
        "Hovan writes that approximately 60 percent of Goldens will die from cancer, and that the breed’s cancer rate is just slightly less than double the rate in all dogs, which she gives as about one in three. She notes that the breed’s average lifespan is still in the same 10 to 11 year range as all breeds. She also writes that the elevated risk appears across Golden lines from different countries, which suggests something shared across the breed rather than one region’s environment.",
        "These are numbers about groups of dogs, not a forecast for yours.",
      ],
    },
    {
      heading: "Is cancer in Goldens genetic?",
      paragraphs: [
        "Partly. Hovan explains that inherited mutations can be the first steps toward cancer, giving a puppy a predisposition, while the next steps occur during the dog’s life. She also writes that the difference between a Golden that dies of cancer at 7 and one that lives to 14 is most often not under the control of inherited genes, and is more likely due to random mutations or environmental exposures.",
        "Dr. Jaime Modiano’s 2019 GRCA article on hemangiosarcoma says the risk seems compounded in several breeds, suggesting heritable traits contribute, but that current knowledge indicates the disease is not amenable to genetic management through breeding strategies. Morris Animal Foundation’s 2026 update describes a genome-wide study that identified a chromosomal region associated with hemangiosarcoma, with researchers still honing in on what is there.",
        "That is why GRCA’s breeding clearances, which cover hips, elbows, eyes, and heart, do not extend to cancer. Ask a breeder about the cancer history in a pedigree, and hear the limit of what any answer can promise.",
      ],
      links: [
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/what-chic-means", label: "What a CHIC number is, and is not" },
      ],
    },
    {
      heading: "What about environment and lifestyle?",
      paragraphs: [
        "Environment is the other half of Hovan’s picture. Research using Lifetime Study samples is exploring it: the Foundation’s 2026 update describes a University of Wisconsin-Madison study that found Goldens with lymphoma were significantly more likely to have been exposed to secondhand smoke than unaffected dogs. Findings like these are clues about risk, not proof of a single cause.",
        "Spay and neuter timing is also studied in this breed. UC Davis research found higher rates of certain cancers in some neutered Goldens than in intact dogs. That is one factor among several, and a decision to make with your veterinarian, not the reason Goldens get cancer.",
      ],
      links: [
        { href: "/library/spay-and-neuter-timing", label: "Spay and neuter timing" },
        { href: "/library/lifetime-study-guide", label: "The Golden Retriever Lifetime Study, a reader’s guide" },
      ],
    },
    {
      heading: "What is not a cause you can shop for",
      paragraphs: [
        "Dr. Modiano’s 2019 GRCA article says there are no known methods for effective prevention of hemangiosarcoma, and that altering lifestyle behaviors, eliminating exposure to toys or other factors in the environment, and feeding special diets have no effect on the risk of developing this disease. If a product claims to prevent this cancer, that claim is ahead of what these sources show. The grain-free article is a different heart question. It is not a cancer diet.",
      ],
      links: [
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
        { href: "/library/grain-free-diets-and-dcm", label: "Grain-free diets and DCM" },
      ],
    },
    {
      heading: "From “why” to “what now”",
      paragraphs: [
        "Understanding why does not change what helps day to day: knowing your dog’s normal, keeping your Golden lean, checking for lumps, and calling your vet about changes. The prevention guide walks through each of those steps, the warning signs to watch for, and the cancers Goldens are most prone to.",
        "Educational only, not veterinary advice.",
      ],
      links: [
        { href: "/knowledge/cancer-awareness-in-goldens", label: "How to prevent cancer in Golden Retrievers" },
        { href: "/library/lumps-and-bumps", label: "Lumps and bumps: when to see a vet" },
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
      ],
    },
  ],
};
