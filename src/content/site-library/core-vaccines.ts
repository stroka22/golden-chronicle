import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const coreVaccines: LibraryArticle = {
  slug: "core-vaccines",
  title: "Core vaccines for a Golden puppy",
  description:
    "What AAHA means by a core vaccine, why puppies need a series, and what the 2024 leptospirosis change does not decide for you.",
  stage: "puppy",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["socialization-and-vaccines", "puppy-diarrhea", "choosing-a-veterinarian", "tick-season"],
  sources: [s.aahaVaccines, s.aahaCore, s.avmaParvo, s.cornellParvo],
  faqs: [
    {
      question: "Which vaccines does AAHA call core?",
      answer:
        "AAHA describes core vaccines as those recommended for all dogs unless there is a medical reason not to vaccinate. In the current presentation of the guidelines, that list includes distemper, adenovirus, parvovirus, leptospirosis, and rabies. The guidelines page notes a 2024 update that added leptospirosis as a recommended core vaccine. Your veterinarian applies that list to this puppy.",
    },
    {
      question: "Why not just one shot?",
      answer:
        "Antibodies from the mother can block a vaccine, and they fade at different times in different puppies. AAHA’s table for a puppy 16 weeks or younger describes at least three doses of a distemper, adenovirus, and parvovirus combination between about 6 and 16 weeks, two to four weeks apart. One early shot can look successful and still leave a gap.",
    },
    {
      question: "Is rabies optional?",
      answer:
        "No. Rabies is core, and the timing is also law. State and local rules set the age and the interval. A blog schedule from another state is not your schedule. Ask the clinic what your county requires.",
    },
    {
      question: "Does a finished series mean my puppy cannot get sick?",
      answer:
        "No. AAHA’s document is guidance, not a guarantee. Parvovirus still kills puppies, and the AVMA brochure says most deaths occur within 48 to 72 hours of signs starting. Vaccination lowers risk. It does not replace a call when a puppy is vomiting and has bloody diarrhea.",
    },
  ],
  sections: [
    {
      heading: "Core means recommended for every dog",
      paragraphs: [
        "The American Animal Hospital Association’s canine vaccination guidelines are written for veterinarians. They sort antigens into core and noncore. Core, in AAHA’s words, means recommended for all dogs unless a medical reason says not to vaccinate that patient. In the guidelines as they are presented now, core antigens are distemper, adenovirus, parvovirus, leptospirosis, and rabies. AAHA notes that the 2024 update moved leptospirosis onto that recommended-for-all-dogs list. Noncore vaccines, such as Bordetella, Lyme, and influenza, depend on how the dog lives and where.",
        "That list is not a card you fill out alone. The puppy-guide vaccine chapter already says so, and it is worth repeating: maternal antibody, local disease, and the individual puppy change the calendar. This article is the definition. The appointment is the prescription.",
      ],
      links: [
        { href: "/puppy-guide/vet-visits-and-vaccines", label: "Vet visits and vaccines" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian for a Golden" },
      ],
    },
    {
      heading: "Why the series is a series",
      paragraphs: [
        "A newborn’s protection comes partly from the mother. Those antibodies can also block a vaccine. They do not disappear on the same day in every litter. AAHA’s table for puppies 16 weeks and younger therefore describes at least three doses of the distemper, adenovirus, and parvovirus combination, given between about 6 and 16 weeks of age, two to four weeks apart. Leptospirosis, in that table, starts as two doses. Rabies follows the law, which is not the same statute in every state.",
        "If a breeder gave a shot at 6 weeks, you still need the clinic to see the record and plan the rest. Restarting from memory, or skipping the dose around 14 to 16 weeks because the puppy “already had shots,” is how gaps happen. Bring the paper. Photograph it. Adult boosters, often within a year of the puppy series and then on a longer interval for some antigens, are part of the same tables. Read the reminder when it arrives.",
      ],
    },
    {
      heading: "What core is trying to prevent",
      paragraphs: [
        "Parvovirus is the one owners can picture, and it is a poor picture to learn in person. Cornell says it hits unvaccinated dogs of any age and commonly puppies from about 6 weeks to 6 months. The virus is shed in feces, survives in the environment, and is not killed by many household cleaners. Signs start with lethargy and a poor appetite, then vomiting and diarrhea that is often bloody. The AVMA brochure says most deaths occur within 48 to 72 hours after signs start, and that there is no drug that kills the virus in the dog. Treatment is intensive support. Early recognition matters.",
        "Distemper, adenovirus, and leptospirosis are the other reasons the word “core” exists. This page will not recite every syndrome. It will say that a puppy with vomiting and diarrhea gets tested and seen, not watched overnight because the last shot was “recent.” The diarrhea article is that decision. Vaccines reduce the chance. They do not authorize a wait.",
      ],
      links: [
        { href: "/library/puppy-diarrhea", label: "Puppy diarrhea in the first week" },
        { href: "/library/socialization-and-vaccines", label: "Socialization during the vaccine series" },
      ],
    },
    {
      heading: "Noncore is a conversation, not a shrug",
      paragraphs: [
        "Lyme, kennel cough, and influenza are not on the core list because not every dog’s life includes the risk. A Golden who will take a class, board, or walk in a tick-heavy county may be a candidate. The tick article is why a Lyme vaccine, where your veterinarian recommends one, does not replace a tick preventive. Ask what they recommend here, and why. Copying a schedule from a forum in another climate is how puppies get the wrong plan.",
        "After a vaccine, mild sleepiness is worth a mention if you are unsure. Hives, facial swelling, vomiting, or collapse is a call now. Socialization continues during the series in the ways AVSAB describes, not by waiting in a crate until 16 weeks and then visiting a dog park. The two articles are meant to be read together. The clinic still has the last word on this puppy’s timing.",
      ],
      links: [
        { href: "/library/tick-season", label: "Tick season and Golden Retrievers" },
        { href: "/library/non-core-vaccines", label: "Non-core vaccines" },
        { href: "/library/puppy-months-4-to-6", label: "A Golden puppy at 4 to 6 months" },
      ],
    },
  ],
};
