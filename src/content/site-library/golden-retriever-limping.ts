import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverLimping: LibraryArticle = {
  slug: "golden-retriever-limping",
  title: "Golden Retriever limping",
  description:
    "Why a Golden Retriever may limp on a front or back leg, common causes from paw injuries to joint problems, what to do at home, and when limping needs urgent care.",
  metaTitle: "Golden Retriever Limping on Front or Back Leg: What to Do",
  metaDescription:
    "Is your Golden Retriever limping on a front or back leg? Common causes, what to check at home, why not to give human painkillers, and when to see a vet.",
  stage: "all",
  topic: "Health",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: [
    "puppy-limping",
    "arthritis",
    "cruciate-ligament",
    "pain-signs",
  ],
  sources: [s.petmdLimping],
  faqs: [
    {
      question: "Why is my Golden Retriever limping?",
      answer:
        "PetMD says a limping dog is reluctant or unable to put weight on one or more legs, usually because of pain. Common causes it names include paw injuries, muscle strains, torn nails, infections, and joint conditions, and limping can be a sign of osteoarthritis.",
    },
    {
      question: "What should I do if my Golden starts limping?",
      answer:
        "PetMD says that if a limp is new and mild and the dog has no other concerning signs, it is not unreasonable to rest the dog for a few days, keeping it from running, jumping, or roughhousing and using a short leash for potty breaks. Check the bottom of the foot for long nails or debris. It says to contact your vet if the limp worsens, does not begin improving quickly, or lasts several days.",
    },
    {
      question: "Can I give my Golden aspirin or ibuprofen for a limp?",
      answer:
        "No, not unless your vet directs it. PetMD says never to give a dog over-the-counter or human pain relievers or muscle relaxers, and that even over-the-counter pet aspirin can be very dangerous for dogs.",
    },
    {
      question: "When is limping an emergency?",
      answer:
        "PetMD says to seek immediate veterinary care for severe limping, or if your dog has bleeding, significant swelling, limb dragging, trouble breathing, or an obvious fracture or dislocation.",
    },
  ],
  sections: [
    {
      heading: "What limping tells you",
      paragraphs: [
        "PetMD says limping usually indicates pain or another problem affecting a paw, leg, joint, bone, muscle, or the nervous system. It can begin suddenly after an injury or develop gradually, and some dogs limp only occasionally or seem to switch legs.",
        "PetMD warns not to judge seriousness by whether a dog cries or whines, because dogs do not always show pain the way people expect.",
      ],
    },
    {
      heading: "Common causes",
      paragraphs: [
        "PetMD lists many possible causes of limping, including:",
      ],
      bullets: [
        "Injuries of tendons or ligaments, such as a cranial cruciate ligament rupture.",
        "Bacterial or fungal infections of soft tissues, bones, or joints.",
        "Developmental disorders, such as elbow dysplasia, hip dysplasia, patellar luxation, and osteochondritis dissecans of the shoulder.",
        "Osteoarthritis, also called degenerative joint disease.",
        "Cancer affecting soft tissues, bones, or joints, and problems affecting the nervous system.",
      ],
      links: [
        { href: "/library/cruciate-ligament", label: "Cruciate ligament injuries" },
        { href: "/library/hip-dysplasia", label: "Hip dysplasia" },
        { href: "/library/elbow-dysplasia", label: "Elbow dysplasia" },
        { href: "/library/arthritis", label: "Arthritis in Golden Retrievers" },
        { href: "/library/puppy-limping", label: "Puppy limping" },
      ],
    },
    {
      heading: "Checking at home",
      paragraphs: [
        "For a severe limp with no other concerning signs, PetMD suggests checking the bottom of the foot, because long toenails or debris stuck to the foot or between the toes can cause what looks like a dramatic limp. If you find nothing obvious, contact your vet.",
        "PetMD suggests filming your dog limping, because many dogs hide a limp at the veterinary office. Be ready to tell the vet whether a specific event started the limp, whether it comes and goes, and whether you have noticed other changes.",
      ],
      links: [
        { href: "/library/paw-care", label: "Paw care and pad cracks" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
    {
      heading: "When to call your veterinarian",
      paragraphs: [
        "PetMD says to call your vet right away if your dog cannot put full weight on a leg or has severe pain, bleeding, significant swelling, limb dragging, trouble breathing, or an obvious fracture or dislocation. A severe limp should always be evaluated promptly.",
        "Even for mild limps, PetMD says contacting your veterinarian is the best way to get pain relief. Treatment depends on the cause and may include prescribed medication, surgery, or supportive care. Joint supplements are something to discuss with your vet rather than start on your own.",
      ],
      links: [
        { href: "/library/golden-retriever-wont-walk", label: "Golden Retriever won’t walk" },
      ],
    },
  ],
};
