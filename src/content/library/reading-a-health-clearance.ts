import { sources } from "@/content/sources";
import type { Article } from "@/content/types";

export const readingAHealthClearance: Article = {
  slug: "reading-a-health-clearance",
  title: "Reading a health clearance: OFA, CHIC, and PennHIP explained",
  summary:
    "A plain-English guide to the screenings GRCA recommends for the parents of a litter, what OFA, CHIC, and PennHIP mean, and how to look up a dog’s results yourself.",
  metaTitle: "How to Read OFA, CHIC & PennHIP Results · Golden Chronicle",
  metaDescription:
    "How to read a Golden Retriever health clearance: what OFA, CHIC, and PennHIP mean, which parent screenings GRCA recommends, and how to look results up.",
  stage: "all",
  reviewed: "2026-12-25",
  readingMinutes: 4,
  sections: [
    {
      heading: "What a clearance is, and is not",
      paragraphs: [
        "A health clearance is the published result of a screening exam for an inherited condition. The Golden Retriever Club of America (GRCA) expects reputable breeders to screen the parents of a litter and to share the results with prospective puppy buyers, and the GRCA Code of Ethics asks that hip, elbow, eye, and heart results be placed in the public record on searchable databases.",
        "Clearances lower risk; they cannot remove it. GRCA notes that risk can never be zero, and that some conditions, including hypothyroidism, epilepsy, skin disease, and cancer, are not routinely screened for in the breed. Buyers should feel free to ask a breeder about those too.",
      ],
    },
    {
      heading: "The screenings GRCA recommends for parents",
      paragraphs: ["GRCA’s guide to health screenings for the parents of a litter covers four areas:"],
      bullets: [
        "Hips: x-rays evaluated by the Orthopedic Foundation for Animals (OFA) or by PennHIP. Final OFA certification requires the dog to be at least 24 months old.",
        "Elbows: x-rays evaluated by OFA, again final only at 24 months or older.",
        "Eyes: an exam by a board-certified veterinary ophthalmologist, certified through OFA or CERF. Eye exams are valid for 12 months, and GRCA recommends repeating them every year for the lifetime of any dog that has been bred.",
        "Heart: an exam by a board-certified veterinary cardiologist when the dog is over 12 months old, with normal results certified by OFA.",
      ],
    },
    {
      heading: "Beyond the big four",
      paragraphs: [
        "The American Kennel Club’s Golden Retriever page also lists a DNA test for neuronal ceroid lipofuscinosis (NCL) among the health tests recommended by the national breed club. GRCA adds that a few families of Goldens carry genes for progressive retinal atrophy (PRA), an inherited eye disease, and that DNA tests help breeders working with those lines avoid producing affected puppies.",
      ],
    },
    {
      heading: "A short glossary",
      paragraphs: ["The terms you are most likely to meet:"],
      bullets: [
        "OFA: the Orthopedic Foundation for Animals, founded in 1966. It evaluates x-rays and exam results and keeps the most widely used public database of them.",
        "OFA hip grades: OFA sorts hips into seven grades. Excellent, Good, and Fair are within normal limits. Borderline means the hips could not be placed clearly as normal or dysplastic. Mild, Moderate, and Severe are considered dysplastic.",
        "Preliminary: an OFA evaluation done before 24 months of age. It is useful information, but it is not a final clearance.",
        "PennHIP: a different way of evaluating hips, accurate in puppies from 16 weeks, that measures how loose the hip joint is. GRCA accepts either OFA or PennHIP for hips.",
        "CHIC: the Canine Health Information Center, created by OFA with participating breed clubs. A dog earns CHIC certification when it has been screened for every test the breed’s parent club recommends and the results are public. A CHIC number shows that the testing was done; it does not, on its own, mean every result was normal.",
        "Board-certified: a veterinarian who has completed specialist training and certification, such as a veterinary ophthalmologist or cardiologist.",
      ],
    },
    {
      heading: "How to look up a dog on ofa.org",
      paragraphs: [
        "GRCA notes that a breeder’s claim of “all their clearances” can usually be checked on the OFA website, and that reputable breeders should not hesitate to give you what you need to do it.",
      ],
      bullets: [
        "Ask the breeder for each parent’s full registered name, spelled exactly, and registration number. GRCA’s 2024 pigmentary uveitis alert notes that searching by AKC registration number is easiest.",
        "Search for each dog on ofa.org and open its record.",
        "Check that hips, elbows, eyes, and heart are all there, and note each result and the dog’s age when tested.",
        "Look at the date of the most recent eye exam. An eye exam more than 12 months old has expired, and GRCA’s alert says expired eye exams should be viewed with suspicion.",
        "Look further back if you can. GRCA notes that clearances on grandparents, great-grandparents, and beyond add further layers of protection, and a dog’s OFA page offers a combined health pedigree view.",
      ],
    },
    {
      heading: "Questions worth asking",
      paragraphs: [
        "If a result is missing, preliminary rather than final, or out of date, ask why; there may be a good answer. If a parent’s or grandparent’s eye exam notes multiple uveal cysts, GRCA’s 2024 alert describes that finding as an early warning flag worth weighing seriously. And ask about anything else on your mind: GRCA calls the exchange of health information between breeders and buyers an expected and customary practice.",
        "Once the dog is home, keep copies of the parents’ clearances with later vaccine records and test results. A free Chronicle to keep all your Golden's records and memories in one safe place.",
      ],
    },
  ],
  sources: [sources.grcaParents, sources.grcaHealth, sources.ofa, sources.pennhip, sources.akcGolden],
  links: [
    {
      href: "/library/pennhip-and-ofa",
      label: "PennHIP and OFA hip screening",
      description: "A closer look at the distraction index, the hip-extended grade, and what CHIC does not mean.",
    },
    {
      href: "/library/subvalvular-aortic-stenosis",
      label: "Subvalvular aortic stenosis in Golden Retrievers",
      description: "Why the heart clearance waits until 12 months and what a cardiologist’s exam is for.",
    },
    {
      href: "/chronicles",
      label: "Create your Chronicle.",
      description: "A free Chronicle to keep all your Golden's records and memories in one safe place.",
    },
  ],
  related: ["hip-and-elbow-clearances-at-24-months", "eyes-and-pigmentary-uveitis"],
};
