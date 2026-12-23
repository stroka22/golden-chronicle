import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const dnaTests: LibraryArticle = {
  slug: "dna-tests",
  title: "DNA tests for Golden Retrievers",
  description:
    "Which Golden diseases have a gene test, which do not, and why a clear panel does not replace hips, elbows, heart, or eyes.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["progressive-retinal-atrophy", "ichthyosis", "ofa-lookup", "choosing-a-breeder-or-rescue"],
  sources: [s.grcaDna, s.grcaParents, s.grcaEthics],
  faqs: [
    {
      question: "Does a DNA panel replace OFA?",
      answer:
        "No. GRCA’s DNA summary says there is no established DNA test for hip dysplasia, elbow dysplasia, or the common inherited heart diseases of Goldens, and none for most inherited eye diseases. The hips, elbows, heart, and eyes are still the exams. A swab does not photograph a joint.",
    },
    {
      question: "Which PRA tests are the Golden ones?",
      answer:
        "The summary names prcd-PRA, GR-PRA1, and GR-PRA2. The code also names prcd-PRA and GR-PRA1 among examples. Match the lab’s abbreviation to those names. A “PRA clear” line with no gene name is incomplete. The PRA article is the disease, including why a yearly eye exam still matters.",
    },
    {
      question: "What is a carrier?",
      answer:
        "For these recessive tests, a carrier has one copy and is not the affected dog. GRCA’s parent-screening page says a carrier of PRA may be bred to a dog who tested normal, and that those puppies are not at elevated risk of that disease. Affected puppies are avoided when at least one parent is clear. The club does not say to remove every carrier from the breed.",
    },
    {
      question: "Is ichthyosis on the same list?",
      answer:
        "Yes. The summary names Golden Retriever Ichthyosis 1, ICH1, and a second form, ICH2. ICH1 is the common one. The ichthyosis article is the skin disease. A coat that looks fine at eight weeks is not the test.",
    },
  ],
  sections: [
    {
      heading: "Tests for specific genes, not for the breed",
      paragraphs: [
        "GRCA’s DNA summary is a list of genes, not a certificate of health. The tests that exist include prcd-PRA, GR-PRA1, GR-PRA2, ichthyosis forms ICH1 and ICH2, and neuronal ceroid lipofuscinosis, NCL. NCL, the summary says, is progressive and fatal, and ideally every Golden used for breeding is tested for the Golden form. Carriers should be disclosed and not produce affected puppies.",
        "There is no DNA test on that summary that clears hips, elbows, or the heart diseases people mean by SAS. Pigmentary uveitis does not have a test breeders can use to be sure of avoiding it. The eye-clearance article is the tool that exists instead: the ophthalmologist, every year.",
      ],
      links: [
        { href: "/library/progressive-retinal-atrophy", label: "Progressive retinal atrophy" },
        { href: "/library/ichthyosis", label: "Ichthyosis in Golden Retrievers" },
        { href: "/knowledge/eyes-and-pigmentary-uveitis", label: "Eyes and pigmentary uveitis" },
      ],
    },
    {
      heading: "How to read a lab report",
      paragraphs: [
        "Ask which genes were run, and read clear, carrier, and affected as three different words. A puppy’s own panel, if one was done, is not the parents’ panel. You want the parents, because that is who produced the litter. GRCA’s guidance on recessive disease is the practical piece: affected puppies are avoided when at least one parent is clear. Breeding two carriers is how affected puppies happen.",
        "The club does not recommend discarding every carrier. Genetic diversity is the reason they give. Disclosure is the obligation. A breeder who says “we don’t believe in DNA” and also cannot show hips is not making a nuanced diversity argument. They are skipping both tools.",
      ],
      links: [
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
        { href: "/library/grca-code-of-ethics", label: "The GRCA Code of Ethics" },
      ],
    },
    {
      heading: "What you should not buy from a swab",
      paragraphs: [
        "Color, “rare,” and temperament are not on the health panel. A clear ichthyosis result does not predict whether the dog will shed or sit. The coat articles are that argument. A panel also does not tell you the dog’s hips at two years, because the dog is not two, and because there is no gene test that stands in for the radiograph.",
        "If you already own the dog, a DNA result is a fact to file, not a treatment. An affected PRA result still needs the ophthalmologist. An affected NCL result needs the veterinarian, not a Facebook group’s supplement list.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
        { href: "/library/what-chic-means", label: "What a CHIC number does not mean" },
      ],
    },
  ],
};
