import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const microchips: LibraryArticle = {
  slug: "microchips",
  title: "Microchips",
  description:
    "What the AVMA says a microchip stores, why registration is the part that finds you, and why a collar still has to go on the walk.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["adoption-medical-records", "traveling-with-a-golden-retriever", "puppy-proofing", "puppy-weeks-8-to-10"],
  sources: [s.avmaMicrochip],
  faqs: [
    {
      question: "Does the chip hold my phone number?",
      answer:
        "No. The AVMA says a microchip carries a unique identification number and does not store the owner’s name or contact information. That lives in a registry. If you never register the number, or you move and leave the old phone on the record, a scan cannot reach you.",
    },
    {
      question: "Where is it placed?",
      answer:
        "The AVMA describes a chip about the size of a grain of rice, implanted under the skin, usually between the shoulder blades. It has no battery. A scanner wakes it. Ask the clinic to scan at checkups so you know it still reads.",
    },
    {
      question: "Can I skip the collar if he is chipped?",
      answer:
        "No. The AVMA says a collar and tags are still needed. A chip helps after someone has caught the dog and found a scanner. A tag helps the neighbor who finds him on the sidewalk. Use both.",
    },
    {
      question: "I do not know the registry. What then?",
      answer:
        "If you have the number, the AVMA points owners to the AAHA Microchip Registry Lookup Tool. If you adopted the dog, the records article is where the number should have been written down. Ask the clinic to scan and then confirm the registry is in your name.",
    },
  ],
  sections: [
    {
      heading: "A number, not a file",
      paragraphs: [
        "The American Veterinary Medical Association’s microchip page is the plain version. The implant is small, usually placed between the shoulder blades, and it does not contain your address. It contains an ID. Someone who scans the dog gets that ID and then has to look it up. Registration, and keeping the phone number current, is the step that reunites the dog. A chip in a puppy who was never enrolled is a serial number with nowhere to call.",
        "The AVMA notes that ISO chips are 15 digits and operate at 134.2 kHz, and that the AVMA supports the ISO standard. You do not have to memorize the frequency. You do have to keep the paperwork that came with the implant, and you should ask what standard the clinic used if you are about to travel and a form asks. The travel article is the folder: records, rabies, and a number you can read aloud.",
      ],
      links: [
        { href: "/library/adoption-medical-records", label: "Adoption medical records" },
        { href: "/library/traveling-with-a-golden-retriever", label: "Traveling with a Golden Retriever" },
      ],
    },
    {
      heading: "Register it, then check it",
      paragraphs: [
        "Do this the week the chip goes in, and again when you move or change phones. The AVMA’s practical reminder is Check the Chip Day on August 15: scan, and confirm the registry still has a number you answer. Some newer chips can also transmit temperature when scanned. That is a clinic detail, not a home thermometer, and it does not change the registration job.",
        "If you know the number and not the company, use the lookup the AVMA names: the AAHA Microchip Registry Lookup Tool. Shelters and clinics scan found dogs. They cannot invent your new address. The adoption-records article is why a rescue’s chip should be transferred into your name before you assume it already was.",
      ],
      links: [
        { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
        { href: "/library/puppy-weeks-8-to-10", label: "A Golden puppy at 8 to 10 weeks" },
      ],
    },
    {
      heading: "The collar is still the first finder",
      paragraphs: [
        "A microchip is not a GPS tracker, and the AVMA does not describe it as one. It does not broadcast your location down the block. It answers a scanner. Until someone scans, the collar and the tag are how a person calls you. A Golden who slips a collar still has the chip. A Golden who is standing in a neighbor’s yard is found faster with a tag.",
        "Puppy-proofing does not replace either one. A chip will not stop a door dash. It helps after the dash goes wrong. Ask the veterinarian to scan at the next wellness visit and read the number back to you. If it does not match your paperwork, fix the paperwork that week.",
      ],
      links: [
        { href: "/library/puppy-proofing", label: "Puppy-proofing a house" },
        { href: "/library/wellness-visit-checklist", label: "How to use a wellness visit" },
      ],
    },
  ],
};
