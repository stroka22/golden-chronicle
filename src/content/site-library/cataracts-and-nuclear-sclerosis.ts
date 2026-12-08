import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const cataractsAndNuclearSclerosis: LibraryArticle = {
  slug: "cataracts-and-nuclear-sclerosis",
  title: "Cataracts and nuclear sclerosis",
  description:
    "Why a cloudy eye in an older Golden is not a diagnosis you can make from the couch, and what Merck says a cataract can do that ordinary aging of the lens does not.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["senior-eye-exams", "senior-golden-care", "progressive-retinal-atrophy", "reading-an-eye-clearance"],
  sources: [s.merckLens, s.grcaGrpu],
  faqs: [
    {
      question: "Is every cloudy eye a cataract?",
      answer:
        "No. Merck says cataracts should not be confused with the normal thickening and hardening of the center of the lens in older animals. That aging change is what people mean by nuclear sclerosis. You cannot reliably sort the two by looking across the kitchen. A veterinarian, often with an ophthalmoscope, can.",
    },
    {
      question: "Are cataracts only an old-dog problem in Goldens?",
      answer:
        "Merck’s table of inherited cataracts lists the Golden Retriever with onset at 6 months or older. Other causes on that page include diabetes, inflammation, and trauma. A young dog with a cloudy lens is not “too young.” The senior-eye article is the older dog. Both get an exam.",
    },
    {
      question: "Will the dog tell me when they cannot see?",
      answer:
        "Not early. Merck notes that dogs use hearing and smell to compensate, so owners often miss the start. Some dogs are worse in bright light and some are worse in dim light. A dog who has become cautious, who bumps things, or who stays closer than usual is worth a look, not a guess that the furniture moved.",
    },
    {
      question: "Is surgery the only sentence?",
      answer:
        "Merck says treatment in general is surgery to remove the lens, and that it is more likely to succeed before the cataract is fully mature and before lens material leaks and inflames the eye. If surgery is not done, monitoring still matters, because glaucoma can follow. Those are ophthalmology decisions. This page does not pick a clinic or a price.",
    },
  ],
  sections: [
    {
      heading: "Two ways a lens can look cloudy",
      paragraphs: [
        "The lens sits behind the iris and focuses light on the retina. Merck describes a cataract as clouding that blocks light and can range from a mild vision problem to blindness. The same page says this is not the same thing as the ordinary hardening of the central lens in an older animal. Families use “nuclear sclerosis” for that aging change. The practical difference is vision: a cataract blocks light, and the aging change, in the way Merck separates them, is not that disease. The person who can tell them apart has the instrument and the dog in the room.",
        "Do not decide from a photo. Do not buy an eye drop because a comment said it melts cataracts. Call if an eye is cloudy, red, or painful. Pain and redness can be uveitis, glaucoma, or a corneal scratch. The pigmentary-uveitis guide is the Golden-specific inflammatory disease, which can lead to a cataract and to glaucoma. A cloudy eye is not automatically that disease either.",
      ],
      links: [
        { href: "/knowledge/eyes-and-pigmentary-uveitis", label: "Eyes and pigmentary uveitis" },
        { href: "/library/senior-eye-exams", label: "Eye exams, including after age seven" },
      ],
    },
    {
      heading: "Inherited, and also not only inherited",
      paragraphs: [
        "Merck lists the Golden Retriever among breeds with inherited cataracts, with onset at 6 months or older. That is a wide window, not a birthday. The same page lists diabetes, malnutrition, radiation, inflammation, and trauma as other causes. A dog who is suddenly drinking and urinating a lot, with a new cloudiness, needs the medical workup, not only an eye drop. This site does not have a diabetes article that would let me send you to a protocol. The veterinarian does.",
        "A parent’s eye form that never mentioned cataracts does not make a cloudy eye in the puppy harmless. The clearance article is how to read that form. It is not a substitute for examining this dog.",
      ],
      links: [
        { href: "/library/reading-an-eye-clearance", label: "Reading an eye clearance" },
      ],
    },
    {
      heading: "What the visit is for",
      paragraphs: [
        "Merck says surgery to remove the lens is the general treatment, with better odds before the cataract is complete and before inflammation from leaking lens material. Complications happen. If surgery is not the plan, the eye still needs monitoring because glaucoma can follow. Ask what you should watch at home: redness, a suddenly larger eye, squinting, or a dog who stops navigating a familiar room.",
        "Living with reduced vision is possible, and it is a household project: do not rearrange the furniture, speak before you touch a sleeping dog, and keep stairs consistent. That is management after a diagnosis. It is not a reason to skip the diagnosis.",
      ],
      links: [
        { href: "/library/progressive-retinal-atrophy", label: "Progressive retinal atrophy" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
  ],
};
