import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyLimping: LibraryArticle = {
  slug: "puppy-limping",
  title: "Limping in a Golden puppy",
  description:
    "Why a growing Golden’s limp gets an exam, why human pain medicine is not a bridge, and why “still growing” is not a diagnosis.",
  stage: "puppy",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "cruciate-ligament", "osteosarcoma", "pain-signs"],
  sources: [s.akcPuppyExercise, s.acvsBone, s.aahaPainOwners],
  faqs: [
    {
      question: "He was fine after a nap. Can we watch it?",
      answer:
        "A limp that truly vanishes and does not return can be mentioned at the next visit. A limp you can still see, a puppy who will not put the foot down, or a limp that comes back after play needs a call. Growing is not a diagnosis. The exam is.",
    },
    {
      question: "Can I give a pain tablet so he can sleep?",
      answer:
        "No. AAHA warns that human pain medicines can be life-threatening to pets. A puppy’s dose is not a smaller version of yours. Call the clinic and describe the leg.",
    },
    {
      question: "Is he too young for a serious bone problem?",
      answer:
        "The American College of Veterinary Surgeons says bone tumors are most often seen in older dogs, around 10 years, and also occur in young dogs, around 2. A limp in a Golden who is almost grown is not automatically “a sprain from fetch.” It is also not automatically cancer. Radiographs sort that. You do not.",
    },
    {
      question: "Should we keep jogging to “work it out”?",
      answer:
        "No. The AKC’s puppy-exercise guidance puts sustained leash jogging for large breeds at about 12 to 18 months, and it warns that hard surfaces are a poor idea while growth plates are soft. A limping puppy is not in a training block. Rest from fetch and from forced running until a veterinarian says otherwise.",
    },
  ],
  sections: [
    {
      heading: "A limp is a finding, not a phase",
      paragraphs: [
        "Puppies trip. They also develop joint disease, muscle strains, bone infections, and, less often, bone tumors. Nothing about “he’s still growing” tells those apart. The useful move is the one the exercise-while-growing guide already gives: limping, ongoing stiffness, or reluctance to climb stairs or get into the car is a veterinary visit, not a wait-and-see. Film the gait. Rest the dog from ball play. Do not stretch the leg to test your theory.",
        "AAHA’s owner guidance is the drug rule. Human pain medicines, and another pet’s, can be life-threatening. A puppy who is quiet because you gave a tablet is not a puppy who is fine. Call. If the puppy will not bear weight, is crying, or the leg looks swollen, that call is today.",
      ],
      links: [
        { href: "/library/golden-retriever-limping", label: "Golden Retriever limping" },
        { href: "/knowledge/exercise-while-growing", label: "Exercise while growing" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
    {
      heading: "What the activity rules are for",
      paragraphs: [
        "The AKC’s puppy-exercise article, as this site already uses it in the running guide, says large breeds are generally not ready for sustained jogging on a leash until about 12 to 18 months. Hard pavement raises the risk while growth plates are soft. Free play, where the puppy can stop, is a different thing from a forced mile. A limp after a long fetch session is a reason to stop the session and call, not a reason to “walk it out” the next morning.",
        "Hips and elbows are on the breed’s list, and they can announce themselves as a young dog who is slightly off, not as a dramatic break. The hip and elbow articles explain the diseases. They do not let you decide this limp is dysplasia from the driveway. Cruciate disease is usually a story of a worn ligament in an older or middle-aged dog, and the cruciate article says why a partial tear is not something to rest away on your own. A puppy can still hurt a knee. The veterinarian’s hands are the test.",
      ],
      links: [
        { href: "/library/running", label: "Running with a Golden Retriever" },
        { href: "/library/hip-dysplasia", label: "Hip dysplasia in Golden Retrievers" },
        { href: "/library/elbow-dysplasia", label: "Elbow dysplasia in Golden Retrievers" },
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
      ],
    },
    {
      heading: "The limp that is not “just growing”",
      paragraphs: [
        "The American College of Veterinary Surgeons describes a biphasic age for bone tumors: older dogs around 10 years, and young dogs around 2. Lameness and swelling are the common complaints. A hard, painful swelling on a leg in a dog who is finishing growth belongs in the osteosarcoma article’s “call today” category. Most limps will not be that. The point of naming it is to retire the sentence “he’s too young for anything serious.”",
        "Bring the vaccine record, what the puppy was doing when the limp started, and whether any person gave a medication. Ask what rest means in days, and which signs should bring you back sooner. Ask when, if ever, jogging is on the table for this dog. The running article’s range is a conversation starter. It is not a clearance.",
      ],
      links: [
        { href: "/library/osteosarcoma", label: "Osteosarcoma in dogs" },
        { href: "/library/repetitive-fetch", label: "Fetch, shoulders, and repetition" },
      ],
    },
  ],
};
