import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const orthopedicSurgeryQuestions: LibraryArticle = {
  slug: "orthopedic-surgery-questions",
  title: "Questions before orthopedic surgery",
  description:
    "What to ask before a Golden has hip, elbow, or knee surgery, without this site choosing an operation.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["hip-dysplasia", "cruciate-ligament", "elbow-dysplasia", "arthritis"],
  sources: [s.ofaHip, s.acvsCcl],
  faqs: [
    {
      question: "Which surgery should a Golden have?",
      answer:
        "The one the surgeon recommends after they have examined this dog. This page will not pick a hip procedure or a knee procedure. OFA describes hip dysplasia as a joint problem whose limp cannot be predicted from an X-ray alone. ACVS describes cranial cruciate rupture as a common cause of hind-limb lameness. Those are reasons to see a surgeon. They are not a menu.",
    },
    {
      question: "Can weight loss replace surgery?",
      answer:
        "Sometimes it is the first lever, and sometimes it is not enough. OFA’s hip materials, as the hip article uses them, put weight and controlled exercise ahead of drugs and surgery, and still say the veterinarian decides. Ask what they expect from a leaner body before anyone books an operating room. Do not use that as a reason to delay a dog who cannot walk.",
    },
    {
      question: "What should I get in writing?",
      answer:
        "The restriction: which surfaces, how many minutes, whether stairs are allowed, and when to call if the dog is worse. The exercise article says crate rest means crate rest. A five-minute toilet walk is not a playdate. Ask who to call after hours.",
    },
    {
      question: "Is a second opinion reasonable?",
      answer:
        "Yes. Ask for the images and the notes. A second surgeon should see the dog or the records, not a summary you wrote from memory. Cost is a fair question to ask before you schedule. This page will not quote one.",
    },
  ],
  sections: [
    {
      heading: "The diagnosis first",
      paragraphs: [
        "Orthopedic surgery is a set of operations, not one Golden procedure. Hip dysplasia, elbow dysplasia, and a cruciate tear are different joints, and each has its own article. OFA is careful that a dysplastic hip on a radiograph does not tell you when, or whether, that dog will limp. ACVS describes the cranial cruciate ligament as a main stabilizer of the knee and rupture as a common reason for hind-limb pain and lameness. Pain on exam is what moves a conversation toward surgery. An X-ray alone is not the consent form.",
        "Ask what else could explain the limp: a sore back, a tick disease, a bone tumor, a puppy growth problem. The limping and osteosarcoma articles are why a young dog and an old dog are not the same workup.",
      ],
      links: [
        { href: "/library/hip-dysplasia", label: "Hip dysplasia" },
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
        { href: "/library/elbow-dysplasia", label: "Elbow dysplasia" },
      ],
    },
    {
      heading: "Questions that belong before a date is set",
      paragraphs: [
        "What operation are you recommending, and what are you not recommending. What does success look like in three months, and what will this dog likely not do again. What is the recovery, in days of restriction, not in a slogan. What complications should make me call the same day. What happens if we wait, or if we only manage pain and weight.",
        "Ask who does the surgery and where the dog wakes up. Ask about the other knee or the other hip if the disease is one that often involves both, and let them say whether that applies here. Do not arrive with a procedure name from a video and treat the consult as a booking.",
      ],
      links: [
        { href: "/library/arthritis", label: "Arthritis in dogs" },
        { href: "/library/obesity", label: "Obesity as a disease" },
      ],
    },
    {
      heading: "Afterward is part of the decision",
      paragraphs: [
        "A Golden who is not confined will use the leg. If you cannot rest the dog, say so before the surgery. The exercise article’s line is the one to repeat: general advice to keep them moving can be exactly wrong. Get the written limits. Rugs, a leash to the yard, and help into the car are the senior car-and-stairs article even for a young dog with one good leg.",
        "Pain control is the clinic’s, including what you may and may not give. Human pain tablets are a second emergency. If the dog will not eat, cries, or the incision changes, call. Do not add a joint supplement and decide the surgery can wait another month without asking.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/senior-car-and-stairs", label: "Helping a senior into the car" },
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
      ],
    },
  ],
};
