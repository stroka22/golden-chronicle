import { sources } from "@/content/sources";
import type { GuideChapter } from "@/content/types";

export const breederOrRescue: GuideChapter = {
  slug: "breeder-or-rescue",
  chapter: 2,
  title: "Breeder or rescue?",
  summary:
    "Two good paths to a Golden. How to find a responsible breeder through GRCA’s local clubs, how to find a Golden Retriever rescue through GRCA’s CARE committee, and what each path asks of you.",
  reviewed: "2026-12-06",
  readingMinutes: 3,
  healthNote: false,
  sections: [
    {
      heading: "Two good paths",
      paragraphs: [
        "There is no single right way to bring a Golden home. A well-bred puppy from a responsible breeder and a Golden from a dedicated rescue can both become the dog of a lifetime. What matters is choosing carefully, and choosing a source that puts the dogs first.",
        "The Golden Retriever Club of America (GRCA) reminds buyers that a Golden is a long-term commitment and should not be an impulse decision. Whichever path you take, expect to be asked questions, and to ask plenty of your own.",
      ],
    },
    {
      heading: "Finding a responsible breeder",
      paragraphs: [
        "GRCA is the national club for the breed. On its Find a Golden pages, it suggests contacting a local puppy referral through its list of local Golden Retriever clubs, and offers information officers for any remaining questions. Puppy referral volunteers can tell you more about buying from a reputable breeder in your area.",
        "GRCA describes responsible breeders as people who work hard to produce healthy, socialized puppies, interview potential buyers, do home checks, and remain a resource for buyers for the life of the dog. A good breeder also screens the parents for inherited conditions and shares the results, which the next chapter explains.",
      ],
    },
    {
      heading: "Considering rescue",
      paragraphs: [
        "Goldens of every age come into rescue: some young and boisterous, some older and settled, some with health needs. Many breed rescues place dogs in foster homes before adoption, so the rescue can often tell you a good deal about how a dog behaves with people, children, and other animals.",
        "GRCA’s Committee to Assist Rescue Efforts, known as GRCA CARE, supports a network of Golden Retriever rescues that meet published criteria for affiliation, and GRCA publishes a list of affiliated rescues by state, with links to their websites. Expect an application, a conversation, and often a home visit. Those steps help a rescue match the right dog to the right family.",
      ],
    },
    {
      heading: "What each path asks of you",
      paragraphs: [
        "A breeder’s puppy usually means waiting for a planned litter, sometimes for a long while, followed by the full work of raising a puppy. A rescue may let you skip some puppy stages, but the dog comes with a history you will learn about gradually. Both ask for patience, honesty about your home and schedule, and a commitment that lasts the dog’s whole life.",
      ],
    },
    {
      heading: "Where to look on this site",
      paragraphs: [
        "Golden Chronicle’s rescue directory lists the GRCA CARE groups and additional groups whose own sites were checked, and it links each group’s own site. The breeder page explains the health clearances GRCA asks about and links member clubs’ referral pages. Neither page names individual breeders, and neither is an endorsement. GRCA’s own pages remain the primary sources.",
      ],
    },
  ],
  sources: [sources.grcaFindAGolden, sources.grcaCare],
  links: [
    {
      href: "/golden-retriever-rescues",
      label: "Golden Retriever rescues",
      description: "Golden Retriever rescues by state, each card linking to the group’s own site.",
    },
    {
      href: "/golden-retriever-breeders",
      label: "Finding a responsible breeder",
      description: "GRCA health clearances, questions to ask, and member-club referral pages. No individual breeders.",
    },
    {
      href: "/library/adopting-a-golden-retriever",
      label: "Adopting a Golden Retriever",
      description: "How GRCA CARE listings work, what to ask a rescue, and what an adult dog’s record can tell you.",
    },
  ],
};
