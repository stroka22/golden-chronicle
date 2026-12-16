import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const chronicEarDisease: LibraryArticle = {
  slug: "chronic-ear-disease",
  title: "When ear infections keep coming back",
  description:
    "Why a Golden’s third ear infection is a reason to look for the itch underneath, not a reason to refill the same bottle.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["ear-infections", "allergies-and-itchy-skin", "food-allergy-vs-environmental", "ear-hematomas"],
  sources: [s.akcEars, s.akcGrooming],
  faqs: [
    {
      question: "How many infections is “chronic”?",
      answer:
        "There is no count on this page that turns a sore ear into a label. If the ear hurts again after a treatment that seemed to work, or it never quite goes quiet, book the recheck. The AKC notes that in many dogs the ear is the first or only sign of a food or environmental allergy. Repeating the drop without asking why is how a year of ears happens.",
    },
    {
      question: "Should I pluck the ear hair?",
      answer:
        "Not as a project you start because the infections returned. The grooming article says wiping what you can see, with a cleaner your veterinarian has approved, is the home step, and that you do not push anything down the canal. Hair removal, if it belongs in the plan, is something the clinic shows you. A plucked, inflamed canal is easy to make worse.",
    },
    {
      question: "Can swimming be the whole cause?",
      answer:
        "Water sitting in a hanging ear is a real factor, which the AKC grooming guidance and the swimming article both name. A dog who swims once a month and has infected ears every month may also have an allergy. Drying the ear you can see is prevention. It is not treatment for an ear that already smells.",
    },
    {
      question: "The head is shaking and the flap is swelling. Is that still “just the ear”?",
      answer:
        "A soft, swollen flap is the hematoma article. Shaking from an itchy canal is how those start. Call. Do not wait for the bottle of ear cleaner to finish the job.",
    },
  ],
  sections: [
    {
      heading: "The canal is a symptom factory",
      paragraphs: [
        "The ear-infection article is the first smell, the first headshake, and why you do not pour vinegar into a Golden’s ear. This page is the dog who comes back. The AKC’s ear overview, already used on the allergy article, says the ear is often the first or only sign of a food or environmental allergy. A Golden with heavy, hanging ears will show that inflammation where you can smell it.",
        "Infection can also be a foreign body, a mite, or a growth. You cannot see the eardrum from the driveway. Each return visit should ask what is still in the canal, not only which drop to refill.",
      ],
      links: [
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
      ],
    },
    {
      heading: "The workup that is not another bottle",
      paragraphs: [
        "Ask whether they looked at the material under a microscope, and whether the eardrum was seen. Ask whether a food trial or flea control belongs in the plan before a different antibiotic. The food-versus-environment article is the strict trial. A new ear drop on the same day as a new bag of food means you will never know which change mattered.",
        "Ask for a recheck date and keep it when the dog seems better. Stopping early is how resistant infections get selected, which the pyoderma article says in plainer words for the skin. The ear is skin in a tube.",
      ],
      links: [
        { href: "/library/food-allergy-vs-environmental", label: "Food allergy and environmental allergy" },
        { href: "/library/flea-and-tick-prevention", label: "Flea and tick prevention" },
        { href: "/library/pyoderma", label: "Pyoderma and skin infections" },
      ],
    },
    {
      heading: "The habits that are actually yours",
      paragraphs: [
        "Dry the ear leather after a swim. Do not let the dog stay damp under the ear all afternoon. Brush the hair under the flap so mats are not holding water. The bathing article is how often the whole dog is washed. Daily vinegar rinses are not on it.",
        "If the dog is painful, tilting the head, or off balance, that is more than an itchy flap. Call the same day. A hematoma, a foxtail, and a middle-ear problem are different drives, and none of them is a wait until the groomer.",
      ],
      links: [
        { href: "/library/ear-hematomas", label: "Ear hematomas" },
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/foxtails", label: "Foxtails and grass awns" },
        { href: "/library/best-ear-cleaner-for-golden-retrievers", label: "Best ear cleaner for Golden Retrievers" },
      ],
    },
  ],
};
