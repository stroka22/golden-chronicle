import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const rehoming: LibraryArticle = {
  slug: "rehoming",
  title: "Rehoming your own Golden",
  description:
    "What GRCA asks of members when a home fails, and how to move a dog with records instead of a parking-lot handoff.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grca-code-of-ethics", "grca-care", "adoption-medical-records", "breeder-contracts"],
  sources: [s.grcaEthics],
  faqs: [
    {
      question: "Do I have to give the dog back to the breeder?",
      answer:
        "Read the contract. GRCA’s code says members should be prepared to take a dog back or help rehome it. That is what the club asks of its members. A contract may require a return. A non-member may have promised nothing. Start with the person you got the dog from if they offered help. Do not vanish the dog to avoid an awkward call.",
    },
    {
      question: "Is a rescue the right next call?",
      answer:
        "Often yes, if you cannot keep the dog and the breeder cannot take the dog. GRCA CARE is the club’s rescue standard, described in the CARE article. A group that will not ask about behavior and veterinary history is not doing you or the dog a favor. Be honest about bites, fears, and health. A surprise in the next house is how dogs bounce.",
    },
    {
      question: "What records go with the dog?",
      answer:
        "Vaccines, the microchip number and the registry login you will transfer, food, medications the veterinarian prescribed, and a short note of the routine. The adoption-records article is the list from the other side. Update the chip to a phone that will be answered during the handoff, then to the new owner. Do not leave your old number as a dead end.",
    },
    {
      question: "Can I rehome through a stranger online?",
      answer:
        "That is how dogs land in the situations the scam and rescue articles exist to prevent. If you place the dog yourself, meet the people, see where the dog will live, and do not pay a “rehoming fee” to a buyer. A real adopter does not need your money. If you are unsure, use a rescue that will screen.",
    },
  ],
  sections: [
    {
      heading: "Start with the agreement you already signed",
      paragraphs: [
        "GRCA’s code of ethics says members should be prepared to take a dog back or help rehome it. The contract article is why you ask that before you ever need it, and why you read the clause when you do. Call the breeder. Tell the truth about why the home is failing: housing, time, a bite, a divorce, a diagnosis. They cannot help with a story that leaves out the bite.",
        "If there is no breeder, or they cannot help, a Golden rescue that follows a real screening process is the next door. The CARE article is GRCA’s description of that network. This page will not list shelters by state. A directory that invents names is worse than a phone call to a group you can verify.",
      ],
      links: [
        { href: "/library/breeder-contracts", label: "Breeder contracts and health guarantees" },
        { href: "/library/grca-care", label: "GRCA CARE" },
        { href: "/library/grca-code-of-ethics", label: "The GRCA code of ethics" },
      ],
    },
    {
      heading: "The dog’s file is part of the kindness",
      paragraphs: [
        "Gather vaccines, heartworm and fecal history if you have it, any diagnosis, and the food the dog actually eats. The microchip article is the registry update. A tag with a temporary number helps during the move. Do not send the dog with a new bag of food and a shrug. The next family needs the diet the stomach already knows, at least for the first days.",
        "Write the behavior in plain words. Good with known dogs, or not. Crate trained, or panics. Needs a leash at the door. The first-30-days article is what you wish you had been given. Write that page for the next person.",
      ],
      links: [
        { href: "/library/adoption-medical-records", label: "Medical records to request at adoption" },
        { href: "/library/microchips", label: "Microchips" },
        { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
      ],
    },
    {
      heading: "Do not make the dog the secret",
      paragraphs: [
        "A bite, a seizure, or severe separation distress has to be said. Hiding it feels faster and it gets dogs returned or hurt. If you are afraid of the dog, say that too, and use the hire-a-trainer and veterinary path while the dog is still with you if a rescue cannot take the dog today. Management stays strict: leash, doors, no visitors the dog cannot handle.",
        "Rehoming is allowed to be sad. It is not allowed to be a curb. If you can keep the dog safely while a placement is found, that stability matters. If you cannot, say so early. Waiting until the morning of a move is how Goldens end up in a panic at a shelter door.",
      ],
      links: [
        { href: "/library/when-to-hire-a-trainer", label: "When to hire a trainer" },
        { href: "/library/separation-anxiety", label: "Separation anxiety" },
      ],
    },
  ],
};
