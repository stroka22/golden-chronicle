import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const progressiveRetinalAtrophy: LibraryArticle = {
  slug: "progressive-retinal-atrophy",
  title: "Progressive retinal atrophy",
  description:
    "Why a DNA test for one PRA gene does not retire the yearly eye exam, and what OFA does with a clinical diagnosis.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["reading-an-eye-clearance", "cataracts-and-nuclear-sclerosis", "senior-eye-exams", "choosing-a-breeder-or-rescue"],
  sources: [s.ofaEye, s.grcaDna, s.ofaCaerIneligible],
  faqs: [
    {
      question: "If both parents are DNA-clear, is PRA off the list?",
      answer:
        "For the specific genes that were tested, a clear result matters. GRCA’s DNA guidance is that not every inherited eye disease has a test, and a clinical eye exam is still required. OFA notes that genetic testing complements a diagnosis and does not replace it, because not every PRA mutation is known.",
    },
    {
      question: "What does night blindness mean?",
      answer:
        "PRA is a group of inherited diseases that degenerate the retina, often the rods first. Owners may notice trouble in dim light before trouble in daylight. Age of onset and speed vary. A dog who hesitates in the dark is a reason to book an eye exam, not a diagnosis you make in the yard.",
    },
    {
      question: "Can a dog with PRA be bred?",
      answer:
        "OFA lists progressive retinal atrophy among the conditions that make a dog ineligible for an eye certification number, and it says breeding is not advised when both retinas show the degeneration. That is a breeding decision. A pet with the diagnosis still needs a plan for living with less vision, which is the ophthalmologist’s.",
    },
    {
      question: "Is there a pill that stops it?",
      answer:
        "Nothing on the OFA or GRCA pages this article uses offers owners a drug that reverses PRA. Do not buy a supplement on that promise. The useful steps are the exam, the specific DNA tests your veterinarian or the club’s list actually names, and a house that does not rearrange itself under a dog who sees less.",
    },
  ],
  sections: [
    {
      heading: "A retinal disease, not a cloudy lens",
      paragraphs: [
        "Progressive retinal atrophy is a group of inherited diseases that degenerate the retina, usually both eyes, and often the rod cells first. OFA describes the typical story as night vision changing before daytime vision, with the age and the speed highly variable. That is why a single puppy exam cannot retire the question. The cataracts article is a different tissue: the lens. A dog can be unlucky enough to need both conversations. They are not the same cloudiness.",
        "On an OFA form, clinical PRA is a reason the dog does not receive a certification number. OFA’s own description of the screening exam adds a limit: some early cases might not be detected without further testing. A “normal” eye number is not a lifetime warranty, and a DNA panel is not the exam.",
      ],
      links: [
        { href: "/library/cataracts-and-nuclear-sclerosis", label: "Cataracts and nuclear sclerosis" },
        { href: "/library/reading-an-eye-clearance", label: "Reading an eye clearance" },
      ],
    },
    {
      heading: "Which tests exist, and which gap remains",
      paragraphs: [
        "GRCA’s DNA summary names specific Golden tests, including prcd-PRA, GR-PRA1, and GR-PRA2, and it is explicit that DNA tests do not replace hips, elbows, heart, or eyes. A carrier of a recessive disease is not the same sentence as an affected dog. The club’s guidance on breeding a carrier to a clear dog is a breeder conversation, already summarized on the breeder page of this site. It is not a reason for a pet owner to skip an ophthalmologist.",
        "Ask a breeder which PRA genes were tested and to show the lab report, not a line that says “DNA clear” with no gene names. Ask for the ophthalmologist’s form in the same sitting. The two documents answer different questions.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
        { href: "/knowledge/eyes-and-pigmentary-uveitis", label: "Eyes and pigmentary uveitis" },
      ],
    },
    {
      heading: "Living with a dog who sees less",
      paragraphs: [
        "If the diagnosis is already made, keep the floor plan steady, light the hall at night, and speak before you touch a dog who did not see you coming. That is ordinary kindness. It does not treat the retina. Ask the ophthalmologist what else they want checked over time, and tell the breeder. GRCA asks owners of dogs with hereditary eye disease to share the result so the next litter is not planned in the dark.",
        "Sudden blindness, a red eye, or a painful eye is not “the PRA we already know” until someone says so. Those signs can be glaucoma, a detachment, or something that is not the retina. Go in.",
      ],
      links: [
        { href: "/library/senior-eye-exams", label: "Eye exams, including after age seven" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
  ],
};
