import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const wellnessVisitChecklist: LibraryArticle = {
  slug: "wellness-visit-checklist",
  title: "How to use a wellness visit",
  description:
    "What to bring to a Golden’s ordinary veterinary exam, and which questions are worth the last five minutes.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["choosing-a-veterinarian", "core-vaccines", "pain-signs", "body-condition-score"],
  sources: [s.aahaPainOwners, s.avmaPetOwners, s.aahaCore],
  faqs: [
    {
      question: "How often is a wellness visit?",
      answer:
        "Ask the clinic what they want for this dog’s age. A puppy’s series is not an adult’s annual exam, and a senior often needs a shorter interval. This page will not invent a month. It will say an exam that only happens when something is already wrong is how slow changes get missed.",
    },
    {
      question: "What should I bring?",
      answer:
        "A note of appetite, weight if you have it, any limp, any new lump with a date, ear odor, vomiting or diarrhea, and the names of preventives and foods. A short video of the stairs helps when the dog is an angel in the room. The records from a breeder or rescue belong in the same folder.",
    },
    {
      question: "Is pain part of a vaccine visit?",
      answer:
        "AAHA’s owner guidance treats pain as something to notice from behavior, and the pain-signs article quotes the guidelines that pain should be checked as a vital sign. Mention stiffness even if you came for a shot. “He is just getting old” is not a finding.",
    },
    {
      question: "What do I ask before I leave?",
      answer:
        "What did you find. What should I watch. When do we come back. Which vaccine or preventive is due next, and which ones are not core for this dog’s life. Write the answers. A nod in the parking lot is not a plan.",
    },
  ],
  sections: [
    {
      heading: "The visit is a comparison",
      paragraphs: [
        "A wellness exam is the hour when someone who knows dogs looks at this one while the dog is still mostly well. Bring the trend, not only the crisis. Weight, the body-condition check, appetite, and energy since the last visit are the useful sentences. The feeding articles are how you know whether the ribs changed. A number on a scale without a note about stairs is half the story.",
        "Puppies need the vaccine series and a fecal plan. Adults need the core vaccines your veterinarian says are due, and a mouth, ear, and lump check. Seniors need the same plus the questions in the bloodwork article. The core-vaccine article is what “core” means after the 2024 leptospirosis update. Your clinic applies it.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for Golden Retrievers" },
        { href: "/library/body-condition-score", label: "Body condition score" },
        { href: "/library/senior-bloodwork", label: "Senior bloodwork, questions to ask" },
      ],
    },
    {
      heading: "Say the thing you were going to skip",
      paragraphs: [
        "AAHA’s guidance for owners is that behavior change is how pain shows, and that families often wait. Tell them about the car, the bed, a new grumble, a cough at night, more water, or a lump you have been “watching.” The lumps article is why watching without a sample is not a plan. The drinking that seems like a personality may be the urinary article.",
        "Ask them to look in the mouth and the ears even if you came for a leash-reactive dog. Dental disease and ear disease are common enough in this breed that they should not depend on you remembering to complain.",
      ],
      links: [
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/lumps-and-bumps", label: "Lumps and bumps: when to see a vet" },
        { href: "/library/dental-care", label: "Dental care for a Golden Retriever" },
      ],
    },
    {
      heading: "Leave with a written next step",
      paragraphs: [
        "Prevention: heartworm, fleas, ticks, and which non-core vaccines fit this county and this lifestyle. The non-core article is Lyme, kennel cough, and influenza. The heartworm article is why the refill is not seasonal by default.",
        "Ask where to go after hours, and put that address in the phone before you need the collapse article. Ask what record to keep if you are thinking about insurance. The pre-existing article is why the note from today’s limp matters later. A wellness visit is also a paper trail.",
      ],
      links: [
        { href: "/library/non-core-vaccines", label: "Non-core vaccines" },
        { href: "/library/heartworm", label: "Heartworm disease" },
        { href: "/library/pre-existing-conditions", label: "Pre-existing conditions" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
  ],
};
