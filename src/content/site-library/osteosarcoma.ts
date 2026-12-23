import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const osteosarcoma: LibraryArticle = {
  slug: "osteosarcoma",
  title: "Osteosarcoma in dogs",
  description:
    "What veterinary surgeons say osteosarcoma is, why a sudden limp in a large dog needs an exam, and why this page will not guess a Golden’s odds.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["lumps-and-bumps", "pain-signs", "puppy-limping", "common-health-issues"],
  sources: [s.acvsBone],
  faqs: [
    {
      question: "Is osteosarcoma the same as a skin lump?",
      answer:
        "No. The American College of Veterinary Surgeons describes it as a primary bone tumor. A lump you can move in the skin is a different appointment, covered in the lumps article. A hard, painful swelling on a leg, or a limp that does not match a sprain story, is a reason to see a veterinarian promptly.",
    },
    {
      question: "Are Goldens the breed surgeons name first?",
      answer:
        "ACVS says large and giant dogs, especially tall ones, are at greater risk than the general dog population, and it names Scottish Deerhounds and Rottweilers in particular. It does not publish a Golden-only rate on that page. Size is the risk they describe. Your dog’s limp is still an individual exam.",
    },
    {
      question: "What ages are affected?",
      answer:
        "ACVS describes a biphasic pattern: older dogs, often around 10 years, are most commonly affected, and bone tumors also occur in young dogs, around 2 years. A limp is not “too young” or “just old” until someone has imaged it.",
    },
    {
      question: "Is there a cure?",
      answer:
        "ACVS says curative-intent treatment for appendicular osteosarcoma is surgery to remove the tumor plus chemotherapy aimed at spread, especially to lungs and other bones, and that cure is achieved in less than 25 percent of those cases. Palliative care is aimed at pain and quality of life. Those are oncology decisions, not a plan this page can assign.",
    },
  ],
  sections: [
    {
      heading: "A bone tumor, and a limp that is not a sprain",
      paragraphs: [
        "The American College of Veterinary Surgeons says osteosarcoma is the most common primary bone tumor in dogs and accounts for over 85 percent of all bone tumors in dogs. It arises in bone, most often in a limb, and it is aggressive. Appendicular disease is treated, when the goal is cure, by removing the tumor and using chemotherapy because cells often spread to the lungs and to other bones. ACVS stresses that cure is still achieved in less than 25 percent of dogs with appendicular osteosarcoma. Palliative treatment is a different aim: pain control and comfort, without a promise of a longer life.",
        "Most of these tumors, ACVS says, arise with no known cause. Large and giant dogs, particularly tall ones, are at greater risk than small dogs. Scottish Deerhounds have a genetic predisposition in that account, and Rottweilers are named as frequently affected. Small dogs under 15 kilograms can be affected too. Goldens are large dogs. That is the relevant sentence. It is not a breed ranking this source does not print.",
      ],
    },
    {
      heading: "What owners actually notice",
      paragraphs: [
        "The visit usually starts with a limp, a swelling on a leg, or a dog who is painful when a bone is touched. ACVS notes both older dogs, around 10 years, and some young dogs, around 2. Do not decide a middle-aged Golden’s bad leg is a cruciate tear, a sprain, or “he slept wrong” for a week. The cruciate and puppy-limping articles are other real causes of a limp. Radiographs and the exam sort them. Pain medicine from a human bottle is not a way to wait.",
        "Spread is why the workup is bigger than one x-ray of the sore leg. Lungs and other bones are the places ACVS names. Your veterinarian or a surgeon will say which pictures and which conversation come next: referral, pain control, amputation or limb spare if those are offered, chemotherapy, or a comfort plan. Ask what each option is for. Ask what pain looks like at home. The pain-signs article is the behavior list to bring back.",
      ],
      links: [
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
    {
      heading: "What this page will not do",
      paragraphs: [
        "It will not quote a survival time in months. ACVS gives the cure figure above and does not, on the page this article uses, hand owners a single life-expectancy number for every treatment. Clinics will talk in ranges for a specific dog. Write those down. They are not transferable to the next Golden on the internet.",
        "Lumps in the skin are a different disease, often, and they have their own article. Hemangiosarcoma can arise in bone as one of the less common primary bone tumors ACVS lists, and the hemangiosarcoma article is the spleen-and-heart disease owners usually mean by that word. If you are holding a sore leg and a scared dog, the next step is the same either way. Call the clinic today.",
      ],
      links: [
        { href: "/library/lumps-and-bumps", label: "Lumps and bumps: when to see a vet" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
        { href: "/knowledge/cancer-awareness-in-goldens", label: "Cancer in Golden Retrievers: signs and risk" },
      ],
    },
  ],
};
