import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverDryHeaving: LibraryArticle = {
  slug: "golden-retriever-dry-heaving",
  title: "Golden Retriever dry heaving",
  description:
    "What dry heaving is, common reasons dogs dry heave, the bloat (GDV) emergency signs to watch for, and when a Golden who keeps dry heaving needs a veterinarian.",
  metaTitle: "Golden Retriever Dry Heaving: Causes and Emergency Signs",
  metaDescription:
    "Why is my Golden Retriever dry heaving? Common causes, the bloat and GDV emergency signs to watch for, and when it means calling the vet right away.",
  stage: "all",
  topic: "Health",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: [
    "bloat-and-gdv",
    "vomiting-and-diarrhea",
    "golden-retriever-vomiting-yellow-bile",
    "golden-retriever-gagging",
  ],
  sources: [s.dogsterDryHeaving, s.petmdRegurgitation, s.akcBloat, s.cornellGdv],
  faqs: [
    {
      question: "Why is my Golden Retriever dry heaving?",
      answer:
        "Dogster describes dry heaving as a retching motion, going through the motions of vomiting without producing anything, though a dog may bring up small amounts of bile or foam. It lists possible reasons including gastric reflux, something stuck in the throat, respiratory infections, bloat (GDV), and a tumor in the neck.",
    },
    {
      question: "Is dry heaving a sign of bloat?",
      answer:
        "It can be. Dogster says dogs with GDV, a surgical emergency, may pace, stretch, show a distended abdomen, collapse, or even suddenly die. If your Golden is dry heaving and the belly looks swollen, or the dog is pacing, restless, or trying to vomit without bringing anything up, go to an emergency veterinary hospital right away.",
    },
    {
      question: "Should I worry if my Golden dry heaves once?",
      answer:
        "Dogster says an occasional, solitary episode of dry heaving is usually no reason to worry, but if a dog keeps dry heaving, something is wrong and you should contact a veterinarian.",
    },
    {
      question: "What can I give my dog for dry heaving?",
      answer:
        "Nothing without your veterinarian. Dogster says not to give a dog anything for dry heaving without speaking to a vet, because some causes can be deadly if not addressed immediately.",
    },
  ],
  sections: [
    {
      heading: "What dry heaving looks like",
      paragraphs: [
        "Dogster describes dry heaving as a retching motion: a dog goes through the motions of vomiting but does not produce anything, although it may bring up small amounts of bile or foamy material. It can be hard to tell dry heaving apart from coughing or regurgitation, so Dogster suggests filming an episode to show your veterinarian.",
        "PetMD explains that vomiting comes from the stomach and takes effort, with heaving and retching, while regurgitation brings food up from the esophagus, often without warning or effort. Before vomiting, dogs often feel nauseated and may drool and lick their lips.",
      ],
      links: [
        { href: "/library/golden-retriever-gagging", label: "Golden Retriever gagging" },
        { href: "/library/golden-retriever-vomiting-yellow-bile", label: "Golden Retriever vomiting yellow bile" },
      ],
    },
    {
      heading: "Bloat and GDV: the emergency to rule out",
      paragraphs: [
        "Dogster describes GDV as a potentially life-threatening condition in which the stomach distends with air, and sometimes fluid, and flips, so stomach contents cannot leave and the blood supply to the stomach, and sometimes the spleen, can be cut off. It says GDV occurs more commonly in deep-chested dogs and is a surgical emergency.",
        "Warning signs Dogster lists for GDV include pacing, stretching, a distended abdomen, and collapse. The AKC says that without treatment a dog can go into shock within an hour or two. If you think your Golden may have bloat, go to an emergency veterinary hospital. Do not wait to see if the dog vomits, and do not give food, water, or human medicine on the way.",
      ],
      links: [
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV in Golden Retrievers" },
        { href: "/library/collapse-emergencies", label: "Collapse and other emergencies" },
      ],
    },
    {
      heading: "Other possible reasons",
      paragraphs: [
        "Dogster lists several other possible reasons a dog dry heaves:",
      ],
      bullets: [
        "Gastric reflux: stomach acid passes back up into the esophagus and irritates it. Other signs can include pacing, licking the lips, and regurgitation.",
        "Something stuck in the throat: a dog that chews objects can get something lodged there. Dogster warns you could be bitten if you try to remove it yourself, and says to contact a veterinarian if a foreign body is possible.",
        "Respiratory infections, which can cause a honking cough, dry heaving, or a runny nose.",
        "A tumor in the neck, which can partly or fully block the airway.",
      ],
      links: [
        { href: "/library/golden-retriever-licking-lips", label: "Golden Retriever licking lips" },
      ],
    },
    {
      heading: "When to call your veterinarian",
      paragraphs: [
        "Dogster says an occasional, one-off episode is usually no reason to worry, but a dog that keeps dry heaving should see a veterinarian. It says dogs with lethargy, nasal discharge, weakness, or trouble breathing should be assessed immediately.",
        "Dogster says vets often recommend blood work and X-rays to assess the heart, lungs, and throat, and that imaging the stomach is how GDV is usually diagnosed. For reflux, it says a vet might suggest smaller, more frequent meals, including a snack before bed. Treat feeding changes as something to discuss with your vet.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
  ],
};
