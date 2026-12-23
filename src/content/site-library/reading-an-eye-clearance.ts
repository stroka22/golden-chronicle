import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const readingAnEyeClearance: LibraryArticle = {
  slug: "reading-an-eye-clearance",
  title: "Reading an eye clearance",
  description:
    "What an OFA eye number does and does not mean, and why multiple uveal cysts are a flag in a Golden even when the form still says breeder option.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["pennhip-and-ofa", "choosing-a-breeder-or-rescue", "cataracts-and-nuclear-sclerosis", "progressive-retinal-atrophy"],
  sources: [s.ofaEye, s.ofaCaerIneligible, s.ofaBreederOption, s.grcaGrpu],
  faqs: [
    {
      question: "Does a current eye number mean the dog will never get pigmentary uveitis?",
      answer:
        "No. GRCA’s 2024 alert says pigmentary uveitis is often late onset and may not be diagnosed until a dog is a grandparent. A normal exam is news about that day. GRCA asks that eye certifications stay current for the life of any dog who has been bred.",
    },
    {
      question: "What is a breeder-option code?",
      answer:
        "OFA lists some findings, including uveal cysts, as breeder-option codes rather than automatic “do not breed” codes. Multiple uveal cysts are code D1c. GRCA says that designation is why some people treat the finding as normal. The club’s alert says it is not normal, and that multiple cysts should weigh heavily in a breeding decision.",
    },
    {
      question: "Which results block an OFA eye number?",
      answer:
        "OFA’s ineligible list includes progressive retinal atrophy and pigmentary uveitis. Those are not a pass with a footnote. The cataracts and PRA articles are the diseases. This page is how the form names them.",
    },
    {
      question: "Is the screening exam a full eye physical?",
      answer:
        "OFA says no. The certification exam does not routinely measure tear production, stain the cornea for ulcers, or measure pressure inside the eye. A dog can have a number and still need a regular veterinarian for a red, painful, or cloudy eye. The number is a breeding screen, not a sick-visit.",
    },
  ],
  sections: [
    {
      heading: "A number, a date, and a list of what was seen",
      paragraphs: [
        "An OFA eye certification, the CAER exam, is a screening by a board-certified veterinary ophthalmologist. OFA is plain that it is not a complete ocular health exam. Tear production, corneal ulcers, and the pressure inside the eye are not part of the routine screen, so early glaucoma and some early retinal disease can be missed. Read the date. An eye form from three years ago is not current. GRCA’s parent-screening guidance, already used on this site, treats an eye clearance as something that expires.",
        "Look up the dog on OFA the way the hip article tells you to look up hips: the registered name or the number, not a screenshot in a listing. If the dog is absent, do not invent a passing result. Ask for the ophthalmologist’s form.",
      ],
      links: [
        { href: "/library/pennhip-and-ofa", label: "PennHIP and OFA hip screening" },
        { href: "/knowledge/reading-a-health-clearance", label: "Reading a health clearance" },
        { href: "/knowledge/eyes-and-pigmentary-uveitis", label: "Eyes and pigmentary uveitis" },
      ],
    },
    {
      heading: "The Golden-specific flag is not always the word “fail”",
      paragraphs: [
        "Pigmentary uveitis is on OFA’s ineligible list. A dog with that diagnosis does not get a certification number, and breeding is not advised. Progressive retinal atrophy is on the same ineligible list. Those lines are easy to read. The harder line is multiple uveal cysts, which OFA codes as a breeder option, D1c.",
        "GRCA’s 2024 alert says a research study found that eyes with multiple uveal cysts at a first exam later showed pigmentary uveitis far more often than eyes with one cyst or none: 58 percent, compared with 10 percent for a solitary cyst and 1 percent for eyes without cysts. Not every dog with multiple cysts develops the disease, which is why the code is still “breeder option,” and cysts are not required for the diagnosis. GRCA’s point is that the finding is an early caution, not a variation of normal. A listing that says “eyes clear” while the form says multiple cysts is leaving out the sentence that matters.",
      ],
      links: [
        { href: "/library/progressive-retinal-atrophy", label: "Progressive retinal atrophy" },
        { href: "/library/cataracts-and-nuclear-sclerosis", label: "Cataracts and nuclear sclerosis" },
      ],
    },
    {
      heading: "What buyers should ask",
      paragraphs: [
        "Ask for both parents’ most recent eye forms, not a memory of a clinic two litters ago. Ask whether older dogs in the pedigree still have current exams. GRCA says expired exams on older dogs should be viewed with suspicion, because this disease shows up late. Ask what the form said about cysts, not only whether a number was issued.",
        "A companion puppy still benefits from the habit. The senior-eye article is why the exam is not only a breeder’s paperwork. A red or cloudy eye this week is a veterinary visit, whether or not a parent had a number.",
      ],
      links: [
        { href: "/library/senior-eye-exams", label: "Eye exams, including after age seven" },
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
      ],
    },
  ],
};
