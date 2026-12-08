import { sources } from "@/content/sources";
import type { Article } from "@/content/types";

export const hipAndElbowClearancesAt24Months: Article = {
  slug: "hip-and-elbow-clearances-at-24-months",
  title: "Hip and elbow clearances at 24 months",
  summary:
    "Why OFA final hip and elbow certification waits until a dog is at least 24 months old, how PennHIP differs, and what that means for owners and for anyone choosing a puppy.",
  stage: "adolescent",
  reviewed: "2026-12-06",
  readingMinutes: 3,
  sections: [
    {
      heading: "Hip and elbow dysplasia in brief",
      paragraphs: [
        "The Golden Retriever Club of America (GRCA) describes hip dysplasia as abnormal formation of the ball-and-socket hip joint. It is primarily inherited and believed to be influenced by multiple genes, although environmental factors, such as overfeeding that leads to rapid early growth, may also increase its risk and severity.",
        "Elbow dysplasia often first appears as front-leg lameness in young dogs, although signs can appear at any age, and it too is primarily inherited. With both conditions, many affected dogs show no outward signs for a long time, which is one reason screening x-rays matter.",
      ],
    },
    {
      heading: "Why the wait until 24 months",
      paragraphs: [
        "The Orthopedic Foundation for Animals (OFA), founded in 1966, evaluates hip and elbow x-rays and keeps a public, searchable database of results. A final OFA hip or elbow rating requires the dog to be at least 24 months old. GRCA puts it plainly: dogs must be 24 months of age to receive final hip and elbow certification.",
        "Hips and elbows keep developing as a young dog grows, so a final rating waits for the adult joint. A younger dog can still be x-rayed if your veterinarian has a concern, such as unexplained lameness, but that is a diagnostic question rather than a clearance.",
      ],
    },
    {
      heading: "PennHIP: a different method for hips",
      paragraphs: [
        "PennHIP is another way of evaluating hips, performed by PennHIP-trained veterinarians using its own x-ray method. According to Antech Imaging Services, which offers it, PennHIP testing is accurate in puppies as young as 16 weeks and gives an estimate of the risk of painful arthritis from hip dysplasia later in life.",
        "GRCA accepts either OFA or PennHIP for screening the hips of breeding dogs; the two procedures differ, but both are acceptable. PennHIP covers hips only, and elbows are evaluated through OFA.",
      ],
    },
    {
      heading: "What it means if you are choosing a puppy",
      paragraphs: [
        "Because final OFA ratings need dogs of at least 24 months, parents younger than that cannot yet have final OFA hip and elbow clearances. GRCA encourages all Golden breeders to do pre-breeding hip and elbow screening, and expects reputable breeders to share the results. Ask for them, and check them yourself on ofa.org.",
      ],
    },
    {
      heading: "What it means for your own Golden",
      paragraphs: [
        "If your Golden is a companion rather than a breeding dog, ask your veterinarian whether screening makes sense for them. Antech notes that, for pet dogs found to be at risk, early intervention can help prevent or lessen the severity of hip dysplasia.",
        "Whatever the x-rays show, the everyday habits are the same. GRCA notes that dysplastic dogs may still lead long, happy lives, and that regular, moderate exercise and weight control are important in managing all dogs with hip dysplasia, even those without symptoms.",
      ],
    },
  ],
  sources: [sources.grcaParents, sources.ofa, sources.pennhip],
  links: [
    {
      href: "/library/hip-dysplasia",
      label: "Hip dysplasia in Golden Retrievers",
      description: "OFA’s seven grades, what a limp means, and why a film is not a prediction of pain.",
    },
    {
      href: "/library/elbow-dysplasia",
      label: "Elbow dysplasia in Golden Retrievers",
      description: "The three joint problems under one label, and when a front-leg limp should not wait.",
    },
    {
      href: "/library/pennhip-and-ofa",
      label: "PennHIP and OFA hip screening",
      description: "How a distraction index differs from an OFA grade, and why a CHIC number is not a pass.",
    },
  ],
  related: ["reading-a-health-clearance"],
};
