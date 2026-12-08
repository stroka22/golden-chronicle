import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const seniorEyeExams: LibraryArticle = {
  slug: "senior-eye-exams",
  title: "Eye exams, including after age seven",
  description:
    "Why GRCA does not wait until age seven to start ophthalmologist exams, and why the senior years are still when pigmentary uveitis often shows itself.",
  stage: "senior",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["reading-an-eye-clearance", "cataracts-and-nuclear-sclerosis", "senior-golden-care", "cognitive-dysfunction"],
  sources: [s.grcaGrpu],
  faqs: [
    {
      question: "Should I wait until my Golden is seven?",
      answer:
        "No. GRCA’s 2024 alert recommends yearly screening by a veterinary ophthalmologist beginning around two to three years of age, because the disease can be found years before you see it. Age seven is not the start. It is well inside the years when outward signs become more common.",
    },
    {
      question: "My dog was never bred. Does the exam still matter?",
      answer:
        "Yes. The breeding rule is about pedigrees. The vision rule is about this dog. A companion Golden has the same eyes. Early detection is the point of the screening, not a title.",
    },
    {
      question: "The eye looks normal. Can I skip a year?",
      answer:
        "GRCA says the early stage is usually mild and may have no outward signs. An eye that looks fine to you is the situation the specialist exam is for. Skipping because the dog seems bright is how the disease is found late.",
    },
    {
      question: "What if they already have a cloudy eye or a red one?",
      answer:
        "That is not a screening appointment you book for next season. Call your veterinarian now. Redness, tearing, and rubbing are the signs GRCA lists as the disease progresses, and they also belong to other painful eye problems. The cataracts article is the cloudy lens. Pain does not wait for a club clinic.",
    },
  ],
  sections: [
    {
      heading: "The search phrase says seven. The club says earlier.",
      paragraphs: [
        "People look up eye exams for a Golden after age seven because that is when the dog is obviously senior and the eyes look a little different. GRCA’s 2024 pigmentary uveitis alert puts the yearly ophthalmologist exam earlier: begin around two to three years old, and continue. The disease is often recognized in middle age or later, which is why the senior years still matter. Starting at seven misses the years when treatment, if it is going to slow the disease, has a better chance.",
        "For any Golden who has been bred, GRCA’s code asks that eye certifications stay current for life, because the disease can appear after the dog has already produced puppies. The clearance article is how to read the form, including the cyst finding that is not a simple pass or fail.",
      ],
      links: [
        { href: "/knowledge/eyes-and-pigmentary-uveitis", label: "Eyes and pigmentary uveitis" },
        { href: "/library/reading-an-eye-clearance", label: "Reading an eye clearance" },
      ],
    },
    {
      heading: "What “late” costs",
      paragraphs: [
        "GRCA says that when pigmentary uveitis is found only after outward signs, about half of those eyes lose vision within months. Yearly screening can find it earlier, when treatment to delay progression has a better chance of saving sight. That “about half” is about eyes diagnosed late, not a prediction for every Golden. The same alert says the majority of Goldens do not develop the disease. Both sentences belong in the same paragraph so neither one becomes a slogan.",
        "A specialist exam is often available at a club eye clinic. Your veterinarian can also refer you. Give your regular vet a copy of any abnormal report, and if the dog is affected, GRCA asks you to tell the breeder and to have the ophthalmologist report the result to OFA.",
      ],
      links: [
        { href: "/library/cataracts-and-nuclear-sclerosis", label: "Cataracts and nuclear sclerosis" },
        { href: "/library/progressive-retinal-atrophy", label: "Progressive retinal atrophy" },
      ],
    },
    {
      heading: "The older dog who is also changing in other ways",
      paragraphs: [
        "A senior who bumps into things may be losing vision, losing hearing, or living with the cognitive changes in that article. Do not pick one. Film a short clip of the hesitation if you can do it kindly, and mention the eyes at the same visit as the stiffness and the sleep. The senior-care guide is the rest of that week.",
        "Keep night lights and do not move the furniture while you wait for the appointment. Those are accommodations. They are not a diagnosis.",
      ],
      links: [
        { href: "/library/cognitive-dysfunction", label: "Canine cognitive dysfunction" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
  ],
};
