import { sources } from "@/content/sources";
import type { GuideChapter } from "@/content/types";

export const readingHealthClearances: GuideChapter = {
  slug: "reading-health-clearances",
  chapter: 3,
  title: "Reading health clearances",
  summary:
    "What GRCA recommends for the parents of every litter, why final hip and elbow clearances wait until 24 months, and how to check a breeder’s claims yourself.",
  reviewed: "2026-12-06",
  readingMinutes: 2,
  healthNote: true,
  sections: [
    {
      heading: "Why clearances come first",
      paragraphs: [
        "Before you fall for a litter, look at the parents’ health records. The Golden Retriever Club of America (GRCA) expects reputable breeders to screen the parents of a litter for certain inherited diseases and to disclose the results to prospective buyers. Screening cannot guarantee a healthy puppy, but GRCA explains that health testing across several generations of ancestors offers the best possible chance that a puppy will not develop these genetic diseases.",
      ],
    },
    {
      heading: "What GRCA recommends for both parents",
      paragraphs: ["Ask for results on both the mother and the father:"],
      bullets: [
        "Hips, evaluated by the Orthopedic Foundation for Animals (OFA) or by PennHIP.",
        "Elbows, evaluated by OFA.",
        "Eyes, examined by a board-certified veterinary ophthalmologist. Eye exams are valid for 12 months, so look for a recent one.",
        "Heart, examined by a board-certified veterinary cardiologist after the dog is 12 months old.",
      ],
    },
    {
      heading: "Why 24 months matters",
      paragraphs: [
        "GRCA notes that dogs must be 24 months old to receive final hip and elbow certification. A parent younger than that can only have preliminary results, so ask about the parents’ ages as well as their results. PennHIP, a different method for evaluating hips, can be done from 16 weeks, and GRCA accepts either OFA or PennHIP for hips.",
        "Clearances belong to the parents, and ideally to the grandparents and beyond. Your puppy’s own hips and elbows cannot receive final OFA ratings until they are 24 months old.",
      ],
    },
    {
      heading: "Check it yourself",
      paragraphs: [
        "GRCA says clearance claims can usually be verified on the OFA website by searching for the dog’s full registered name, spelled exactly, or its registration number, and that reputable breeders should not hesitate to share that information. Look up both parents before you commit. If a result cannot be found, ask why.",
        "Phrases such as “vet checked” or “healthy parents” are not the same as clearances. A breeder who welcomes the question is a good sign.",
      ],
    },
    {
      heading: "Learn the vocabulary",
      paragraphs: [
        "OFA grades, CHIC numbers, PennHIP results, and expired eye exams can be confusing at first. Our Library guide to reading a health clearance explains each one in plain English, with step-by-step help searching OFA.",
      ],
    },
  ],
  sources: [sources.grcaParents, sources.ofa, sources.pennhip],
  library: ["reading-a-health-clearance", "hip-and-elbow-clearances-at-24-months"],
};
