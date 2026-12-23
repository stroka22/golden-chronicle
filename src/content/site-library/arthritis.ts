import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const arthritis: LibraryArticle = {
  slug: "arthritis",
  title: "Arthritis in dogs",
  description:
    "Why AAHA calls osteoarthritis the most common chronic pain in dogs, how it shows up as “slowing down,” and what not to give from the medicine cabinet.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["pain-signs", "hip-dysplasia", "cruciate-ligament", "obesity"],
  sources: [s.aahaPainGuidelines, s.aahaPainOwners, s.ofaHip],
  faqs: [
    {
      question: "Is arthritis just old age?",
      answer:
        "AAHA’s owner guidance says no. Behavior people file under old age is often pain, and arthritis is the example they use. The 2022 pain guidelines say osteoarthritis is the most common chronic pain studied in dogs. Slowing down is a reason to book an exam.",
    },
    {
      question: "What does it look like in a Golden?",
      answer:
        "Hesitation on stairs, a shorter walk, trouble rising, less jump into the car, licking a joint, or a dog who is grumpy when touched over the hips or spine. The pain-signs article is the longer list. Dogs often do not cry.",
    },
    {
      question: "Can I use my own anti-inflammatory?",
      answer:
        "No. AAHA warns that human pain medicines can be life-threatening to pets. The drug, if any, comes from the veterinarian who has examined the dog, with a recheck so you know whether it is helping.",
    },
    {
      question: "Does hip dysplasia mean arthritis?",
      answer:
        "Hip dysplasia is a malformed hip joint. Arthritis is the pain and damage that often follow years of an unstable or poorly fitted joint, or a knee after a cruciate tear. The hip article explains screening. This page is the stiff dog in front of you, at whatever age the radiographs and the exam say.",
    },
  ],
  sections: [
    {
      heading: "The common chronic pain",
      paragraphs: [
        "The 2022 AAHA pain-management guidelines say musculoskeletal pain, such as osteoarthritis, is the most common form of chronic pain in dogs and the place where most of the measurement work has been done. Owners can see the change in behavior and, the guidelines note, often wait months before acting. AAHA’s page for owners is blunter: what you call old age may be arthritis.",
        "Golden Retrievers are large dogs who carry hip and elbow disease on the breed’s screening list. The Orthopedic Foundation for Animals describes hip dysplasia as a disease that leads to arthritis. Not every stiff Golden has dysplasia, and not every dog with a bad radiograph is lame today. The exam connects the films to the dog who will not do the stairs.",
      ],
      links: [
        { href: "/library/golden-retriever-limping", label: "Golden Retriever limping" },
        { href: "/library/hip-dysplasia", label: "Hip dysplasia in Golden Retrievers" },
        { href: "/library/elbow-dysplasia", label: "Elbow dysplasia in Golden Retrievers" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/gear/best-orthopedic-dog-beds-for-golden-retrievers", label: "Owner Consensus: best orthopedic dog beds for Golden Retrievers" },
      ],
    },
    {
      heading: "How it shows, and how it is measured",
      paragraphs: [
        "Watch rising, stairs, the car, and the length of a walk the dog used to finish. AAHA says a veterinarian watches posture and gait, feels the joints, and may use owner questionnaires aimed at osteoarthritis. A video of the stairs helps when the dog is an angel in the clinic. Weight shifted off one leg, a short stride, and muscle loss on one thigh are things the clinic can see if you give them a minute.",
        "Ask what the plan is for: a leaner body if the dog is heavy, a prescription anti-inflammatory or another drug, rehabilitation, or a joint supplement they can explain the evidence for. The obesity article is the body-condition chart. “More walks to loosen him up” can be right in moderation and wrong if the dog is already sore. Ask for the limit.",
      ],
      links: [
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/golden-retriever-slipping-on-floors", label: "Golden Retriever slipping on hardwood floors" },
      ],
    },
    {
      heading: "The causes that are not “just wear”",
      paragraphs: [
        "A cruciate tear leaves an unstable knee that ACVS says becomes arthritic. Elbow and hip dysplasia start the damage earlier. A limp that appeared last month is not five years of arthritis until someone says so. The cruciate and puppy-limping articles are the sudden versions. Do not add a pain pill and keep throwing the ball.",
        "Human pain tablets are the dangerous shortcut. AAHA says they can be life-threatening. If the dog is suddenly unable to walk, that is an emergency visit, not a stiff morning. If the change is slow, book the exam this week and bring notes from the last season. Comfort is the goal, and it is measurable: stairs that are possible again, a walk that does not end early, a dog who will be touched.",
      ],
      links: [
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
      ],
    },
  ],
};
