import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const analGlands: LibraryArticle = {
  slug: "anal-glands",
  title: "Anal gland problems",
  description:
    "What scooting can mean, why Merck says a veterinarian should feel the sacs, and why large dogs are not the usual patients.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["allergies-and-itchy-skin", "obesity", "hot-spots", "senior-golden-care"],
  sources: [s.merckAnalSac],
  faqs: [
    {
      question: "Are Goldens prone to anal gland trouble?",
      answer:
        "Merck says small-breed dogs are predisposed to impaction and sacculitis, and that large and giant dogs are less commonly affected. A Golden is a large dog. Less common is not never. Scooting is still a reason to book an exam.",
    },
    {
      question: "Should I express them at home every month?",
      answer:
        "No, not as a routine this page will prescribe. Merck describes expression as something done when the sacs are impacted, during an exam. Doing it for sport can irritate a normal dog. If your veterinarian has shown you a reason and a method for this dog, follow that. Do not learn it from a video on a sore rear end.",
    },
    {
      question: "What does scooting mean?",
      answer:
        "Merck lists scooting, licking, biting at the rear, and painful defecation. Those signs also fit itchy skin, a foxtail, and other problems. The drag across the carpet is a clue, not a diagnosis.",
    },
    {
      question: "There is a hole beside the anus. Is that an emergency?",
      answer:
        "An abscess that opens through the skin needs a veterinarian promptly. Merck describes fistulas from abscessed sacs and says they have to be told apart from other perianal disease. Do not put ointment on it and wait out the weekend.",
    },
  ],
  sections: [
    {
      heading: "Two small sacs, and a lot of scooting",
      paragraphs: [
        "Anal sacs sit beside the anus. Merck describes disease as impaction, infection, abscess, or, less often, a tumor. Retention of the normal secretion can follow poor emptying, weak muscle tone in an obese dog, or a skin condition that makes the glands overproduce. Retained material can become infected. A blocked duct with infection can abscess.",
        "The signs Merck lists are about pain: trouble sitting, straining or pain to pass stool, scooting, and licking or biting the rear. Impacted sacs feel like hard masses. Infected or abscessed sacs hurt, and the skin can discolor. A tract can rupture out through the skin. None of that is something you sort by smell alone.",
      ],
      links: [
        { href: "/library/golden-retriever-chasing-tail", label: "Golden Retriever chasing tail" },
        { href: "/library/golden-retriever-constipated", label: "Golden Retriever constipated" },
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
      ],
    },
    {
      heading: "The exam is a finger, not a guess",
      paragraphs: [
        "Merck says diagnosis of impaction, infection, or abscess is confirmed by a rectal exam, when the sacs can be expressed and the material looked at. Recurrent infection may need a culture so the drug is chosen instead of guessed. This page will not name an antibiotic or tell you to flush a sac.",
        "Hot spots on the rump can be the dog chewing a painful rear. The hot-spot article is that patch. Treating only the skin and never looking at the sacs is how the week repeats.",
      ],
      links: [
        { href: "/library/hot-spots", label: "Hot spots" },
      ],
    },
    {
      heading: "What to change at home, after the visit",
      paragraphs: [
        "If the veterinarian says weight is part of it, the obesity article is the chart. If they say allergy is part of it, the allergy article is the trial. If they say come back if he scoots again, come back. Do not add a high-fiber miracle because a comment said glands empty themselves on pumpkin. Ask before you change the food.",
        "A senior who suddenly cannot sit, or who has a mass rather than two small sacs, needs the visit sooner. Merck includes neoplasia on the list of anal-sac disease. A lump there is not a grooming issue.",
      ],
      links: [
        { href: "/library/lumps-and-bumps", label: "Lumps and bumps: when to see a vet" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
  ],
};
