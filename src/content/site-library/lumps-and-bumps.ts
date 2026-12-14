import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const lumpsAndBumps: LibraryArticle = {
  slug: "lumps-and-bumps",
  title: "Lumps and bumps: when to see a vet",
  description:
    "Why a new lump on a Golden gets a needle, not a season of watching, and which lumps are a different emergency from a skin mass.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["mast-cell-tumors", "osteosarcoma", "hemangiosarcoma", "senior-golden-care"],
  sources: [s.acvsMast, s.akcGrooming],
  faqs: [
    {
      question: "Can I tell a fatty lump from cancer by feel?",
      answer:
        "No. Soft, slow, and movable describes many harmless fatty tumors and also some tumors that are not harmless. The American College of Veterinary Surgeons says most mast cell tumors are diagnosed with a needle aspirate. Feeling the lump is how you find it. The slide is how someone names it.",
    },
    {
      question: "The lump got smaller. Can I stop worrying?",
      answer:
        "Not by itself. ACVS says mast cell tumors can change size from day to day when the cells release irritating granules. A lump that shrinks is still a lump to sample.",
    },
    {
      question: "How fast should I book?",
      answer:
        "A new lump gets the next available visit, sooner if it is growing, bleeding, hot, or painful, or if the dog is vomiting or suddenly lame. A hard painful swelling on a bone is the osteosarcoma article and a prompt call. Collapse or pale gums is an emergency, not a lump appointment. The hemangiosarcoma article explains that internal bleeding does not wait for a skin check.",
    },
    {
      question: "Will grooming find them?",
      answer:
        "Often. The AKC grooming guidance says hands on the coat are how owners notice lumps early. Brush day is a good day to check the ribs, armpits, groin, and neck. Write down the size, with a photo next to a coin if you need a scale, and bring it.",
    },
  ],
  sections: [
    {
      heading: "Find it, then name it",
      paragraphs: [
        "Goldens grow lumps. Some are fatty tumors. Some are mast cell tumors, which ACVS calls the most common canine skin tumor. Some are infections, cysts, or something else entirely. Nothing about the squish test tells those apart reliably. The useful habit is the one the senior-care guide already states: new lumps get checked, and lumps your vet is watching get measured.",
        "A needle aspirate is a small sample, not a commitment to surgery. ACVS says it identifies most mast cell tumors. Other masses need the same first look so the clinic is not guessing from a photograph. If they recommend removal, ask what the biopsy will change and how quickly the result comes back.",
      ],
      links: [
        { href: "/library/mast-cell-tumors", label: "Mast cell tumors in dogs" },
        { href: "/library/lipomas", label: "Lipomas" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "Signs that should move the appointment up",
      paragraphs: [
        "Bleeding, ulceration, rapid growth, heat, pain, or a dog who is suddenly licking one spot raw. Vomiting, black stool, or a poor appetite alongside a skin mass fits the histamine story ACVS tells for mast cell disease. A limp plus a hard swelling on a leg is a bone until proven otherwise. The osteosarcoma article is that limp. Do not start a “watch it for a month” plan on a bone.",
        "Whole-dog emergencies are not lump visits. Collapse, pale gums, a swollen abdomen, or difficulty breathing go to an emergency hospital. Hemangiosarcoma, covered in its own article, often shows up that way rather than as a skin bump. Skin checks do not replace that drive.",
      ],
      links: [
        { href: "/library/osteosarcoma", label: "Osteosarcoma in dogs" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
      ],
    },
    {
      heading: "A simple record",
      paragraphs: [
        "Once a month, or on brush day, run your hands over the dog. Note anything new. A phone photo with a date is enough. If a known lump changes, call. The AKC grooming article points out that this is one reason the coat gets handled: you see skin disease and lumps while they are small.",
        "Ask the clinic what they want you to watch after a removal: the incision, the nearest lymph node, appetite. Bring the pathology report to the recheck and ask them to translate the grade into a plan. The common-health article is the rest of the breed’s list. A lump is one item on it, and it is one you can actually find with your hands.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
        { href: "/knowledge/cancer-awareness-in-goldens", label: "Cancer in Golden Retrievers: signs and risk" },
      ],
    },
  ],
};
